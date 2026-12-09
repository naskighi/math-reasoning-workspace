import { CortexEngineAdapter } from './adapters/CortexEngineAdapter.js';
import {
  normalizeLatex,
  parseDerivativeTarget,
  parseFunctionCall,
  preValidateLatex,
  splitTopLevelEquality,
} from './adapters/latexNormalizer.js';
import { extractSymbols } from './adapters/mathJsonEval.js';
import { ScopeManager } from './scope/ScopeManager.js';
import type {
  AddAssertionResult,
  MathAssertion,
  MathEngineAdapter,
  MathExercise,
  MathExerciseResult,
  MathExpectedResult,
  MathJsonExpression,
  WorkspaceCoreOptions,
  WorkspaceMode,
  WorkspaceVariant,
} from './types/index.js';
import { checkCoherence } from './validation/CoherenceChecker.js';
import { buildErrorFeedback } from './validation/FeedbackEngine.js';
import { classifyAssertionIntent } from './validation/IntentClassifier.js';

let idCounter = 0;
function nextId(prefix: string): string {
  idCounter += 1;
  return `${prefix}_${Date.now().toString(36)}_${idCounter}`;
}

export class MathWorkspaceCore {
  private adapter: MathEngineAdapter;
  private scope = new ScopeManager();
  private exercise: MathExercise = {
    id: 'scratchpad',
    statement: '',
    definitions: [],
    expectedResults: [],
  };
  private mode: WorkspaceMode;
  private variant: WorkspaceVariant;
  private locale: string;
  private assertions: MathAssertion[] = [];
  private startedAt?: string;
  private completedAt?: string;
  private activeAbortController: AbortController | null = null;

  constructor(options: WorkspaceCoreOptions = {}) {
    this.adapter = options.adapter ?? new CortexEngineAdapter();
    this.mode = options.mode ?? 'guided';
    this.variant = options.variant ?? 'exercise';
    this.locale = options.locale ?? 'pt-BR';
  }

  setAdapter(adapter: MathEngineAdapter): void {
    this.adapter = adapter;
  }

  getAdapter(): MathEngineAdapter {
    return this.adapter;
  }

  setMode(mode: WorkspaceMode): void {
    this.mode = mode;
    this.recomputeCompletionTimestamp();
  }

  getMode(): WorkspaceMode {
    return this.mode;
  }

  setVariant(variant: WorkspaceVariant): void {
    this.variant = variant;
  }

  getVariant(): WorkspaceVariant {
    return this.variant;
  }

  setLocale(locale: string): void {
    this.locale = locale;
  }

  getExercise(): MathExercise {
    return this.exercise;
  }

  async setExercise(exercise: MathExercise): Promise<void> {
    this.abortPending();
    this.exercise = exercise;
    if (exercise.validation?.mode) {
      this.mode = exercise.validation.mode;
    }
    this.assertions = [];
    this.startedAt = undefined;
    this.completedAt = undefined;
    this.scope.clear();

    await this.registerExerciseDefinitions();

    if (exercise.initialAssertions && exercise.initialAssertions.length > 0) {
      this.assertions = exercise.initialAssertions.map((a, idx) => ({
        ...a,
        sequence: idx + 1,
      }));
      await this.revalidateAll();
    }
  }

  private async registerExerciseDefinitions(): Promise<void> {
    this.scope.clear();
    const defs = this.exercise.definitions ?? [];
    for (const def of defs) {
      const normalized = normalizeLatex(def.expression, {
        decimalSeparator: this.resolveDecimalSeparator(),
      });
      const eq = splitTopLevelEquality(normalized);
      if (!eq) continue;

      const fnCall = parseFunctionCall(eq.lhs);
      const rhsParsed = await this.adapter.parse(eq.rhs, {
        decimalSeparator: this.resolveDecimalSeparator(),
      });

      if (fnCall) {
        this.scope.registerLockedDefinition(def, {
          kind: 'function',
          name: fnCall.fnName,
          paramName: fnCall.argLatex,
          rhsLatex: eq.rhs,
          canonicalRhs: rhsParsed.canonicalJson,
        });
      } else if (/^[a-zA-Z]$/.test(eq.lhs.trim())) {
        this.scope.registerLockedDefinition(def, {
          kind: 'variable',
          name: eq.lhs.trim(),
          rhsLatex: eq.rhs,
          canonicalRhs: rhsParsed.canonicalJson,
        });
      }
    }
  }

  private resolveDecimalSeparator(): '.' | ',' {
    const cfg = this.exercise.validation?.decimalSeparator;
    if (cfg === ',' || cfg === '.') return cfg;
    // Conservative default: '.' unless explicitly ','
    return '.';
  }

  private abortPending(): void {
    if (this.activeAbortController) {
      this.activeAbortController.abort();
      this.activeAbortController = null;
    }
  }

  private async parseAssertionInput(rawLatex: string) {
    const decimalSeparator = this.resolveDecimalSeparator();
    const pre = preValidateLatex(rawLatex, { decimalSeparator });
    if (!pre.valid) {
      return { valid: false as const, error: pre.error };
    }

    const eq = splitTopLevelEquality(pre.normalized);
    if (eq && parseDerivativeTarget(eq.lhs)) {
      // For derivative targets like dL/dw = ... or \frac{dL}{dw} = ...,
      // validate syntax via RHS parse so Compute Engine doesn't choke on Leibniz LHS.
      const rhsParsed = await this.adapter.parse(eq.rhs, { decimalSeparator });
      return rhsParsed.valid
        ? { valid: true as const, canonicalJson: rhsParsed.canonicalJson }
        : { valid: false as const, error: rhsParsed.error };
    }

    const parsed = await this.adapter.parse(rawLatex, { decimalSeparator });
    return parsed.valid
      ? { valid: true as const, canonicalJson: parsed.canonicalJson }
      : { valid: false as const, error: parsed.error };
  }

  async addAssertion(rawLatex: string): Promise<AddAssertionResult> {
    const parsed = await this.parseAssertionInput(rawLatex);

    if (!parsed.valid) {
      const invalidAssertion: MathAssertion = {
        id: nextId('assert'),
        sequence: this.assertions.length + 1,
        latex: rawLatex.trim(),
        status: 'invalid_syntax',
        feedback: {
          message: parsed.error || 'Sintaxe matemática inválida.',
          severity: 'error',
        },
        createdAt: new Date().toISOString(),
      };
      return { assertion: invalidAssertion, added: false };
    }

    if (!this.startedAt) {
      this.startedAt = new Date().toISOString();
    }

    const now = new Date().toISOString();
    const assertion: MathAssertion = {
      id: nextId('assert'),
      sequence: this.assertions.length + 1,
      latex: rawLatex.trim(),
      canonical: parsed.canonicalJson,
      status: 'validating',
      hintLevel: 0,
      createdAt: now,
    };

    this.assertions.push(assertion);
    this.abortPending();
    this.activeAbortController = new AbortController();

    await this.validateSingleAssertion(
      assertion,
      this.assertions.slice(0, -1),
      this.activeAbortController.signal
    );
    this.recomputeCompletionTimestamp();

    return { assertion: { ...assertion }, added: true };
  }

  async updateAssertion(id: string, newRawLatex: string): Promise<AddAssertionResult> {
    const idx = this.assertions.findIndex((a) => a.id === id);
    if (idx === -1) {
      return this.addAssertion(newRawLatex);
    }

    const parsed = await this.parseAssertionInput(newRawLatex);
    if (!parsed.valid) {
      const invalidAssertion: MathAssertion = {
        ...this.assertions[idx],
        latex: newRawLatex.trim(),
        status: 'invalid_syntax',
        feedback: {
          message: parsed.error || 'Sintaxe matemática inválida.',
          severity: 'error',
        },
      };
      return { assertion: invalidAssertion, added: false };
    }

    this.assertions[idx] = {
      ...this.assertions[idx],
      latex: newRawLatex.trim(),
      canonical: parsed.canonicalJson,
      hintLevel: 0,
      updatedAt: new Date().toISOString(),
    };

    // Mark subsequent assertions as stale before cascading revalidation
    for (let i = idx + 1; i < this.assertions.length; i++) {
      this.assertions[i].isStale = true;
    }

    await this.revalidateAll();
    return { assertion: { ...this.assertions[idx] }, added: true };
  }

  async removeAssertion(id: string): Promise<void> {
    const idx = this.assertions.findIndex((a) => a.id === id);
    if (idx === -1) return;

    this.assertions.splice(idx, 1);
    for (let i = 0; i < this.assertions.length; i++) {
      this.assertions[i].sequence = i + 1;
      if (i >= idx) {
        this.assertions[i].isStale = true;
      }
    }

    await this.revalidateAll();
  }

  async revalidateAll(): Promise<void> {
    this.abortPending();
    this.activeAbortController = new AbortController();
    const signal = this.activeAbortController.signal;

    this.scope.clearUnlocked();

    for (let i = 0; i < this.assertions.length; i++) {
      if (signal.aborted) break;
      const current = this.assertions[i];
      current.sequence = i + 1;
      current.isStale = false;
      await this.validateSingleAssertion(
        current,
        this.assertions.slice(0, i),
        signal
      );
    }

    this.recomputeCompletionTimestamp();
  }

  revealNextHint(assertionId: string): MathAssertion | null {
    const item = this.assertions.find((a) => a.id === assertionId);
    if (!item) return null;
    const totalHints = item.feedback?.hints?.length ?? 0;
    const currentLevel = item.hintLevel ?? 0;
    if (currentLevel < totalHints) {
      item.hintLevel = currentLevel + 1;
    }
    return { ...item };
  }

  getAssertions(): MathAssertion[] {
    return this.assertions.map((a) => ({ ...a }));
  }

  getMatchedGoalIds(): string[] {
    const matched = new Set<string>();
    for (const a of this.assertions) {
      if (
        a.status === 'correct' &&
        a.stepKind === 'goal_match' &&
        a.validation?.matchedExpectedResultId
      ) {
        matched.add(a.validation.matchedExpectedResultId);
      }
    }
    return Array.from(matched);
  }

  getResult(): MathExerciseResult {
    const matchedGoalIds = this.getMatchedGoalIds();
    const totalAssertions = this.assertions.length;
    const correctAssertions = this.assertions.filter((a) => a.status === 'correct').length;
    const pendingAssertions = this.assertions.filter(
      (a) => a.status === 'pending' || a.status === 'validating'
    ).length;
    const incorrectAssertions = this.assertions.filter((a) => a.status === 'incorrect').length;

    return {
      exerciseId: this.exercise.id,
      mode: this.mode,
      assertions: this.getAssertions(),
      matchedGoalIds,
      progress: {
        totalAssertions,
        correctAssertions,
        pendingAssertions,
        incorrectAssertions,
      },
      completed: this.isCompleted(matchedGoalIds, incorrectAssertions),
      startedAt: this.startedAt,
      completedAt: this.completedAt,
    };
  }

  async restoreResult(snapshot: MathExerciseResult): Promise<void> {
    this.abortPending();
    this.mode = snapshot.mode ?? this.mode;
    this.startedAt = snapshot.startedAt;
    this.completedAt = snapshot.completedAt;
    this.assertions = (snapshot.assertions ?? []).map((a, idx) => ({
      ...a,
      sequence: idx + 1,
    }));
    await this.revalidateAll();
  }

  reset(): void {
    this.abortPending();
    this.assertions = [];
    this.startedAt = undefined;
    this.completedAt = undefined;
    this.scope.clearUnlocked();
  }

  private isCompleted(matchedGoalIds: string[], incorrectAssertions: number): boolean {
    if (this.variant === 'scratchpad') return false;
    const expected = this.exercise.expectedResults ?? [];
    const requiredGoals = expected.filter((g) => g.required !== false);
    if (requiredGoals.length === 0) return false;

    const allGoalsMet = requiredGoals.every((g) => matchedGoalIds.includes(g.id));
    if (!allGoalsMet) return false;

    if (this.mode === 'strict') {
      return incorrectAssertions === 0;
    }
    return true;
  }

  private recomputeCompletionTimestamp(): void {
    const matchedGoalIds = this.getMatchedGoalIds();
    const incorrect = this.assertions.filter((a) => a.status === 'incorrect').length;
    if (this.isCompleted(matchedGoalIds, incorrect)) {
      if (!this.completedAt) {
        this.completedAt = new Date().toISOString();
      }
    } else {
      this.completedAt = undefined;
    }
  }

  private async validateSingleAssertion(
    assertion: MathAssertion,
    previousAssertions: MathAssertion[],
    signal: AbortSignal
  ): Promise<void> {
    const decimalSeparator = this.resolveDecimalSeparator();
    const normalized = normalizeLatex(assertion.latex, { decimalSeparator });
    const classified = classifyAssertionIntent(normalized, this.scope);
    assertion.intent = classified.intent;

    // Handle expression without equality
    if (classified.intent === 'expression') {
      if (this.variant === 'scratchpad') {
        const parsedExpr = await this.adapter.parse(normalized, { decimalSeparator });
        let detail = '';
        if (parsedExpr.valid && parsedExpr.canonicalJson && this.adapter instanceof CortexEngineAdapter) {
          const simp = this.adapter.simplifyJson(parsedExpr.canonicalJson);
          const simpLatex = this.adapter.toLatex(simp);
          if (simpLatex && simpLatex !== normalized) {
            detail = `Forma simplificada: ${simpLatex}`;
          }
        }
        assertion.status = 'unverified';
        assertion.stepKind = null;
        assertion.feedback = {
          message: 'Expressão registrada no rascunho.',
          detail: detail || undefined,
          severity: 'info',
        };
        assertion.validation = {
          engineId: this.adapter.id,
          method: 'scratchpad',
          validatedAt: new Date().toISOString(),
        };
        return;
      }

      if (this.mode === 'exploratory') {
        assertion.status = 'unverified';
        assertion.stepKind = null;
        assertion.feedback = {
          message: 'Expressão válida registrada sem verificação de igualdade (modo exploratório).',
          severity: 'info',
        };
      } else {
        assertion.status = 'incomplete';
        assertion.stepKind = null;
        assertion.feedback = {
          message: 'Expressão sem igualdade. Escreva uma afirmação completa (ex.: f(1) = 15 ou f\'(x) = ...).',
          severity: 'warning',
        };
      }
      assertion.validation = {
        engineId: this.adapter.id,
        validatedAt: new Date().toISOString(),
      };
      return;
    }

    const lhs = classified.lhs ?? '';
    const rhs = classified.rhs ?? '';
    const rhsParsed = await this.adapter.parse(rhs, { decimalSeparator });
    if (!rhsParsed.valid || rhsParsed.canonicalJson === undefined) {
      assertion.status = 'invalid_syntax';
      assertion.stepKind = null;
      assertion.feedback = {
        message: rhsParsed.error || 'Lado direito da igualdade inválido.',
        severity: 'error',
      };
      return;
    }

    const rhsCanon = rhsParsed.canonicalJson;
    const rhsRaw = rhsParsed.rawJson ?? rhsCanon;
    const hasVar = extractSymbols(rhsCanon).size > 0;

    // Auxiliary definition (a = 1, g(x) = 2x)
    if (classified.intent === 'auxiliary_definition') {
      if (classified.fnName && classified.argLatex) {
        this.scope.registerAuxiliaryFunction(
          classified.fnName,
          classified.argLatex,
          rhs,
          rhsCanon
        );
      } else if (classified.varName) {
        this.scope.registerAuxiliaryVariable(
          classified.varName,
          rhs,
          rhsCanon,
          assertion.sequence
        );
      }

      assertion.status = 'correct';
      assertion.stepKind = 'intermediate';
      assertion.feedback = {
        message:
          this.variant === 'scratchpad'
            ? `Definição "${lhs}" registrada no rascunho.`
            : `Definição auxiliar "${lhs}" registrada.`,
        severity: 'success',
      };
      assertion.validation = {
        engineId: this.adapter.id,
        method: 'scope_definition',
        validatedAt: new Date().toISOString(),
      };
      await this.tryMatchExpectedGoal(assertion, rhsCanon, rhsRaw, hasVar, signal);
      return;
    }

    // Mathematical validation by intent
    let isValidMath = false;
    let validationMethod = 'symbolic';

    if (classified.intent === 'evaluation') {
      const fnName = classified.fnName ?? '';
      const fnDef = this.scope.getFunction(fnName);

      if (!fnDef) {
        assertion.status = 'incorrect';
        assertion.stepKind = null;
        assertion.feedback = buildErrorFeedback('unknown_function', { fnName });
        assertion.validation = { engineId: this.adapter.id, validatedAt: new Date().toISOString() };
        return;
      }

      const argLatex = classified.argLatex ?? '';
      const isSameParam = argLatex === fnDef.paramName;

      // In scratchpad, allow redefining unlocked functions
      if (isSameParam && !fnDef.locked && this.variant === 'scratchpad') {
        this.scope.registerAuxiliaryFunction(fnName, fnDef.paramName, rhs, rhsCanon);
        assertion.status = 'correct';
        assertion.stepKind = 'intermediate';
        assertion.feedback = {
          message: `Função ${fnName}(${fnDef.paramName}) atualizada no rascunho.`,
          severity: 'success',
        };
        assertion.validation = { engineId: this.adapter.id, method: 'scope_definition', validatedAt: new Date().toISOString() };
        return;
      }

      // Substitute arg into fnDef.canonicalRhs
      let expectedJson: MathJsonExpression | null = null;
      if (isSameParam) {
        expectedJson = fnDef.canonicalRhs ?? null;
      } else {
        const argParsed = await this.adapter.parse(argLatex, { decimalSeparator });
        if (argParsed.valid && argParsed.canonicalJson !== undefined && fnDef.canonicalRhs !== undefined) {
          if (this.adapter instanceof CortexEngineAdapter) {
            expectedJson = this.adapter.substitute(
              fnDef.canonicalRhs,
              fnDef.paramName,
              argParsed.canonicalJson
            );
          } else {
            const subLatex = fnDef.rhsLatex.replace(
              new RegExp(`\\b${fnDef.paramName}\\b`, 'g'),
              `(${argLatex})`
            );
            const subParsed = await this.adapter.parse(subLatex, { decimalSeparator });
            expectedJson = subParsed.canonicalJson ?? null;
          }
        }
      }

      if (expectedJson === null) {
        assertion.status = 'incorrect';
        assertion.stepKind = null;
        assertion.feedback = buildErrorFeedback('arithmetic_or_eval', { fnName });
        return;
      }

      const eqRes = await this.adapter.checkEquivalence(
        expectedJson,
        rhsCanon,
        fnDef.paramName,
        signal
      );
      validationMethod = eqRes.method;

      if (eqRes.equivalent === true && !(this.mode === 'strict' && eqRes.method === 'numerical_check')) {
        isValidMath = true;
      } else {
        const matchedGoal = this.findMatchingGoalHint(classified.targetKey);
        assertion.status = 'incorrect';
        assertion.stepKind = null;
        assertion.feedback = buildErrorFeedback(
          isSameParam && fnDef.locked ? 'scope_override' : 'arithmetic_or_eval',
          {
            fnName,
            matchedGoal,
            allowRevealReference: this.mode !== 'strict',
          }
        );
        assertion.validation = {
          engineId: this.adapter.id,
          method: eqRes.method,
          validatedAt: new Date().toISOString(),
        };
        return;
      }
    } else if (classified.intent === 'derivative') {
      let varName = classified.varName ?? 'x';
      let baseExprLatex = classified.innerExprLatex;

      if (classified.fnName) {
        const fnDef = this.scope.getFunction(classified.fnName);
        if (!fnDef) {
          assertion.status = 'incorrect';
          assertion.stepKind = null;
          assertion.feedback = buildErrorFeedback('unknown_function', {
            fnName: classified.fnName,
          });
          assertion.validation = { engineId: this.adapter.id, validatedAt: new Date().toISOString() };
          return;
        }
        baseExprLatex = fnDef.rhsLatex;
        if (classified.evalAtLatex) {
          varName = fnDef.paramName;
        }
      }

      if (!baseExprLatex) {
        assertion.status = 'invalid_syntax';
        assertion.stepKind = null;
        assertion.feedback = {
          message: 'Não foi possível identificar a expressão a derivar.',
          severity: 'error',
        };
        return;
      }

      let derivJson = await this.adapter.differentiate(baseExprLatex, varName, signal);
      if (!derivJson) {
        assertion.status = 'incorrect';
        assertion.stepKind = null;
        assertion.feedback = buildErrorFeedback('derivative_error', {
          matchedGoal: this.findMatchingGoalHint(classified.targetKey),
        });
        assertion.validation = { engineId: this.adapter.id, validatedAt: new Date().toISOString() };
        return;
      }

      // If evaluated at a point, e.g. f'(1) = 14
      if (classified.evalAtLatex) {
        const evalParsed = await this.adapter.parse(classified.evalAtLatex, { decimalSeparator });
        if (
          evalParsed.valid &&
          evalParsed.canonicalJson !== undefined &&
          this.adapter instanceof CortexEngineAdapter
        ) {
          const sub = this.adapter.substitute(derivJson, varName, evalParsed.canonicalJson);
          if (sub !== null) derivJson = sub;
        }
      }

      const eqRes = await this.adapter.checkEquivalence(derivJson, rhsCanon, varName, signal);
      validationMethod = eqRes.method;

      if (eqRes.equivalent === true && !(this.mode === 'strict' && eqRes.method === 'numerical_check')) {
        isValidMath = true;
      } else {
        assertion.status = 'incorrect';
        assertion.stepKind = null;
        assertion.feedback = buildErrorFeedback('derivative_error', {
          matchedGoal: this.findMatchingGoalHint(classified.targetKey),
          allowRevealReference: this.mode !== 'strict',
        });
        assertion.validation = {
          engineId: this.adapter.id,
          method: eqRes.method,
          validatedAt: new Date().toISOString(),
        };
        return;
      }
    } else if (classified.intent === 'equality') {
      const lhsParsed = await this.adapter.parse(lhs, { decimalSeparator });
      if (!lhsParsed.valid || lhsParsed.canonicalJson === undefined) {
        assertion.status = 'invalid_syntax';
        assertion.stepKind = null;
        assertion.feedback = {
          message: lhsParsed.error || 'Lado esquerdo da igualdade inválido.',
          severity: 'error',
        };
        return;
      }

      const eqRes = await this.adapter.checkEquivalence(
        lhsParsed.canonicalJson,
        rhsCanon,
        undefined,
        signal
      );
      validationMethod = eqRes.method;

      if (eqRes.equivalent === true && !(this.mode === 'strict' && eqRes.method === 'numerical_check')) {
        isValidMath = true;
      } else {
        assertion.status = 'incorrect';
        assertion.stepKind = null;
        assertion.feedback = buildErrorFeedback('equality_false');
        assertion.validation = {
          engineId: this.adapter.id,
          method: eqRes.method,
          validatedAt: new Date().toISOString(),
        };
        return;
      }
    }

    if (!isValidMath) return;

    // Coherence check against previous valid assertions on the same target
    const coherence = await checkCoherence(
      classified.targetKey,
      rhsCanon,
      previousAssertions,
      this.adapter,
      signal
    );
    if (!coherence.coherent) {
      assertion.status = 'incorrect';
      assertion.stepKind = 'contradiction';
      assertion.feedback = buildErrorFeedback('contradiction', {
        contradictsSequence: coherence.contradictsSequence,
        contradictsLatex: coherence.contradictsLatex,
      });
      assertion.validation = {
        engineId: this.adapter.id,
        method: validationMethod,
        validatedAt: new Date().toISOString(),
      };
      return;
    }

    // Validated! Now check if it matches any expected goal
    assertion.status = 'correct';
    assertion.stepKind = 'intermediate';
    assertion.validation = {
      engineId: this.adapter.id,
      method: validationMethod,
      validatedAt: new Date().toISOString(),
    };

    const matched = await this.tryMatchExpectedGoal(assertion, rhsCanon, rhsRaw, hasVar, signal);
    if (!matched) {
      assertion.feedback = {
        message: 'Passo matematicamente válido.',
        severity: 'success',
      };
    }
  }

  private async tryMatchExpectedGoal(
    assertion: MathAssertion,
    rhsCanon: MathJsonExpression,
    rhsRaw: MathJsonExpression,
    hasVar: boolean,
    signal: AbortSignal
  ): Promise<boolean> {
    const goals = this.exercise.expectedResults ?? [];
    if (goals.length === 0) return false;

    const decimalSeparator = this.resolveDecimalSeparator();
    const assertionEq = splitTopLevelEquality(
      normalizeLatex(assertion.latex, { decimalSeparator })
    );
    if (!assertionEq) return false;

    for (const goal of goals) {
      const forms = [goal.latex, ...(goal.acceptedFormsLatex ?? [])];
      for (const form of forms) {
        const goalNorm = normalizeLatex(form, { decimalSeparator });
        const goalEq = splitTopLevelEquality(goalNorm);
        if (!goalEq) continue;

        // LHS targets must correspond (e.g. f(1) matches f(1), f'(x) matches f'(x))
        if (compactStr(assertionEq.lhs) !== compactStr(goalEq.lhs)) {
          continue;
        }

        const goalRhsParsed = await this.adapter.parse(goalEq.rhs, { decimalSeparator });
        if (!goalRhsParsed.valid || goalRhsParsed.canonicalJson === undefined) continue;

        const eqRes = await this.adapter.checkEquivalence(
          rhsCanon,
          goalRhsParsed.canonicalJson,
          undefined,
          signal
        );
        if (eqRes.equivalent !== true) continue;

        if (goal.requireSimplified && !this.adapter.isSimplified(rhsRaw, hasVar)) {
          assertion.stepKind = 'intermediate';
          assertion.feedback = buildErrorFeedback('unsimplified');
          return true;
        }

        assertion.stepKind = 'goal_match';
        assertion.validation = {
          engineId: this.adapter.id,
          ...assertion.validation,
          matchedExpectedResultId: goal.id,
        };
        assertion.feedback = {
          message: goal.description
            ? `Meta concluída: ${goal.description}`
            : 'Meta concluída!',
          severity: 'success',
        };
        return true;
      }
    }

    return false;
  }

  private findMatchingGoalHint(targetKey?: string): MathExpectedResult | undefined {
    if (!targetKey) return undefined;
    const compactTarget = compactStr(targetKey);
    return (this.exercise.expectedResults ?? []).find((g) => {
      const eq = splitTopLevelEquality(normalizeLatex(g.latex));
      return eq && compactStr(eq.lhs) === compactTarget;
    });
  }
}

function compactStr(s: string): string {
  return s.replace(/\s+/g, '');
}

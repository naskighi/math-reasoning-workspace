import { CortexEngineAdapter } from './adapters/CortexEngineAdapter.js';
import {
  normalizeLatex,
  parseAssignableVariableLhs,
  parseDerivativeTarget,
  parseFunctionCall,
  preValidateLatex,
  splitTopLevelComma,
  splitTopLevelCommaAssignments,
  splitTopLevelEquality,
  splitTopLevelEqualityChain,
} from './adapters/latexNormalizer.js';
import { denormalizeLatexString } from './adapters/symbolRegistry.js';
import { extractSymbols, replaceMathJsonSymbol } from './adapters/mathJsonEval.js';
import {
  collectDefinedHeads,
  collectPrimedNames,
  rewriteAbstractFunctions,
} from './adapters/abstractFunctions.js';
import { isUnrecognizedExpressionError, looksStructurallyValid } from './adapters/syntaxHeuristics.js';
import {
  parseIntegralExpression,
  parseLimitExpression,
  validateIntegralEquality,
  validateLimitEquality,
} from './calculus/calculusEngine.js';
import {
  checkMatrixEquivalence,
  containsMatrixSyntax,
  evaluateLinearExpression,
  isMatrixSimplified,
  matrixToJson,
  type MatrixValue,
} from './linear-algebra/matrixEngine.js';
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

function parseHeadingDepth(text: string): number | undefined {
  const m = text.trim().match(/^(#{1,4})\s+/);
  if (!m) return undefined;
  return Math.max(0, m[1].length - 1);
}

function hasMathJsonSymbol(node: MathJsonExpression, target: string): boolean {
  if (typeof node === 'string') return node === target;
  if (Array.isArray(node)) {
    for (let i = 1; i < node.length; i++) {
      if (hasMathJsonSymbol(node[i], target)) return true;
    }
  }
  return false;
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
  private activeEquation: { varName: string; solutions: MathJsonExpression[] } | null = null;
  private startedAt?: string;
  private completedAt?: string;
  private userTitle?: string;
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

  getTitle(): string {
    return this.userTitle ?? '';
  }

  setTitle(title: string): void {
    const clean = title.replace(/\s+/g, ' ').trim();
    this.userTitle = clean ? clean : undefined;
  }

  getExercise(): MathExercise {
    return this.exercise;
  }

  async setExercise(exercise: MathExercise): Promise<void> {
    this.abortPending();
    this.exercise = exercise;
    this.userTitle = undefined;
    if (exercise.validation?.mode) {
      this.mode = exercise.validation.mode;
    }
    this.assertions = [];
    this.activeEquation = null;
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
      const isMat = containsMatrixSyntax(eq.rhs);
      const rhsParsed = isMat
        ? { valid: true, canonicalJson: undefined }
        : await this.adapter.parse(eq.rhs, {
            decimalSeparator: this.resolveDecimalSeparator(),
          });

      if (fnCall) {
        this.scope.registerLockedDefinition(def, {
          kind: 'function',
          name: fnCall.fnName,
          paramNames: fnCall.argsLatex,
          rhsLatex: eq.rhs,
          canonicalRhs: rhsParsed.canonicalJson,
        });
      } else {
        const varName = this.extractVarNameFromLhs(eq.lhs);
        if (varName) {
          this.scope.registerLockedDefinition(def, {
            kind: 'variable',
            name: varName,
            rhsLatex: eq.rhs,
            canonicalRhs: rhsParsed.canonicalJson,
          });
        }
      }
    }
  }

  private extractVarNameFromLhs(lhs: string): string | null {
    return parseAssignableVariableLhs(lhs);
  }

  private getMultiArgFunctions(): Set<string> {
    const set = new Set<string>();
    for (const fn of this.scope.listFunctions()) {
      if (fn.paramNames.length > 1) set.add(fn.name);
    }
    return set;
  }

  private resolveDecimalSeparator(): '.' | ',' {
    const cfg = this.exercise.validation?.decimalSeparator;
    if (cfg === ',' || cfg === '.') return cfg;
    return this.locale.toLowerCase().startsWith('pt') ? ',' : '.';
  }

  private abortPending(): void {
    if (this.activeAbortController) {
      this.activeAbortController.abort();
      this.activeAbortController = null;
    }
  }

  private expandWithScope(json: MathJsonExpression, excludeVars?: Set<string>): MathJsonExpression {
    if (!(this.adapter instanceof CortexEngineAdapter)) return json;
    const subs = this.scope.getVariableSubstitutions();
    const keys = Object.keys(subs);
    if (keys.length === 0) return json;

    let current = json;
    for (let depth = 0; depth < 10; depth++) {
      const symbols = extractSymbols(current);
      const activeSubs: Record<string, MathJsonExpression> = {};
      let hasMatch = false;
      for (const k of keys) {
        if (symbols.has(k) && !excludeVars?.has(k)) {
          activeSubs[k] = subs[k];
          hasMatch = true;
        }
      }
      if (subs.e !== undefined && !excludeVars?.has('e') && hasMathJsonSymbol(current, 'ExponentialE')) {
        current = replaceMathJsonSymbol(current, 'ExponentialE', subs.e);
        continue;
      }
      if (!hasMatch) break;
      const next = this.adapter.substituteMany(current, activeSubs);
      if (next === null || JSON.stringify(next) === JSON.stringify(current)) break;
      current = next;
    }
    return current;
  }

  private hasTopLevelComma(latex: string): boolean {
    let paren = 0;
    let brace = 0;
    let bracket = 0;
    for (let i = 0; i < latex.length; i++) {
      const ch = latex[i];
      if (ch === '\\') {
        i++;
        continue;
      }
      if (ch === '(') paren++;
      else if (ch === ')') paren = Math.max(0, paren - 1);
      else if (ch === '{') brace++;
      else if (ch === '}') brace = Math.max(0, brace - 1);
      else if (ch === '[') bracket++;
      else if (ch === ']') bracket = Math.max(0, bracket - 1);
      else if (ch === ',' && paren === 0 && brace === 0 && bracket === 0) {
        return true;
      }
    }
    return false;
  }

  /**
   * Resolve derivadas Leibniz de variaveis definidas no escopo dentro de uma expressao,
   * como \frac{da}{dz} (com a = \varphi(z)) e \frac{dz}{dw} (com z = w x + b), trocando-as pela derivada.
   * A variavel do denominador nao e expandida: e ela que e a variavel independente da derivada.
   */
  private async resolveLeibnizDerivatives(latex: string, signal?: AbortSignal): Promise<string> {
    if (!(this.adapter instanceof CortexEngineAdapter)) return latex;
    const re = /\\frac\s*\{\s*d\s*([a-zA-Z])\s*\}\s*\{\s*d\s*([a-zA-Z])\s*\}/g;
    if (!re.test(latex)) return latex;
    re.lastIndex = 0;

    const subs = this.scope.getVariableSubstitutions();
    let out = '';
    let last = 0;
    let m: RegExpExecArray | null;
    while ((m = re.exec(latex)) !== null) {
      const num = m[1];
      const den = m[2];
      if (num === den || subs[num] === undefined) continue;
      // A definicao guardada no escopo ja vem expandida (a = f(w x + b)); a derivada em relacao a z
      // precisa da definicao original (a = f(z)), entao reler o texto da definicao.
      let base: MathJsonExpression = subs[num];
      const def = this.scope.getVariable(num);
      if (def?.rhsLatex) {
        const reparsed = await this.adapter.parse(def.rhsLatex, {
          decimalSeparator: this.resolveDecimalSeparator(),
        });
        if (reparsed.valid && reparsed.canonicalJson !== undefined) base = reparsed.canonicalJson;
      }
      const expanded = this.expandWithScope(base, new Set([den]));
      if (!extractSymbols(expanded).has(den)) {
        // A variavel nao depende do denominador: a derivada e 0
        out += latex.slice(last, m.index) + '(0)';
        last = m.index + m[0].length;
        continue;
      }
      const exprLatex = this.adapter.toLatex(expanded);
      if (!exprLatex) continue;
      const deriv = await this.adapter.differentiate(exprLatex, den, signal);
      if (!deriv) continue;
      const derivLatex = this.adapter.toLatex(deriv);
      if (!derivLatex) continue;
      out += latex.slice(last, m.index) + `(${derivLatex})`;
      last = m.index + m[0].length;
    }
    if (last === 0) return latex;
    return out + latex.slice(last);
  }

  private async resolveInlineDerivatives(latex: string, signal?: AbortSignal): Promise<string> {
    const resolved = await this.resolvePrimeDerivatives(latex, signal);
    return this.resolveLeibnizDerivatives(resolved, signal);
  }

  private async resolvePrimeDerivatives(latex: string, signal?: AbortSignal): Promise<string> {
    if (!(this.adapter instanceof CortexEngineAdapter)) return latex;
    const re = /([a-zA-Z]+)'\s*\(/g;
    if (!re.test(latex)) return latex;
    re.lastIndex = 0;

    let out = '';
    let lastIndex = 0;
    let match: RegExpExecArray | null;
    const decimalSeparator = this.resolveDecimalSeparator();
    const multiArgFunctions = this.getMultiArgFunctions();

    while ((match = re.exec(latex)) !== null) {
      const fnName = match[1];
      const openIdx = re.lastIndex - 1;
      let depth = 1;
      let i = openIdx + 1;
      while (i < latex.length && depth > 0) {
        if (latex[i] === '(') depth++;
        else if (latex[i] === ')') depth--;
        i++;
      }
      if (depth !== 0) break;

      const closeIdx = i - 1;
      const argLatex = latex.slice(openIdx + 1, closeIdx).trim();
      const fnDef = this.scope.getFunction(fnName);
      if (!fnDef) {
        re.lastIndex = closeIdx + 1;
        continue;
      }

      const derivJson = await this.adapter.differentiate(fnDef.rhsLatex, fnDef.paramNames[0], signal);
      if (!derivJson) {
        re.lastIndex = closeIdx + 1;
        continue;
      }

      let finalJson: MathJsonExpression = derivJson;
      if (argLatex !== fnDef.paramNames[0]) {
        let resolvedArgLatex = await this.resolveInlineDerivatives(argLatex, signal);
        const fnCallMatch = resolvedArgLatex.match(/^([a-zA-Z]+)\s*\(([^()]+)\)$/);
        if (fnCallMatch) {
          const innerDef = this.scope.getFunction(fnCallMatch[1]);
          if (innerDef) {
            const innerArg = fnCallMatch[2].trim();
            if (innerArg === innerDef.paramNames[0]) {
              resolvedArgLatex = innerDef.rhsLatex;
            } else if (innerDef.canonicalRhs !== undefined) {
              const innerParsed = await this.adapter.parse(innerArg, { decimalSeparator, multiArgFunctions });
              if (innerParsed.valid && innerParsed.canonicalJson !== undefined) {
                const subInner = this.adapter.substituteMany(innerDef.canonicalRhs, {
                  [innerDef.paramNames[0]]: this.expandWithScope(innerParsed.canonicalJson),
                });
                if (subInner !== null) {
                  resolvedArgLatex = this.adapter.toLatex(this.expandWithScope(subInner)) || resolvedArgLatex;
                }
              }
            }
          }
        }
        const argParsed = await this.adapter.parse(resolvedArgLatex, { decimalSeparator, multiArgFunctions });
        if (argParsed.valid && argParsed.canonicalJson !== undefined) {
          const sub = this.adapter.substituteMany(derivJson, {
            [fnDef.paramNames[0]]: this.expandWithScope(argParsed.canonicalJson),
          });
          if (sub !== null) finalJson = sub;
        }
      }

      const replaced = this.adapter.toLatex(this.expandWithScope(finalJson));
      if (!replaced) {
        re.lastIndex = closeIdx + 1;
        continue;
      }

      out += latex.slice(lastIndex, match.index) + `(${replaced})`;
      lastIndex = closeIdx + 1;
      re.lastIndex = closeIdx + 1;
    }

    if (lastIndex === 0) return latex;
    out += latex.slice(lastIndex);
    return out;
  }

  private async parseAssertionInput(rawLatex: string): Promise<{ valid: true; canonicalJson: MathJsonExpression } | { valid: false; error?: string }> {
    const commaParts = splitTopLevelCommaAssignments(rawLatex);
    if (commaParts) {
      for (const part of commaParts) {
        const sub = await this.parseAssertionInput(part);
        if (!sub.valid) return sub;
      }
      return { valid: true as const, canonicalJson: undefined };
    }

    const decimalSeparator = this.resolveDecimalSeparator();
    const multiArgFunctions = this.getMultiArgFunctions();
    const pre = preValidateLatex(rawLatex, { decimalSeparator, multiArgFunctions });
    if (!pre.valid) {
      return { valid: false as const, error: pre.error };
    }

    if (this.hasTopLevelComma(pre.normalized)) {
      return {
        valid: false as const,
        error: 'Separação por vírgula inválida. Use "=" em cada afirmação (ex.: z(x)=x^2, z\'(x)=2x).',
      };
    }

    const chain = splitTopLevelEqualityChain(pre.normalized);
    if (chain.length > 2) {
      for (let i = 1; i < chain.length; i++) {
        const resolved = await this.resolveInlineDerivatives(chain[i]);
        const segParsed = await this.adapter.parse(resolved, { decimalSeparator, multiArgFunctions });
        if (!segParsed.valid) {
          return { valid: false as const, error: segParsed.error };
        }
      }
      const headSub = await this.parseAssertionInput(`${chain[0]} = ${chain[chain.length - 1]}`);
      return headSub.valid
        ? { valid: true as const, canonicalJson: headSub.canonicalJson }
        : headSub;
    }

    const eq = splitTopLevelEquality(pre.normalized);
    if (eq) {
      const isSpecialLhs =
        Boolean(parseDerivativeTarget(eq.lhs)) ||
        Boolean(parseIntegralExpression(eq.lhs)) ||
        Boolean(parseLimitExpression(eq.lhs));

      if (containsMatrixSyntax(pre.normalized)) {
        return { valid: true as const, canonicalJson: undefined };
      }

      if (isSpecialLhs) {
        if (/\\infty/.test(eq.rhs.trim())) {
          return { valid: true as const, canonicalJson: undefined };
        }
        const resolvedRhs = await this.resolveInlineDerivatives(eq.rhs);
        const rhsParsed = await this.adapter.parse(resolvedRhs, { decimalSeparator, multiArgFunctions });
        return rhsParsed.valid
          ? { valid: true as const, canonicalJson: rhsParsed.canonicalJson }
          : { valid: false as const, error: rhsParsed.error };
      }

      const resolvedRhs = await this.resolveInlineDerivatives(eq.rhs);
      if (resolvedRhs !== eq.rhs) {
        const rebuilt = `${eq.lhs} = ${resolvedRhs}`;
        const parsed = await this.adapter.parse(rebuilt, { decimalSeparator, multiArgFunctions });
        return parsed.valid
          ? { valid: true as const, canonicalJson: parsed.canonicalJson }
          : { valid: false as const, error: parsed.error };
      }
    } else if (containsMatrixSyntax(pre.normalized)) {
      return { valid: true as const, canonicalJson: undefined };
    }

    const parsed = await this.adapter.parse(rawLatex, { decimalSeparator, multiArgFunctions });
    return parsed.valid
      ? { valid: true as const, canonicalJson: parsed.canonicalJson }
      : { valid: false as const, error: parsed.error };
  }

  async addAssertion(rawLatex: string, insertIndex?: number): Promise<AddAssertionResult> {
    const trimmed = (rawLatex ?? '').trim();

    if (!trimmed) {
      const emptyAssertion: MathAssertion = {
        id: nextId('assert'),
        sequence: this.assertions.length + 1,
        latex: '',
        status: 'invalid_syntax',
        feedback: {
          message: 'Digite uma expressão matemática antes de adicionar.',
          severity: 'error',
        },
        createdAt: new Date().toISOString(),
      };
      return { assertion: emptyAssertion, added: false };
    }

    if (!this.startedAt) {
      this.startedAt = new Date().toISOString();
    }

    const isMidList =
      insertIndex !== undefined &&
      insertIndex >= 0 &&
      insertIndex < this.assertions.length;
    const now = new Date().toISOString();
    const inheritedDepth = isMidList
      ? insertIndex > 0
        ? (this.assertions[insertIndex - 1].depth ?? 0)
        : 0
      : this.scope.getActiveDepth();

    const assertion: MathAssertion = {
      id: nextId('assert'),
      sequence: isMidList ? insertIndex + 1 : this.assertions.length + 1,
      kind: 'math',
      depth: inheritedDepth,
      latex: trimmed,
      canonical: undefined,
      status: 'validating',
      hintLevel: 0,
      createdAt: now,
    };

    if (isMidList) {
      this.assertions.splice(insertIndex, 0, assertion);
      for (let i = 0; i < this.assertions.length; i++) {
        this.assertions[i].sequence = i + 1;
        if (i >= insertIndex) {
          this.assertions[i].isStale = true;
        }
      }
      await this.revalidateAll();
      this.recomputeCompletionTimestamp();
      return { assertion: { ...this.assertions[insertIndex] }, added: true };
    }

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

  async addNote(
    rawText: string,
    explicitDepth?: number,
    insertIndex?: number
  ): Promise<AddAssertionResult> {
    const clean = (rawText ?? '').trim();
    if (!clean) {
      return {
        assertion: {
          id: nextId('note'),
          sequence: this.assertions.length + 1,
          kind: 'note',
          depth: this.scope.getActiveDepth(),
          latex: '',
          status: 'invalid_syntax',
          feedback: { message: 'Digite um título ou comentário.', severity: 'error' },
          createdAt: new Date().toISOString(),
        },
        added: false,
      };
    }

    if (!this.startedAt) {
      this.startedAt = new Date().toISOString();
    }

    const isMidList =
      insertIndex !== undefined &&
      insertIndex >= 0 &&
      insertIndex < this.assertions.length;
    const headingDepth = parseHeadingDepth(clean);

    if (isMidList) {
      const fallbackDepth = insertIndex > 0 ? (this.assertions[insertIndex - 1].depth ?? 0) : 0;
      const depth =
        explicitDepth !== undefined
          ? Math.max(0, Math.min(4, explicitDepth))
          : (headingDepth ?? fallbackDepth);
      const noteAssertion: MathAssertion = {
        id: nextId('note'),
        sequence: insertIndex + 1,
        kind: 'note',
        depth,
        latex: clean,
        status: 'unverified',
        stepKind: null,
        createdAt: new Date().toISOString(),
      };
      this.assertions.splice(insertIndex, 0, noteAssertion);
      for (let i = 0; i < this.assertions.length; i++) {
        this.assertions[i].sequence = i + 1;
        if (i >= insertIndex) {
          this.assertions[i].isStale = true;
        }
      }
      await this.revalidateAll();
      return { assertion: { ...this.assertions[insertIndex] }, added: true };
    }

    const depth = explicitDepth !== undefined ? Math.max(0, Math.min(4, explicitDepth)) : (headingDepth ?? this.scope.getActiveDepth());
    this.scope.enterScopeAtDepth(depth);
    this.activeEquation = null;

    const noteAssertion: MathAssertion = {
      id: nextId('note'),
      sequence: this.assertions.length + 1,
      kind: 'note',
      depth,
      latex: clean,
      status: 'unverified',
      stepKind: null,
      createdAt: new Date().toISOString(),
    };
    this.assertions.push(noteAssertion);
    return { assertion: { ...noteAssertion }, added: true };
  }

  async moveAssertion(id: string, direction: 'up' | 'down'): Promise<boolean> {
    const idx = this.assertions.findIndex((a) => a.id === id);
    if (idx === -1) return false;
    const targetIdx = direction === 'up' ? idx - 1 : idx + 1;
    if (targetIdx < 0 || targetIdx >= this.assertions.length) return false;

    const [item] = this.assertions.splice(idx, 1);
    this.assertions.splice(targetIdx, 0, item);
    for (let i = 0; i < this.assertions.length; i++) {
      this.assertions[i].sequence = i + 1;
      this.assertions[i].isStale = true;
    }
    await this.revalidateAll();
    return true;
  }

  async moveAssertionToIndex(id: string, toIndex: number): Promise<boolean> {
    const idx = this.assertions.findIndex((a) => a.id === id);
    if (idx === -1) return false;
    const target = Math.max(0, Math.min(this.assertions.length - 1, Math.trunc(toIndex)));
    if (target === idx) return false;

    const [item] = this.assertions.splice(idx, 1);
    this.assertions.splice(target, 0, item);
    for (let i = 0; i < this.assertions.length; i++) {
      this.assertions[i].sequence = i + 1;
      this.assertions[i].isStale = true;
    }
    await this.revalidateAll();
    return true;
  }

  async setAssertionDepth(id: string, depth: number): Promise<boolean> {
    const item = this.assertions.find((a) => a.id === id);
    if (!item) return false;
    const clamped = Math.max(0, Math.min(4, depth));
    if (item.depth === clamped) return false;
    item.depth = clamped;
    item.updatedAt = new Date().toISOString();
    await this.revalidateAll();
    return true;
  }

  async updateAssertion(id: string, newRawLatex: string): Promise<AddAssertionResult> {
    const idx = this.assertions.findIndex((a) => a.id === id);
    if (idx === -1) {
      return this.addAssertion(newRawLatex);
    }

    if (this.assertions[idx].kind === 'note') {
      const clean = (newRawLatex ?? '').trim();
      if (!clean) {
        return {
          assertion: {
            ...this.assertions[idx],
            status: 'invalid_syntax',
            feedback: { message: 'Digite um título ou comentário.', severity: 'error' },
          },
          added: false,
        };
      }
      const headingDepth = parseHeadingDepth(clean);
      this.assertions[idx] = {
        ...this.assertions[idx],
        latex: clean,
        depth: headingDepth ?? this.assertions[idx].depth,
        status: 'unverified',
        updatedAt: new Date().toISOString(),
      };
      await this.revalidateAll();
      return { assertion: { ...this.assertions[idx] }, added: true };
    }

    const trimmed = (newRawLatex ?? '').trim();
    if (!trimmed) {
      const emptyAssertion: MathAssertion = {
        ...this.assertions[idx],
        latex: '',
        status: 'invalid_syntax',
        feedback: {
          message: 'Digite uma expressão matemática antes de adicionar.',
          severity: 'error',
        },
      };
      return { assertion: emptyAssertion, added: false };
    }

    this.assertions[idx] = {
      ...this.assertions[idx],
      latex: trimmed,
      canonical: undefined,
      hintLevel: 0,
      updatedAt: new Date().toISOString(),
    };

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
    this.activeEquation = null;

    for (let i = 0; i < this.assertions.length; i++) {
      if (signal.aborted) break;
      const current = this.assertions[i];
      current.sequence = i + 1;
      current.isStale = false;
      if (current.kind === 'note') {
        const d = current.depth ?? parseHeadingDepth(current.latex) ?? 0;
        current.depth = d;
        this.scope.enterScopeAtDepth(d);
        this.activeEquation = null;
        current.status = 'unverified';
        continue;
      }
      if (current.depth !== undefined && current.depth < this.scope.getActiveDepth()) {
        this.scope.enterScopeAtDepth(current.depth);
      } else if (current.depth === undefined) {
        current.depth = this.scope.getActiveDepth();
      }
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
    const incorrectAssertions = this.assertions.filter(
      (a) => a.status === 'incorrect' || a.status === 'invalid_syntax'
    ).length;

    return {
      exerciseId: this.exercise.id,
      title: this.userTitle,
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
    this.userTitle = snapshot.title?.trim() || undefined;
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
    this.userTitle = undefined;
    this.assertions = [];
    this.activeEquation = null;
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

  private async validateCommaAssignments(
    assertion: MathAssertion,
    parts: string[],
    previousAssertions: MathAssertion[],
    signal: AbortSignal
  ): Promise<void> {
    const subResults: MathAssertion[] = [];
    for (const partLatex of parts) {
      const sub: MathAssertion = {
        ...assertion,
        id: `${assertion.id}__part_${subResults.length}`,
        latex: partLatex,
        canonical: undefined,
        intent: undefined,
        stepKind: null,
        feedback: undefined,
        validation: undefined,
      };
      await this.validateSingleAssertion(sub, previousAssertions, signal);
      if (sub.status !== 'correct') {
        assertion.status = sub.status;
        assertion.intent = sub.intent ?? 'equality';
        assertion.stepKind = null;
        assertion.feedback = {
          message: `Em "${partLatex}": ${sub.feedback?.message ?? 'expressão inválida.'}`,
          detail: sub.feedback?.detail,
          severity: sub.feedback?.severity ?? 'error',
        };
        assertion.validation = sub.validation;
        return;
      }
      subResults.push(sub);
    }

    const matchedSub = subResults.find((s) => s.stepKind === 'goal_match');
    assertion.status = 'correct';
    assertion.intent = subResults[subResults.length - 1]?.intent ?? 'auxiliary_definition';
    assertion.stepKind = matchedSub ? 'goal_match' : 'intermediate';
    assertion.feedback = matchedSub?.feedback ?? {
      message: `${subResults.length} afirmações registradas/validadas no rascunho.`,
      severity: 'success',
    };
    assertion.validation = {
      engineId: this.adapter.id,
      method: 'multi_assignment',
      matchedExpectedResultId: matchedSub?.validation?.matchedExpectedResultId,
      validatedAt: new Date().toISOString(),
    };
  }

  private async validateChainedEquality(
    assertion: MathAssertion,
    chain: string[],
    decimalSeparator: ',' | '.',
    previousAssertions: MathAssertion[],
    signal: AbortSignal
  ): Promise<void> {
    const parsedLinks: Array<{ raw: string; expanded: MathJsonExpression }> = [];
    for (let i = 1; i < chain.length; i++) {
      const resolved = await this.resolveInlineDerivatives(chain[i], signal);
      const parsed = await this.adapter.parse(resolved, { decimalSeparator });
      if (!parsed.valid || parsed.canonicalJson === undefined) {
        assertion.status = 'invalid_syntax';
        assertion.intent = 'equality';
        assertion.stepKind = null;
        assertion.feedback = {
          message: parsed.error || `Trecho inválido na cadeia de igualdades: "${chain[i]}".`,
          severity: 'error',
        };
        return;
      }
      parsedLinks.push({
        raw: chain[i],
        expanded: this.expandWithScope(parsed.canonicalJson),
      });
    }

    for (let i = 0; i < parsedLinks.length - 1; i++) {
      const eq = await this.adapter.checkEquivalence(
        parsedLinks[i].expanded,
        parsedLinks[i + 1].expanded,
        'x',
        signal
      );
      if (!eq.equivalent) {
        assertion.status = 'incorrect';
        assertion.intent = 'equality';
        assertion.stepKind = null;
        assertion.feedback = {
          message: `A igualdade $${denormalizeLatexString(parsedLinks[i].raw)} = ${denormalizeLatexString(parsedLinks[i + 1].raw)}$ não é equivalente.`,
          severity: 'error',
        };
        assertion.validation = { engineId: this.adapter.id, validatedAt: new Date().toISOString() };
        return;
      }
    }

    const headToTail: MathAssertion = {
      ...assertion,
      latex: `${chain[0]} = ${chain[chain.length - 1]}`,
    };
    await this.validateSingleAssertion(headToTail, previousAssertions, signal);
    assertion.canonical = headToTail.canonical;
    assertion.intent = headToTail.intent;
    assertion.stepKind = headToTail.stepKind;
    assertion.status = headToTail.status;
    assertion.feedback = headToTail.feedback;
    assertion.validation = headToTail.validation;
  }

  private recomputeCompletionTimestamp(): void {
    const matchedGoalIds = this.getMatchedGoalIds();
    const incorrect = this.assertions.filter(
      (a) => a.status === 'incorrect' || a.status === 'invalid_syntax'
    ).length;
    if (this.isCompleted(matchedGoalIds, incorrect)) {
      if (!this.completedAt) {
        this.completedAt = new Date().toISOString();
      }
    } else {
      this.completedAt = undefined;
    }
  }

  /**
   * Valida uma afirmacao. Funcoes abstratas (\varphi(z), \sigma(z), f'(z) sem definicao) sao trocadas,
   * apenas durante a validacao, por uma funcao concreta generica e sua derivada exata.
   */
  private async validateSingleAssertion(
    assertion: MathAssertion,
    previousAssertions: MathAssertion[],
    signal: AbortSignal
  ): Promise<void> {
    const original = assertion.latex;
    const allLatex = [...this.assertions.map((a) => a.latex), original];
    const rewritten = rewriteAbstractFunctions(original, {
      isDefinedFunction: (name) => Boolean(this.scope.getFunction(name)),
      primedNames: collectPrimedNames(allLatex),
      definedHeads: collectDefinedHeads(allLatex),
    });
    if (rewritten === original) {
      await this.validateSingleAssertionImpl(assertion, previousAssertions, signal);
      return;
    }
    assertion.latex = rewritten;
    try {
      await this.validateSingleAssertionImpl(assertion, previousAssertions, signal);
    } finally {
      assertion.latex = original;
    }
  }

  private async validateSingleAssertionImpl(
    assertion: MathAssertion,
    previousAssertions: MathAssertion[],
    signal: AbortSignal
  ): Promise<void> {
    const parsed = await this.parseAssertionInput(assertion.latex);
    if (!parsed.valid) {
      assertion.canonical = undefined;
      assertion.intent = undefined;
      assertion.stepKind = null;
      if (isUnrecognizedExpressionError(parsed.error) && looksStructurallyValid(assertion.latex)) {
        // A escrita parece correta, mas o motor simbolico nao entende a notacao: nao e erro do usuario
        assertion.status = 'unverified';
        assertion.feedback = {
          message: 'Não foi possível verificar esta expressão.',
          detail: 'A sintaxe parece correta, mas o motor simbólico não reconhece esta notação.',
          severity: 'warning',
        };
      } else {
        assertion.status = 'invalid_syntax';
        assertion.feedback = {
          message: parsed.error || 'Sintaxe matemática inválida.',
          severity: 'error',
        };
      }
      assertion.validation = {
        engineId: this.adapter.id,
        validatedAt: new Date().toISOString(),
      };
      return;
    }
    assertion.canonical = parsed.canonicalJson;

    this.scope.recordAssertion(assertion.id);
    const commaParts = splitTopLevelCommaAssignments(assertion.latex);
    if (commaParts) {
      await this.validateCommaAssignments(assertion, commaParts, previousAssertions, signal);
      return;
    }

    const decimalSeparator = this.resolveDecimalSeparator();
    const multiArgFunctions = this.getMultiArgFunctions();
    const normalized = normalizeLatex(assertion.latex, { decimalSeparator, multiArgFunctions });
    const chain = splitTopLevelEqualityChain(normalized);
    if (chain.length > 2) {
      await this.validateChainedEquality(assertion, chain, decimalSeparator, previousAssertions, signal);
      return;
    }
    const classified = classifyAssertionIntent(normalized, this.scope);
    assertion.intent = classified.intent;

    // 1. Expression without equality
    if (classified.intent === 'expression') {
      if (this.variant === 'scratchpad') {
        let detail = '';
        if (containsMatrixSyntax(normalized)) {
          const matRes = evaluateLinearExpression(normalized, this.scope);
          if (!matRes.ok) {
            assertion.status = 'incorrect';
            assertion.stepKind = null;
            assertion.feedback = { message: matRes.error || 'Expressão matricial inválida.', severity: 'error' };
            return;
          }
          if (matRes.value?.kind === 'scalar' && this.adapter instanceof CortexEngineAdapter) {
            const p = await this.adapter.parse(matRes.value.latex, { decimalSeparator });
            if (p.valid && p.canonicalJson) {
              const simp = this.adapter.simplifyJson(this.expandWithScope(p.canonicalJson));
              detail = `Resultado: ${this.adapter.toLatex(simp)}`;
            }
          }
        } else {
          const parsedExpr = await this.adapter.parse(normalized, { decimalSeparator });
          if (parsedExpr.valid && parsedExpr.canonicalJson && this.adapter instanceof CortexEngineAdapter) {
            const expanded = this.expandWithScope(parsedExpr.canonicalJson);
            const simp = this.adapter.simplifyJson(expanded);
            const simpLatex = this.adapter.toLatex(simp);
            if (simpLatex && simpLatex !== normalized) {
              detail = `Forma simplificada: $${simpLatex}$`;
            }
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
    const rhsRawInput = classified.rhs ?? '';
    const rhs = await this.resolveInlineDerivatives(rhsRawInput, signal);

    // Check if RHS is matrix/vector
    const rhsIsMatrix = containsMatrixSyntax(rhs);
    const rhsIsInfinity = /^\s*[+-]?\\infty\s*$/.test(rhs);

    let rhsCanon: MathJsonExpression = undefined;
    let rhsRaw: MathJsonExpression = undefined;
    let rhsExpanded: MathJsonExpression = undefined;
    let hasVar = false;
    let rhsMatrixValue: MatrixValue | null = null;

    if (rhsIsMatrix) {
      const evalRhs = evaluateLinearExpression(rhs, this.scope);
      if (!evalRhs.ok || !evalRhs.value) {
        assertion.status = 'incorrect';
        assertion.stepKind = null;
        assertion.feedback = { message: evalRhs.error || 'Matriz inválida no lado direito.', severity: 'error' };
        return;
      }
      if (evalRhs.value.kind === 'matrix') {
        rhsMatrixValue = evalRhs.value;
        assertion.canonical = matrixToJson(rhsMatrixValue);
      } else {
        const p = await this.adapter.parse(evalRhs.value.latex, { decimalSeparator });
        if (!p.valid) {
          assertion.status = 'invalid_syntax';
          assertion.feedback = { message: p.error || 'Expressão inválida.', severity: 'error' };
          return;
        }
        rhsCanon = p.canonicalJson;
        rhsRaw = p.rawJson ?? rhsCanon;
        rhsExpanded = this.expandWithScope(rhsCanon);
        hasVar = extractSymbols(rhsExpanded).size > 0;
      }
    } else if (!rhsIsInfinity) {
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
      rhsCanon = rhsParsed.canonicalJson;
      rhsRaw = rhsParsed.rawJson ?? rhsCanon;
      rhsExpanded = this.expandWithScope(rhsCanon);
      hasVar = extractSymbols(rhsExpanded).size > 0;
    }

    // 2. Auxiliary definition (a = 1, u = 2x + 1, g(x, y) = ..., A = \begin{bmatrix}...\end{bmatrix})
    if (classified.intent === 'auxiliary_definition') {
      if (
        this.activeEquation &&
        classified.varName === this.activeEquation.varName &&
        !classified.fnName &&
        rhsExpanded !== undefined &&
        this.adapter instanceof CortexEngineAdapter
      ) {
        let matchesAnyRoot = false;
        for (const sol of this.activeEquation.solutions) {
          const eq = await this.adapter.checkEquivalence(rhsExpanded, sol, undefined, signal);
          if (eq.equivalent) {
            matchesAnyRoot = true;
            break;
          }
        }
        if (!matchesAnyRoot) {
          assertion.status = 'incorrect';
          assertion.stepKind = null;
          assertion.feedback = {
            message: `O valor informado para ${classified.varName} não satisfaz a equação anterior.`,
            severity: 'error',
          };
          assertion.validation = { engineId: this.adapter.id, validatedAt: new Date().toISOString() };
          return;
        }
        this.activeEquation = null;
      }

      if (classified.fnName && (classified.argsLatex || classified.argLatex)) {
        this.scope.registerAuxiliaryFunction(
          classified.fnName,
          classified.argsLatex ?? [classified.argLatex!],
          rhs,
          rhsCanon !== undefined ? this.expandWithScope(rhsCanon) : undefined
        );
      } else if (classified.varName) {
        const expandedRhs = rhsCanon !== undefined ? this.expandWithScope(rhsCanon) : undefined;
        const varKind: 'binding' | 'equation' =
          rhsCanon !== undefined && extractSymbols(rhsCanon).size === 0 ? 'binding' : 'equation';
        this.scope.registerAuxiliaryVariable(
          classified.varName,
          rhs,
          expandedRhs,
          assertion.sequence,
          varKind
        );
      }

      const rawLhs = splitTopLevelEquality(assertion.latex)?.lhs?.trim() || denormalizeLatexString(lhs);
      assertion.status = 'correct';
      assertion.stepKind = 'intermediate';
      assertion.feedback = {
        message:
          this.variant === 'scratchpad'
            ? `Definição $${rawLhs}$ registrada no rascunho.`
            : `Definição auxiliar $${rawLhs}$ registrada.`,
        severity: 'success',
      };
      assertion.validation = {
        engineId: this.adapter.id,
        method: 'scope_definition',
        validatedAt: new Date().toISOString(),
      };
      await this.tryMatchExpectedGoal(assertion, rhsExpanded ?? rhsCanon, rhsRaw, hasVar, rhsMatrixValue, signal);
      return;
    }

    // 3. Mathematical validation by intent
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

      const argsLatex = classified.argsLatex ?? [classified.argLatex ?? ''];
      if (argsLatex.length !== fnDef.paramNames.length) {
        assertion.status = 'incorrect';
        assertion.stepKind = null;
        assertion.feedback = {
          message: `A função ${fnName} espera ${fnDef.paramNames.length} argumento(s), mas recebeu ${argsLatex.length}.`,
          severity: 'error',
        };
        return;
      }

      const isSameParams = argsLatex.every((a, i) => a === fnDef.paramNames[i]);

      if (isSameParams && !fnDef.locked && this.variant === 'scratchpad') {
        this.scope.registerAuxiliaryFunction(fnName, fnDef.paramNames, rhs, rhsExpanded);
        assertion.status = 'correct';
        assertion.stepKind = 'intermediate';
        assertion.feedback = {
          message: `Função ${fnName}(${fnDef.paramNames.join(', ')}) atualizada no rascunho.`,
          severity: 'success',
        };
        assertion.validation = { engineId: this.adapter.id, method: 'scope_definition', validatedAt: new Date().toISOString() };
        return;
      }

      let expectedJson: MathJsonExpression | null = null;
      if (isSameParams) {
        expectedJson = fnDef.canonicalRhs ?? null;
      } else if (fnDef.canonicalRhs !== undefined) {
        const subs: Record<string, MathJsonExpression> = {};
        let allArgsValid = true;
        for (let i = 0; i < fnDef.paramNames.length; i++) {
          const argP = await this.adapter.parse(argsLatex[i], { decimalSeparator });
          if (!argP.valid || argP.canonicalJson === undefined) {
            allArgsValid = false;
            break;
          }
          subs[fnDef.paramNames[i]] = this.expandWithScope(argP.canonicalJson);
        }
        if (allArgsValid) {
          if (this.adapter instanceof CortexEngineAdapter) {
            expectedJson = this.adapter.substituteMany(fnDef.canonicalRhs, subs);
          } else {
            expectedJson = fnDef.canonicalRhs;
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
        this.expandWithScope(expectedJson),
        rhsExpanded,
        fnDef.paramNames[0],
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
          isSameParams && fnDef.locked ? 'scope_override' : 'arithmetic_or_eval',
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
      // 3a. Gradient: \nabla f(x, y) = [...] or \nabla f(1, 2) = [...]
      if (classified.isGradient) {
        const fnName = classified.fnName ?? '';
        const fnDef = this.scope.getFunction(fnName);
        if (!fnDef) {
          assertion.status = 'incorrect';
          assertion.stepKind = null;
          assertion.feedback = buildErrorFeedback('unknown_function', { fnName });
          return;
        }
        if (!rhsMatrixValue) {
          assertion.status = 'incorrect';
          assertion.stepKind = null;
          assertion.feedback = {
            message: 'Escreva o gradiente como um vetor/matriz (ex.: \\begin{bmatrix} ... \\\\ ... \\end{bmatrix}).',
            severity: 'error',
          };
          return;
        }

        const evalSubs: Record<string, MathJsonExpression> = {};
        if (classified.evalAtLatex) {
          const evalArgs = splitTopLevelComma(classified.evalAtLatex);
          if (evalArgs.length !== fnDef.paramNames.length) {
            assertion.status = 'incorrect';
            assertion.feedback = {
              message: `O ponto de avaliação do gradiente de ${fnName} espera ${fnDef.paramNames.length} coordenada(s).`,
              severity: 'error',
            };
            return;
          }
          for (let i = 0; i < fnDef.paramNames.length; i++) {
            const ep = await this.adapter.parse(evalArgs[i], { decimalSeparator });
            if (ep.valid && ep.canonicalJson !== undefined) {
              evalSubs[fnDef.paramNames[i]] = this.expandWithScope(ep.canonicalJson);
            }
          }
        }

        const gradCells: string[] = [];
        for (const p of fnDef.paramNames) {
          let dJson = await this.adapter.differentiate(fnDef.rhsLatex, p, signal);
          if (!dJson) {
            assertion.status = 'incorrect';
            assertion.feedback = buildErrorFeedback('derivative_error', {
              matchedGoal: this.findMatchingGoalHint(classified.targetKey),
            });
            return;
          }
          if (Object.keys(evalSubs).length > 0 && this.adapter instanceof CortexEngineAdapter) {
            const sub = this.adapter.substituteMany(dJson, evalSubs);
            if (sub !== null) dJson = sub;
          }
          gradCells.push(
            this.adapter instanceof CortexEngineAdapter ? this.adapter.toLatex(dJson) : String(dJson)
          );
        }

        // Accept either column vector (N x 1) or row vector (1 x N)
        const expectedCol: MatrixValue = {
          kind: 'matrix',
          rows: gradCells.map((c) => [c]),
          numRows: gradCells.length,
          numCols: 1,
        };
        const expectedRow: MatrixValue = {
          kind: 'matrix',
          rows: [gradCells],
          numRows: 1,
          numCols: gradCells.length,
        };
        const targetGrad =
          rhsMatrixValue.numRows === 1 && rhsMatrixValue.numCols === gradCells.length
            ? expectedRow
            : expectedCol;

        const eqMat = await checkMatrixEquivalence(
          targetGrad,
          rhsMatrixValue,
          this.adapter as CortexEngineAdapter,
          signal
        );
        if (eqMat.equivalent) {
          isValidMath = true;
          validationMethod = eqMat.method;
        } else {
          assertion.status = 'incorrect';
          assertion.stepKind = null;
          assertion.feedback = {
            message: eqMat.message || 'Uma ou mais componentes do vetor gradiente não conferem.',
            severity: 'error',
          };
          return;
        }
      } else {
        // 3b. Standard / Partial / 2nd-order derivative
        const vars: string[] = classified.vars ? [...classified.vars] : [classified.varName ?? 'x'];
        let baseExprLatex = classified.innerExprLatex;
        let fnParamNames: string[] = [vars[0]];

        if (classified.fnName) {
          const fnDef = this.scope.getFunction(classified.fnName);
          if (fnDef) {
            baseExprLatex = fnDef.rhsLatex;
            fnParamNames = fnDef.paramNames;
            // If point evaluation like L'(1) where vars defaulted to ['x'], use fnDef.paramNames[0]
            if (classified.evalAtLatex && fnDef.paramNames.length === 1 && !vars.some((v) => v !== 'x')) {
              for (let i = 0; i < vars.length; i++) vars[i] = fnDef.paramNames[0];
            }
            if (fnDef.canonicalRhs !== undefined && this.adapter instanceof CortexEngineAdapter) {
              const expandedBase = this.expandWithScope(fnDef.canonicalRhs, new Set(vars));
              baseExprLatex = this.adapter.toLatex(expandedBase);
            }
          } else {
            const varDef = this.scope.getVariable(classified.fnName);
            if (!varDef) {
              assertion.status = 'incorrect';
              assertion.stepKind = null;
              assertion.feedback = buildErrorFeedback('unknown_function', {
                fnName: classified.fnName,
              });
              assertion.validation = { engineId: this.adapter.id, validatedAt: new Date().toISOString() };
              return;
            }
            baseExprLatex = varDef.rhsLatex;
            fnParamNames = [vars[0]];
            if (this.adapter instanceof CortexEngineAdapter) {
              const rawParsed = await this.adapter.parse(varDef.rhsLatex, { decimalSeparator });
              const baseJson =
                rawParsed.valid && rawParsed.canonicalJson !== undefined
                  ? rawParsed.canonicalJson
                  : varDef.canonicalRhs;
              if (baseJson !== undefined) {
                const expandedBase = this.expandWithScope(baseJson, new Set(vars));
                baseExprLatex = this.adapter.toLatex(expandedBase);
              }
            }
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

        // Pedagogical check for ReLU / max(0, x) at corner x = 0
        if (/\\max\s*\(\s*0\s*,|ReLU/i.test(baseExprLatex) && classified.evalAtLatex === '0') {
          assertion.status = 'incorrect';
          assertion.stepKind = null;
          assertion.feedback = {
            message: 'A função ReLU tem uma quina em z = 0 (não é diferenciável no sentido clássico; na prática usa-se subgradiente 0 ou 1).',
            severity: 'warning',
          };
          return;
        }

        let derivJson: MathJsonExpression | null = null;
        if (vars.length > 1 && this.adapter instanceof CortexEngineAdapter) {
          derivJson = await this.adapter.differentiateOrder(baseExprLatex, vars, signal);
        } else {
          derivJson = await this.adapter.differentiate(baseExprLatex, vars[0], signal);
        }

        if (!derivJson) {
          assertion.status = 'incorrect';
          assertion.stepKind = null;
          assertion.feedback = buildErrorFeedback('derivative_error', {
            matchedGoal: this.findMatchingGoalHint(classified.targetKey),
          });
          assertion.validation = { engineId: this.adapter.id, validatedAt: new Date().toISOString() };
          return;
        }

        // Evaluate derivative at a point (1D `f'(1)` or multivariable `\frac{\partial f}{\partial x}(1, 2)`)
        if (classified.evalAtLatex && this.adapter instanceof CortexEngineAdapter) {
          const evalArgs = splitTopLevelComma(classified.evalAtLatex);
          const subs: Record<string, MathJsonExpression> = {};
          const targetVars = evalArgs.length === fnParamNames.length ? fnParamNames : [vars[0]];
          for (let i = 0; i < Math.min(evalArgs.length, targetVars.length); i++) {
            const evalParsed = await this.adapter.parse(evalArgs[i], { decimalSeparator });
            if (evalParsed.valid && evalParsed.canonicalJson !== undefined) {
              subs[targetVars[i]] = this.expandWithScope(evalParsed.canonicalJson);
            }
          }
          if (Object.keys(subs).length > 0) {
            const sub = this.adapter.substituteMany(derivJson, subs);
            if (sub !== null) derivJson = sub;
          }
        }

        const expectedExpanded =
          vars.includes('e') && this.scope.getVariable('e') === undefined
            ? replaceMathJsonSymbol(rhsExpanded, 'ExponentialE', 'e')
            : rhsExpanded;

        const eqRes = await this.adapter.checkEquivalence(
          this.expandWithScope(derivJson),
          expectedExpanded,
          vars[0],
          signal
        );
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
      }
    } else if (classified.intent === 'equality') {
      const integral = parseIntegralExpression(lhs);
      const limit = !integral ? parseLimitExpression(lhs) : null;

      if (integral && this.adapter instanceof CortexEngineAdapter) {
        const iRes = await validateIntegralEquality(integral, rhs, this.adapter, signal);
        validationMethod = iRes.method || 'symbolic';
        if (!iRes.valid) {
          assertion.status = 'incorrect';
          assertion.stepKind = null;
          assertion.feedback = {
            message: iRes.message || 'O resultado da integral não confere.',
            severity: 'error',
          };
          return;
        }
        if (iRes.intermediate) {
          assertion.status = 'correct';
          assertion.stepKind = 'intermediate';
          assertion.feedback = { message: iRes.message || 'Passo intermediário válido.', severity: 'info' };
          return;
        }
        isValidMath = true;
      } else if (limit && this.adapter instanceof CortexEngineAdapter) {
        const lRes = await validateLimitEquality(limit, rhs, this.adapter, signal);
        validationMethod = lRes.method || 'symbolic';
        if (!lRes.valid) {
          assertion.status = 'incorrect';
          assertion.stepKind = null;
          assertion.feedback = {
            message: lRes.message || 'O valor do limite não confere.',
            severity: 'error',
          };
          return;
        }
        isValidMath = true;
      } else if (containsMatrixSyntax(lhs) || containsMatrixSyntax(rhs)) {
        const evalLhs = evaluateLinearExpression(lhs, this.scope);
        const evalRhs = evaluateLinearExpression(rhs, this.scope);
        if (!evalLhs.ok || !evalLhs.value || !evalRhs.ok || !evalRhs.value) {
          assertion.status = 'incorrect';
          assertion.stepKind = null;
          assertion.feedback = {
            message: evalLhs.error || evalRhs.error || 'Expressão matricial inválida.',
            severity: 'error',
          };
          return;
        }
        if (evalLhs.value.kind !== evalRhs.value.kind) {
          assertion.status = 'incorrect';
          assertion.stepKind = null;
          assertion.feedback = {
            message: 'Não é possível igualar uma matriz a um escalar.',
            severity: 'error',
          };
          return;
        }
        if (evalLhs.value.kind === 'matrix' && evalRhs.value.kind === 'matrix') {
          const eqMat = await checkMatrixEquivalence(
            evalLhs.value,
            evalRhs.value,
            this.adapter as CortexEngineAdapter,
            signal
          );
          if (!eqMat.equivalent) {
            assertion.status = 'incorrect';
            assertion.stepKind = null;
            assertion.feedback = {
              message: eqMat.message || 'As matrizes não são equivalentes.',
              severity: 'error',
            };
            return;
          }
          rhsMatrixValue = evalRhs.value;
          isValidMath = true;
          validationMethod = eqMat.method;
        } else if (evalLhs.value.kind === 'scalar' && evalRhs.value.kind === 'scalar') {
          const lp = await this.adapter.parse(evalLhs.value.latex, { decimalSeparator });
          const rp = await this.adapter.parse(evalRhs.value.latex, { decimalSeparator });
          if (!lp.valid || !rp.valid || lp.canonicalJson === undefined || rp.canonicalJson === undefined) {
            assertion.status = 'invalid_syntax';
            assertion.feedback = { message: 'Expressão escalar inválida.', severity: 'error' };
            return;
          }
          const eqRes = await this.adapter.checkEquivalence(
            this.expandWithScope(lp.canonicalJson),
            this.expandWithScope(rp.canonicalJson),
            undefined,
            signal
          );
          if (eqRes.equivalent !== true) {
            assertion.status = 'incorrect';
            assertion.stepKind = null;
            assertion.feedback = buildErrorFeedback('equality_false');
            return;
          }
          isValidMath = true;
          validationMethod = eqRes.method;
        }
      } else {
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

        const lhsExpanded = this.expandWithScope(lhsParsed.canonicalJson);
        const eqRes = await this.adapter.checkEquivalence(
          lhsExpanded,
          rhsExpanded,
          undefined,
          signal
        );
        validationMethod = eqRes.method;

        if (eqRes.equivalent === true && !(this.mode === 'strict' && eqRes.method === 'numerical_check')) {
          isValidMath = true;
        } else {
          // Check child-scope shadowing vs same-scope conflict for a simple variable LHS
          const lhsVarName = parseAssignableVariableLhs(lhs);
          const inheritedVar = lhsVarName ? this.scope.getVariable(lhsVarName) : undefined;
          const localVar = lhsVarName ? this.scope.getLocalVariable(lhsVarName) : undefined;
          if (lhsVarName && inheritedVar && !inheritedVar.locked) {
            if (!localVar && inheritedVar.kind === 'binding') {
              const varKind: 'binding' | 'equation' =
                rhsCanon !== undefined && extractSymbols(rhsCanon).size === 0 ? 'binding' : 'equation';
              this.scope.registerAuxiliaryVariable(
                lhsVarName,
                rhs,
                rhsExpanded,
                assertion.sequence,
                varKind
              );
              assertion.status = 'correct';
              assertion.stepKind = 'intermediate';
              assertion.feedback = {
                message: `Cenário $${denormalizeLatexString(lhsVarName)}$ definido neste subbloco.`,
                severity: 'success',
              };
              assertion.validation = {
                engineId: this.adapter.id,
                method: 'scope_shadowing',
                validatedAt: new Date().toISOString(),
              };
              return;
            }
            if (localVar && localVar.kind === 'binding') {
              assertion.status = 'incorrect';
              assertion.stepKind = null;
              assertion.feedback = {
                message: `Redefinição conflitante de $${denormalizeLatexString(lhsVarName)}$ no mesmo escopo (já definido como $${localVar.rhsLatex}$). Use um subbloco filho para outro cenário.`,
                severity: 'error',
              };
              assertion.validation = {
                engineId: this.adapter.id,
                method: 'scope_conflict',
                validatedAt: new Date().toISOString(),
              };
              return;
            }
          }

          // Conditional equation solving (e.g. `0 = 10w - 20` -> `20 = 10w` -> `w = 2`)
          const freeSyms = new Set([
            ...Array.from(extractSymbols(lhsExpanded)),
            ...Array.from(extractSymbols(rhsExpanded)),
          ]);
          if (freeSyms.size === 1 && this.adapter instanceof CortexEngineAdapter) {
            const [eqVar] = Array.from(freeSyms);
            const sols = this.adapter.solveEquation(lhsExpanded, rhsExpanded, eqVar);
            if (sols && sols.length > 0) {
              if (this.activeEquation && this.activeEquation.varName === eqVar) {
                const sameSols = await this.adapter.areSolutionSetsEquivalent(
                  this.activeEquation.solutions,
                  sols,
                  signal
                );
                if (sameSols) {
                  isValidMath = true;
                  validationMethod = 'conditional_equation_step';
                } else {
                  assertion.status = 'incorrect';
                  assertion.stepKind = null;
                  assertion.feedback = {
                    message: `Esta igualdade não é equivalente à equação anterior em $${eqVar}$.`,
                    severity: 'error',
                  };
                  assertion.validation = {
                    engineId: this.adapter.id,
                    method: 'conditional_equation_step',
                    validatedAt: new Date().toISOString(),
                  };
                  return;
                }
              } else {
                const prevLatex = previousAssertions[previousAssertions.length - 1]?.latex ?? '';
                const canStartEquation =
                  this.variant === 'scratchpad' ||
                  (prevLatex.length > 0 && (prevLatex.includes(lhs) || prevLatex.includes(rhs)));
                if (canStartEquation) {
                  this.activeEquation = { varName: eqVar, solutions: sols };
                  isValidMath = true;
                  validationMethod = 'conditional_equation';
                }
              }
            }
          }

          if (!isValidMath) {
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
      }
    }

    if (!isValidMath) return;

    // Coherence check against previous valid assertions on the same target in active scope chain
    if (rhsExpanded !== undefined) {
      const scopedPrevious = previousAssertions.filter((a) => this.scope.isAssertionInActiveChain(a.id));
      const coherence = await checkCoherence(
        classified.targetKey,
        rhsExpanded,
        scopedPrevious,
        this.adapter,
        signal,
        (j) => this.expandWithScope(j)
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
    }

    assertion.status = 'correct';
    assertion.stepKind = 'intermediate';
    assertion.validation = {
      engineId: this.adapter.id,
      method: validationMethod,
      validatedAt: new Date().toISOString(),
    };

    const matched = await this.tryMatchExpectedGoal(
      assertion,
      rhsExpanded ?? rhsCanon,
      rhsRaw,
      hasVar,
      rhsMatrixValue,
      signal
    );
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
    rhsMatrixValue: MatrixValue | null,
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

        if (compactStr(assertionEq.lhs) !== compactStr(goalEq.lhs)) {
          continue;
        }

        // Matrix goal matching
        if (rhsMatrixValue || containsMatrixSyntax(goalEq.rhs)) {
          const evalGoalRhs = evaluateLinearExpression(goalEq.rhs, this.scope);
          if (!evalGoalRhs.ok || !evalGoalRhs.value || evalGoalRhs.value.kind !== 'matrix' || !rhsMatrixValue) {
            continue;
          }
          const eqMat = await checkMatrixEquivalence(
            rhsMatrixValue,
            evalGoalRhs.value,
            this.adapter as CortexEngineAdapter,
            signal
          );
          if (!eqMat.equivalent) continue;

          if (
            goal.requireSimplified &&
            !(await isMatrixSimplified(rhsMatrixValue, this.adapter as CortexEngineAdapter))
          ) {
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

        // Infinity limit goal matching
        if (/^\s*[+-]?\\infty\s*$/.test(goalEq.rhs) && /^\s*[+-]?\\infty\s*$/.test(assertionEq.rhs)) {
          if (compactStr(goalEq.rhs.replace(/^\+/, '')) !== compactStr(assertionEq.rhs.replace(/^\+/, ''))) {
            continue;
          }
          assertion.stepKind = 'goal_match';
          assertion.validation = {
            engineId: this.adapter.id,
            ...assertion.validation,
            matchedExpectedResultId: goal.id,
          };
          assertion.feedback = {
            message: goal.description ? `Meta concluída: ${goal.description}` : 'Meta concluída!',
            severity: 'success',
          };
          return true;
        }

        const goalRhsParsed = await this.adapter.parse(goalEq.rhs, { decimalSeparator });
        if (!goalRhsParsed.valid || goalRhsParsed.canonicalJson === undefined) continue;

        const eqRes = await this.adapter.checkEquivalence(
          rhsCanon,
          this.expandWithScope(goalRhsParsed.canonicalJson),
          undefined,
          signal
        );
        if (eqRes.equivalent !== true) continue;

        // Check if student still relies on an auxiliary variable not present in the goal
        if (goal.requireSimplified && rhsRaw !== undefined) {
          const goalSyms = extractSymbols(goalRhsParsed.canonicalJson);
          const rawParsed = await this.adapter.parse(assertionEq.rhs, { decimalSeparator });
          if (rawParsed.valid && rawParsed.canonicalJson !== undefined) {
            const studentSyms = extractSymbols(rawParsed.canonicalJson);
            const auxSubs = this.scope.getVariableSubstitutions();
            const unexpandedAux = Array.from(studentSyms).some(
              (s) => s in auxSubs && !goalSyms.has(s)
            );
            if (unexpandedAux) {
              assertion.stepKind = 'intermediate';
              assertion.feedback = {
                message: 'Passo válido usando variável auxiliar! Substitua de volta nos termos originais para concluir a meta.',
                severity: 'info',
              };
              return true;
            }
          }
        }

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

/**
 * Formats an exercise and its step-by-step assertions into clean Markdown (with $ / $$ math blocks).
 */
export function exportResultToMarkdown(
  exercise: MathExercise,
  result: MathExerciseResult
): string {
  const lines: string[] = [];
  const title = result.title?.trim() || exercise.title || (result.exerciseId === 'scratchpad' ? 'Sem título' : 'Resolução Passo a Passo');
  lines.push(`## ${title}`);

  if (exercise.statement) {
    lines.push('', exercise.statement);
  }

  if (exercise.definitions && exercise.definitions.length > 0) {
    lines.push('', '**Definições:**');
    for (const def of exercise.definitions) {
      lines.push(`- $${def.expression}$`);
    }
  }

  if (result.assertions.length > 0) {
    lines.push('', '**Passo a passo:**');
    for (const item of result.assertions) {
      if (item.kind === 'note') {
        lines.push('', `### ${item.latex}`);
        continue;
      }
      const badge =
        item.status === 'correct'
          ? item.stepKind === 'goal_match'
            ? '✓ Meta concluída'
            : '✓ Passo válido'
          : item.status === 'incorrect'
            ? item.stepKind === 'contradiction'
              ? '✕ Contradição'
              : '✕ Incorreta'
            : item.status === 'invalid_syntax'
              ? '✕ Erro de sintaxe'
              : item.status === 'unverified' && item.feedback?.severity === 'warning'
                ? '? Não verificada'
                : item.status === 'incomplete'
                ? '! Incompleta'
                : '• Registrada';
      lines.push(`${item.sequence}. $$${item.latex}$$ *(${badge})*`);
      if (item.feedback?.message) {
        lines.push(`   > ${item.feedback.detail ? `${item.feedback.message} (${item.feedback.detail})` : item.feedback.message}`);
      }
    }
  }

  return lines.join('\n');
}

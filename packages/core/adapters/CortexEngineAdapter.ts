import { ComputeEngine } from '@cortex-js/compute-engine';
import type {
  EquivalenceResult,
  MathEngineAdapter,
  MathJsonExpression,
  ParseResult,
} from '../types/index.js';
import { preValidateLatex } from './latexNormalizer.js';
import {
  countAstNodes,
  evaluateMathJson,
  extractSymbols,
  replaceMathJsonSymbol,
} from './mathJsonEval.js';
import {
  denormalizeLatexString,
  expandActivationFunctions,
  extractMrwSymbols,
} from './symbolRegistry.js';

const MAX_AST_NODES = 400;
const TEST_POINTS = [-3, -1.5, -0.5, 0.5, 1, 2, 3.5];

export class CortexEngineAdapter implements MathEngineAdapter {
  public readonly id = 'cortex-compute-engine';
  public readonly capabilities = {
    symbolicEquivalence: true,
    derivatives: true,
    integrals: true,
    limits: true,
  };

  private ce: ComputeEngine;
  private declaredSymbols = new Set<string>();

  constructor() {
    this.ce = new ComputeEngine();
  }

  private ensureSymbolsDeclared(latex: string): void {
    for (const sym of extractMrwSymbols(latex)) {
      if (!this.declaredSymbols.has(sym)) {
        try {
          this.ce.declare(sym, 'number');
          this.declaredSymbols.add(sym);
        } catch {
          // ignore if already declared
        }
      }
    }
  }

  async parse(
    latex: string,
    options?: {
      form?: 'raw' | 'canonical';
      decimalSeparator?: '.' | ',';
      multiArgFunctions?: Set<string>;
    }
  ): Promise<ParseResult> {
    const pre = preValidateLatex(latex, {
      decimalSeparator: options?.decimalSeparator,
      multiArgFunctions: options?.multiArgFunctions,
    });
    if (!pre.valid) {
      return {
        valid: false,
        normalized: pre.normalized,
        error: pre.error,
      };
    }

    try {
      const expandedLatex = expandActivationFunctions(pre.normalized);
      this.ensureSymbolsDeclared(expandedLatex);

      const rawExpr = this.ce.parse(expandedLatex, { canonical: false });
      const canonExpr = this.ce.parse(expandedLatex, { canonical: true });

      const rawJson = rawExpr.json;
      const canonicalJson = canonExpr.json;

      if (hasErrorNode(rawJson) || hasErrorNode(canonicalJson)) {
        return {
          valid: false,
          normalized: pre.normalized,
          error: 'Expressão matemática não reconhecida. Verifique a sintaxe.',
        };
      }

      if (countAstNodes(canonicalJson) > MAX_AST_NODES) {
        return {
          valid: false,
          normalized: pre.normalized,
          error: 'Expressão muito extensa para validação simbólica.',
        };
      }

      return {
        valid: true,
        normalized: pre.normalized,
        rawJson,
        canonicalJson,
      };
    } catch (err) {
      return {
        valid: false,
        normalized: pre.normalized,
        error: err instanceof Error ? err.message : 'Erro ao interpretar expressão.',
      };
    }
  }

  private static readonly E_VAR_PLACEHOLDER = '__mrw_var_e__';

  private differentiateParsed(
    canonicalJson: MathJsonExpression,
    vars: string[],
    signal?: AbortSignal
  ): MathJsonExpression | null {
    const treatEAsVar = vars.includes('e');
    let exprJson = canonicalJson;
    if (treatEAsVar) {
      exprJson = replaceMathJsonSymbol(exprJson, 'ExponentialE', CortexEngineAdapter.E_VAR_PLACEHOLDER);
      exprJson = replaceMathJsonSymbol(exprJson, 'e', CortexEngineAdapter.E_VAR_PLACEHOLDER);
    }

    const diffVars = treatEAsVar
      ? vars.map((v) => (v === 'e' ? CortexEngineAdapter.E_VAR_PLACEHOLDER : v))
      : vars;

    let current = this.ce.box(exprJson as Parameters<ComputeEngine['box']>[0]);
    for (const v of diffVars) {
      if (signal?.aborted) return null;
      current = this.ce.box(['D', current, v]).evaluate();
      const json = current.json;
      if (hasErrorNode(json) || (Array.isArray(json) && json[0] === 'D')) {
        return null;
      }
    }

    let result: MathJsonExpression = current.json;
    if (treatEAsVar) {
      result = replaceMathJsonSymbol(result, CortexEngineAdapter.E_VAR_PLACEHOLDER, 'e');
    }
    return result;
  }

  async differentiate(
    exprLatex: string,
    varName: string,
    signal?: AbortSignal
  ): Promise<MathJsonExpression | null> {
    if (signal?.aborted) return null;

    try {
      const parsed = await this.parse(exprLatex);
      if (!parsed.valid || !parsed.canonicalJson) return null;
      if (signal?.aborted) return null;

      return this.differentiateParsed(parsed.canonicalJson, [varName], signal);
    } catch {
      return null;
    }
  }

  async checkEquivalence(
    lhs: MathJsonExpression,
    rhs: MathJsonExpression,
    varName?: string,
    signal?: AbortSignal
  ): Promise<EquivalenceResult> {
    if (signal?.aborted) {
      return { equivalent: 'undetermined', method: 'symbolic' };
    }

    // Layer 1: Symbolic equivalence via lhs - rhs
    try {
      const lhsBox = this.ce.box(lhs as Parameters<ComputeEngine['box']>[0]);
      const rhsBox = this.ce.box(rhs as Parameters<ComputeEngine['box']>[0]);

      if (lhsBox.isSame(rhsBox)) {
        return { equivalent: true, method: 'symbolic' };
      }

      const diff = this.ce.box(['Subtract', lhsBox, rhsBox]);
      const simplified = diff.simplify();
      if (simplified.isEqual(0) || simplified.json === 0) {
        return { equivalent: true, method: 'symbolic' };
      }

      const expanded = diff.expand().simplify();
      if (expanded.isEqual(0) || expanded.json === 0) {
        return { equivalent: true, method: 'symbolic' };
      }

      // Also check numeric evaluation when there are no free variables
      const symbols = new Set([
        ...extractSymbols(lhs),
        ...extractSymbols(rhs),
      ]);
      if (symbols.size === 0) {
        const lVal = evaluateMathJson(lhs);
        const rVal = evaluateMathJson(rhs);
        if (lVal !== null && rVal !== null) {
          if (Math.abs(lVal - rVal) <= 1e-9) {
            return { equivalent: true, method: 'symbolic' };
          }
          return { equivalent: false, method: 'numerical_refutation' };
        }
      }
    } catch {
      // Fall through to Layer 2 numerical refutation
    }

    if (signal?.aborted) {
      return { equivalent: 'undetermined', method: 'symbolic' };
    }

    // Layer 2: Safe AST numerical refutation / check (no eval / new Function)
    const allSymbols = Array.from(
      new Set([...extractSymbols(lhs), ...extractSymbols(rhs)])
    );
    const primaryVar = varName && allSymbols.includes(varName) ? varName : allSymbols[0];

    if (allSymbols.length <= 1) {
      let validSamples = 0;
      for (const pt of TEST_POINTS) {
        if (signal?.aborted) break;
        const env: Record<string, number> = primaryVar ? { [primaryVar]: pt } : {};
        const lVal = evaluateMathJson(lhs, { env });
        const rVal = evaluateMathJson(rhs, { env });
        if (lVal === null || rVal === null) continue;
        validSamples++;
        const tol = 1e-6 * Math.max(1, Math.abs(lVal), Math.abs(rVal));
        if (Math.abs(lVal - rVal) > tol) {
          return { equivalent: false, method: 'numerical_refutation' };
        }
      }
      if (validSamples >= 3) {
        return { equivalent: true, method: 'numerical_check' };
      }
    } else if (allSymbols.length <= 3) {
      // Multi-variable sampling for refutation
      let validSamples = 0;
      const samples = [-1.5, 0.5, 2];
      for (const s0 of samples) {
        for (const s1 of samples) {
          const env: Record<string, number> = {};
          allSymbols.forEach((sym, idx) => {
            env[sym] = idx === 0 ? s0 : idx === 1 ? s1 : 1.25;
          });
          const lVal = evaluateMathJson(lhs, { env });
          const rVal = evaluateMathJson(rhs, { env });
          if (lVal === null || rVal === null) continue;
          validSamples++;
          const tol = 1e-6 * Math.max(1, Math.abs(lVal), Math.abs(rVal));
          if (Math.abs(lVal - rVal) > tol) {
            return { equivalent: false, method: 'numerical_refutation' };
          }
        }
      }
      if (validSamples >= 3) {
        return { equivalent: true, method: 'numerical_check' };
      }
    }

    return { equivalent: 'undetermined', method: 'symbolic' };
  }

  async differentiateOrder(
    exprLatex: string,
    vars: string[],
    signal?: AbortSignal
  ): Promise<MathJsonExpression | null> {
    if (signal?.aborted || vars.length === 0) return null;
    try {
      const parsed = await this.parse(exprLatex);
      if (!parsed.valid || !parsed.canonicalJson) return null;
      return this.differentiateParsed(parsed.canonicalJson, vars, signal);
    } catch {
      return null;
    }
  }

  substituteMany(
    bodyJson: MathJsonExpression,
    substitutions: Record<string, MathJsonExpression>
  ): MathJsonExpression | null {
    try {
      const box = this.ce.box(bodyJson as Parameters<ComputeEngine['box']>[0]);
      const boxedSubs: Record<string, ReturnType<ComputeEngine['box']>> = {};
      for (const [k, v] of Object.entries(substitutions)) {
        boxedSubs[k] = this.ce.box(v as Parameters<ComputeEngine['box']>[0]);
      }
      return box.subs(boxedSubs).canonical.json;
    } catch {
      return null;
    }
  }

  /**
   * Solves `lhsJson = rhsJson` for `varName` using CortexJS `.solve()`.
   * Returns simplified MathJSON roots, or null if no finite solution set was found.
   */
  solveEquation(
    lhsJson: MathJsonExpression,
    rhsJson: MathJsonExpression,
    varName: string
  ): MathJsonExpression[] | null {
    try {
      const lhsBox = this.ce.box(lhsJson as Parameters<ComputeEngine['box']>[0]);
      const rhsBox = this.ce.box(rhsJson as Parameters<ComputeEngine['box']>[0]);
      const eqBox = this.ce.box(['Equal', lhsBox, rhsBox] as unknown as Parameters<ComputeEngine['box']>[0]);
      const sols = eqBox.solve(varName);
      if (!sols || sols.length === 0) return null;
      const valid = sols
        .map((s) => s.simplify().json)
        .filter((j) => !hasErrorNode(j));
      return valid.length > 0 ? valid : null;
    } catch {
      return null;
    }
  }

  async areSolutionSetsEquivalent(
    a: MathJsonExpression[],
    b: MathJsonExpression[],
    signal?: AbortSignal
  ): Promise<boolean> {
    if (a.length !== b.length || a.length === 0) return false;
    const matchedB = new Set<number>();
    for (const itemA of a) {
      let found = false;
      for (let j = 0; j < b.length; j++) {
        if (matchedB.has(j)) continue;
        const eq = await this.checkEquivalence(itemA, b[j], undefined, signal);
        if (eq.equivalent) {
          matchedB.add(j);
          found = true;
          break;
        }
      }
      if (!found) return false;
    }
    return true;
  }

  evaluateLatex(latex: string): MathJsonExpression | null {
    try {
      const expanded = expandActivationFunctions(latex);
      this.ensureSymbolsDeclared(expanded);
      const expr = this.ce.parse(expanded).evaluate();
      return hasErrorNode(expr.json) ? null : expr.json;
    } catch {
      return null;
    }
  }

  /**
   * Substitutes a variable with a MathJSON expression in a function body,
   * returning the canonical MathJSON result.
   */
  substitute(
    bodyJson: MathJsonExpression,
    paramName: string,
    argJson: MathJsonExpression
  ): MathJsonExpression | null {
    try {
      const box = this.ce.box(bodyJson as Parameters<ComputeEngine['box']>[0]);
      const argBox = this.ce.box(argJson as Parameters<ComputeEngine['box']>[0]);
      const sub = box.subs({ [paramName]: argBox });
      return sub.canonical.json;
    } catch {
      return null;
    }
  }

  /**
   * Evaluates a canonical MathJSON expression to a simplified form via Compute Engine.
   */
  simplifyJson(json: MathJsonExpression): MathJsonExpression {
    try {
      return this.ce.box(json as Parameters<ComputeEngine['box']>[0]).simplify().json;
    } catch {
      return json;
    }
  }

  /**
   * Converts MathJSON back to LaTeX for display (e.g. scratchpad quick eval).
   */
  toLatex(json: MathJsonExpression): string {
    try {
      const raw = this.ce.box(json as Parameters<ComputeEngine['box']>[0]).latex;
      return denormalizeLatexString(raw);
    } catch {
      return '';
    }
  }

  /**
   * Pragmatic simplification check:
   * - Strict on pure numeric expressions (e.g. `1^2 + 12 + 2` -> false, `15` -> true).
   * - Conservative on algebraic expressions (allows both `2(x+6)` and `2x+12`,
   *   blocks obvious unreduced artifacts like `1*x`, `0+x`, `x^1`, `2x + 10 + 2`).
   */
  isSimplified(rawJson: MathJsonExpression, hasVariable: boolean): boolean {
    if (!hasVariable) {
      return isNumericSimplified(rawJson);
    }
    return isAlgebraicSimplified(rawJson);
  }

  dispose(): void {
    // ComputeEngine instance can be garbage-collected
  }
}

function hasErrorNode(node: MathJsonExpression): boolean {
  if (!Array.isArray(node)) return false;
  if (node[0] === 'Error') return true;
  for (let i = 1; i < node.length; i++) {
    if (hasErrorNode(node[i])) return true;
  }
  return false;
}

function isNumericLiteral(node: MathJsonExpression): boolean {
  if (typeof node === 'number') return true;
  if (typeof node === 'object' && node !== null && !Array.isArray(node)) {
    const obj = node as Record<string, unknown>;
    return obj.num !== undefined;
  }
  if (typeof node === 'string') {
    return node === 'Pi' || node === 'ExponentialE';
  }
  return false;
}

function isNumericSimplified(node: MathJsonExpression): boolean {
  if (isNumericLiteral(node)) return true;
  if (!Array.isArray(node) || node.length === 0) return false;

  const [head, ...args] = node;
  if (head === 'Negate' && args.length === 1) {
    return isNumericLiteral(args[0]);
  }
  if ((head === 'Rational' || head === 'Divide') && args.length === 2) {
    // Allow reduced integer fractions like 1/2, -3/4
    const a = getNumericInt(args[0]);
    const b = getNumericInt(args[1]);
    if (a !== null && b !== null && b !== 0 && b !== 1) {
      return gcd(Math.abs(a), Math.abs(b)) === 1;
    }
    return false;
  }
  if (head === 'Sqrt' && args.length === 1) {
    const n = getNumericInt(args[0]);
    if (n !== null && n > 0) {
      const root = Math.sqrt(n);
      return !Number.isInteger(root);
    }
  }
  if (head === 'Delimiter' && args.length === 1) {
    return isNumericSimplified(args[0]);
  }

  // Any remaining Add, Subtract, Multiply, Power, Square on numbers is unsimplified
  return false;
}

function isAlgebraicSimplified(node: MathJsonExpression): boolean {
  if (typeof node === 'number' || typeof node === 'string') return true;
  if (!Array.isArray(node) || node.length === 0) return true;

  const [head, ...args] = node;

  if (head === 'Add') {
    let numericCount = 0;
    for (const a of args) {
      if (isZeroNode(a)) return false;
      if (isNumericLiteral(a) || isNegatedNumeric(a)) numericCount++;
      if (!isAlgebraicSimplified(a)) return false;
    }
    // Uncombined numeric constants like 2x + 10 + 2
    if (numericCount > 1) return false;
    return true;
  }

  if (head === 'Subtract' && args.length === 2) {
    if (isZeroNode(args[1])) return false;
    if ((isNumericLiteral(args[0]) || isNegatedNumeric(args[0])) && isNumericLiteral(args[1])) {
      return false;
    }
    return isAlgebraicSimplified(args[0]) && isAlgebraicSimplified(args[1]);
  }

  if (head === 'Multiply') {
    let numericCount = 0;
    for (const a of args) {
      if (isZeroNode(a) || isOneNode(a)) return false;
      if (isNumericLiteral(a)) numericCount++;
      if (!isAlgebraicSimplified(a)) return false;
    }
    // Uncombined numeric factors like 2 * 3 * x
    if (numericCount > 1) return false;
    return true;
  }

  if (head === 'Power' && args.length === 2) {
    if (isZeroNode(args[1]) || isOneNode(args[1])) return false;
    if (isNumericLiteral(args[0]) && isNumericLiteral(args[1])) return false;
    return isAlgebraicSimplified(args[0]) && isAlgebraicSimplified(args[1]);
  }

  if (head === 'Square' && args.length === 1) {
    if (isNumericLiteral(args[0])) return false;
    return isAlgebraicSimplified(args[0]);
  }

  for (const a of args) {
    if (!isAlgebraicSimplified(a)) return false;
  }
  return true;
}

function getNumericInt(node: MathJsonExpression): number | null {
  if (typeof node === 'number' && Number.isInteger(node)) return node;
  if (Array.isArray(node) && node[0] === 'Negate' && typeof node[1] === 'number' && Number.isInteger(node[1])) {
    return -node[1];
  }
  return null;
}

function isZeroNode(node: MathJsonExpression): boolean {
  return node === 0 || (typeof node === 'object' && node !== null && (node as Record<string, unknown>).num === '0');
}

function isOneNode(node: MathJsonExpression): boolean {
  return node === 1 || (typeof node === 'object' && node !== null && (node as Record<string, unknown>).num === '1');
}

function isNegatedNumeric(node: MathJsonExpression): boolean {
  return Array.isArray(node) && node[0] === 'Negate' && isNumericLiteral(node[1]);
}

function gcd(a: number, b: number): number {
  let x = a;
  let y = b;
  while (y !== 0) {
    const t = x % y;
    x = y;
    y = t;
  }
  return x;
}

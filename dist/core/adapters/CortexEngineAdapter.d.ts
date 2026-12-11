import type { EquivalenceResult, MathEngineAdapter, MathJsonExpression, ParseResult } from '../types/index.js';
export declare class CortexEngineAdapter implements MathEngineAdapter {
    readonly id = "cortex-compute-engine";
    readonly capabilities: {
        symbolicEquivalence: boolean;
        derivatives: boolean;
        integrals: boolean;
        limits: boolean;
    };
    private ce;
    private declaredSymbols;
    constructor();
    private ensureSymbolsDeclared;
    parse(latex: string, options?: {
        form?: 'raw' | 'canonical';
        decimalSeparator?: '.' | ',';
        multiArgFunctions?: Set<string>;
    }): Promise<ParseResult>;
    private static readonly E_VAR_PLACEHOLDER;
    private differentiateParsed;
    differentiate(exprLatex: string, varName: string, signal?: AbortSignal): Promise<MathJsonExpression | null>;
    checkEquivalence(lhs: MathJsonExpression, rhs: MathJsonExpression, varName?: string, signal?: AbortSignal): Promise<EquivalenceResult>;
    differentiateOrder(exprLatex: string, vars: string[], signal?: AbortSignal): Promise<MathJsonExpression | null>;
    substituteMany(bodyJson: MathJsonExpression, substitutions: Record<string, MathJsonExpression>): MathJsonExpression | null;
    /**
     * Solves `lhsJson = rhsJson` for `varName` using CortexJS `.solve()`.
     * Returns simplified MathJSON roots, or null if no finite solution set was found.
     */
    solveEquation(lhsJson: MathJsonExpression, rhsJson: MathJsonExpression, varName: string): MathJsonExpression[] | null;
    areSolutionSetsEquivalent(a: MathJsonExpression[], b: MathJsonExpression[], signal?: AbortSignal): Promise<boolean>;
    evaluateLatex(latex: string): MathJsonExpression | null;
    /**
     * Substitutes a variable with a MathJSON expression in a function body,
     * returning the canonical MathJSON result.
     */
    substitute(bodyJson: MathJsonExpression, paramName: string, argJson: MathJsonExpression): MathJsonExpression | null;
    /**
     * Evaluates a canonical MathJSON expression to a simplified form via Compute Engine.
     */
    simplifyJson(json: MathJsonExpression): MathJsonExpression;
    /**
     * Converts MathJSON back to LaTeX for display (e.g. scratchpad quick eval).
     */
    toLatex(json: MathJsonExpression): string;
    /**
     * Pragmatic simplification check:
     * - Strict on pure numeric expressions (e.g. `1^2 + 12 + 2` -> false, `15` -> true).
     * - Conservative on algebraic expressions (allows both `2(x+6)` and `2x+12`,
     *   blocks obvious unreduced artifacts like `1*x`, `0+x`, `x^1`, `2x + 10 + 2`).
     */
    isSimplified(rawJson: MathJsonExpression, hasVariable: boolean): boolean;
    dispose(): void;
}

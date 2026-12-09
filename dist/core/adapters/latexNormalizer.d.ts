export interface PreValidationResult {
    valid: boolean;
    normalized: string;
    error?: string;
}
export interface ParsedDerivativeTarget {
    kind: 'lagrange' | 'leibniz';
    fnName?: string;
    varName: string;
    evalAtLatex?: string;
    innerExprLatex?: string;
}
/**
 * Normalizes LaTeX from MathLive / authors into a consistent form before parsing.
 * Decimal comma replacement is intentionally conservative: only `\d+,\d+` without space
 * and only when `decimalSeparator === ','`.
 */
export declare function normalizeLatex(rawLatex: string, options?: {
    decimalSeparator?: '.' | ',';
}): string;
/**
 * Checks syntactic sanity before calling the symbolic engine.
 */
export declare function preValidateLatex(rawLatex: string, options?: {
    decimalSeparator?: '.' | ',';
}): PreValidationResult;
export declare function countTopLevelEquals(latex: string): number;
export declare function splitTopLevelEquality(latex: string): {
    lhs: string;
    rhs: string;
} | null;
/**
 * Parses LHS derivative notations:
 * - Lagrange: f'(x), f'(1), h'(x)
 * - Leibniz: \frac{d}{dx}(...), \frac{df}{dx}, \frac{\partial L}{\partial w}
 */
export declare function parseDerivativeTarget(lhs: string): ParsedDerivativeTarget | null;
/**
 * Parses a function call/definition head like `f(x)` or `f(1)` or `f(2x+1)`.
 */
export declare function parseFunctionCall(lhs: string): {
    fnName: string;
    argLatex: string;
} | null;

export interface PreValidationResult {
    valid: boolean;
    normalized: string;
    error?: string;
}
export interface ParsedDerivativeTarget {
    kind: 'lagrange' | 'leibniz' | 'gradient';
    fnName?: string;
    varName: string;
    vars?: string[];
    order?: number;
    evalAtLatex?: string;
    innerExprLatex?: string;
}
/**
 * Detects non-math text segments (e.g. `\text{^2 + 3x}`, `\textasciicircum`, `\^{}`)
 * that MathLive can produce when the user types in text mode or via ABNT2 dead-keys.
 */
export declare function detectNonMathTextSegments(rawLatex: string): string[];
/**
 * Converts accidental `\text{...}` and literal caret tokens back into math-mode LaTeX.
 */
export declare function convertNonMathTextToFormula(rawLatex: string): string;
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
 * Splits a comma-separated argument list at top-level (ignoring nested parens/braces).
 */
export declare function splitTopLevelComma(input: string): string[];
/**
 * Parses LHS derivative notations:
 * - Gradient: \nabla f, \nabla f(x, y), \nabla f(1, 2)
 * - Lagrange: f'(x), f''(x), f'(1), h'(x)
 * - Leibniz 1st & 2nd order: \frac{d}{dx}(...), \frac{df}{dx}, \frac{\partial L}{\partial w},
 *   \frac{\partial^2 f}{\partial x^2}, \frac{\partial^2 f}{\partial x \partial y}, dL/dw, \partial f/\partial x
 */
export declare function parseDerivativeTarget(lhs: string): ParsedDerivativeTarget | null;
/**
 * Parses a function call/definition head like `f(x)` or `f(x, y)` or `f(1, 2)`.
 */
export declare function parseFunctionCall(lhs: string): {
    fnName: string;
    argLatex: string;
    argsLatex: string[];
} | null;

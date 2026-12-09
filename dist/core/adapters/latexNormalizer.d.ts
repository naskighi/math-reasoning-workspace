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
    multiArgFunctions?: Set<string>;
}): string;
/**
 * Checks syntactic sanity before calling the symbolic engine.
 */
export declare function preValidateLatex(rawLatex: string, options?: {
    decimalSeparator?: '.' | ',';
    multiArgFunctions?: Set<string>;
}): PreValidationResult;
export declare function countTopLevelEquals(latex: string): number;
export declare function splitTopLevelEquality(latex: string): {
    lhs: string;
    rhs: string;
} | null;
/**
 * Splits a chained equality like `y = 3x = 3\cdot 3 = 9` into top-level segments.
 */
export declare function splitTopLevelEqualityChain(latex: string): string[];
/**
 * Splits top-level comma-separated statements like `x=3, y=9` only when
 * every segment contains a top-level equality (never splits pt-BR decimals like `0,10`).
 */
export declare function splitTopLevelCommaAssignments(latex: string): string[] | null;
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
/**
 * Recognizes an assignable variable LHS (single Latin letter, subscripted `w_0`,
 * Greek letter `\eta` / `\theta_0`, or normalized `mrw...`) and returns the
 * canonical symbol key used by Compute Engine (e.g. `"w_0"`, `"eta"`, `"mrwhaty"`).
 */
export declare function parseAssignableVariableLhs(normalizedLhs: string): string | null;

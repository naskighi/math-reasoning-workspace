/**
 * Reversible mapping for AI/Stats/Physics decorated symbols and layer indices
 * so CortexJS Compute Engine treats them as scalar `number` symbols instead of
 * throwing `incompatible-type` or collapsing `z^{(1)}` to `z^1`.
 */
/**
 * Normalizes known math/ML operator names written inside `\text{...}` or `\operatorname{...}`
 * BEFORE `detectNonMathTextSegments` runs, so `\text{ReLU}(x)` is allowed while `\text{^2 + 3x}` is blocked.
 */
export declare function normalizeKnownOperators(latex: string): string;
/**
 * Expands `\operatorname{ReLU}(...)` -> `\max(0, ...)` and `\operatorname{sigmoid}(...)` -> `\frac{1}{1 + e^{-(...)}}`
 * for symbolic/numeric evaluation.
 */
export declare function expandActivationFunctions(latex: string): string;
export declare function normalizeUnicodeGreek(latex: string): string;
/**
 * Normalizes Unicode accented math letters (`ŷ`, `x̄`, `ỹ`) and decorated/layered symbols
 * into `\mathrm{mrw...}` identifiers safe for Compute Engine.
 */
export declare function normalizeDecoratedSymbols(latex: string): string;
/**
 * Extracts all internal `mrw...` symbol names from normalized LaTeX so ComputeEngine
 * can declare them as `number`.
 */
export declare function extractMrwSymbols(normalizedLatex: string): string[];
/**
 * Converts an internal `mrw...` symbol name back to readable LaTeX for feedback.
 */
export declare function denormalizeSymbolToLatex(sym: string): string;
/**
 * Replaces any internal `\mathrm{mrw...}` or `mrw...` tokens in a LaTeX string
 * back into user-facing LaTeX (e.g. `\hat{y}`, `\bar{x}`, `z^{(1)}`).
 */
export declare function denormalizeLatexString(latex: string): string;

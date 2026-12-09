import type { CortexEngineAdapter } from '../adapters/CortexEngineAdapter.js';
export interface ParsedIntegral {
    kind: 'indefinite' | 'definite';
    integrandLatex: string;
    varName: string;
    lowerLatex?: string;
    upperLatex?: string;
    fullLatex: string;
}
export interface ParsedLimit {
    varName: string;
    targetLatex: string;
    direction: 'both' | 'plus' | 'minus';
    isInfinity: 'pos' | 'neg' | null;
    bodyLatex: string;
}
export interface CalculusValidationResult {
    handled: boolean;
    valid: boolean;
    intermediate?: boolean;
    method?: string;
    message?: string;
}
/**
 * Parses `\int ... dx` or `\int_{a}^{b} ... dx` or `\int_a^b ... dx`.
 */
export declare function parseIntegralExpression(latex: string): ParsedIntegral | null;
/**
 * Validates `\int f(x) dx = RHS` or `\int_a^b f(x) dx = RHS`.
 */
export declare function validateIntegralEquality(integral: ParsedIntegral, rhsLatex: string, adapter: CortexEngineAdapter, signal?: AbortSignal): Promise<CalculusValidationResult>;
/**
 * Parses `\lim_{x \to a} body` (supporting `a^+`, `a^-`, `\infty`, `+\infty`, `-\infty`).
 */
export declare function parseLimitExpression(latex: string): ParsedLimit | null;
/**
 * Validates `\lim_{x \to a} body = RHS` via direct substitution / symbolic L'Hôpital
 * and adaptive numerical convergence check.
 */
export declare function validateLimitEquality(limit: ParsedLimit, rhsLatex: string, adapter: CortexEngineAdapter, signal?: AbortSignal): Promise<CalculusValidationResult>;

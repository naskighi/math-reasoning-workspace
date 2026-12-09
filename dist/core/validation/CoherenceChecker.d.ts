import type { MathAssertion, MathEngineAdapter, MathJsonExpression } from '../types/index.js';
export interface CoherenceCheckResult {
    coherent: boolean;
    contradictsSequence?: number;
    contradictsLatex?: string;
}
/**
 * Checks whether a new assertion contradicts a previously validated assertion
 * on the same mathematical target (e.g., `f(1) = 15` followed by `f(1) = 16`).
 */
export declare function checkCoherence(targetKey: string | undefined, newRhsCanonical: MathJsonExpression, previousAssertions: MathAssertion[], adapter: MathEngineAdapter, signal?: AbortSignal, expandJson?: (json: MathJsonExpression) => MathJsonExpression): Promise<CoherenceCheckResult>;

import type { AssertionFeedback, MathExpectedResult } from '../types/index.js';
export type ErrorCategory = 'arithmetic_or_eval' | 'derivative_error' | 'scope_override' | 'contradiction' | 'unknown_function' | 'equality_false' | 'unsimplified';
export declare function buildErrorFeedback(category: ErrorCategory, context?: {
    fnName?: string;
    contradictsSequence?: number;
    contradictsLatex?: string;
    matchedGoal?: MathExpectedResult;
    allowRevealReference?: boolean;
}): AssertionFeedback;

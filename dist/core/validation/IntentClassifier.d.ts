import type { AssertionIntent } from '../types/index.js';
import type { ScopeManager } from '../scope/ScopeManager.js';
export interface ClassifiedIntent {
    intent: AssertionIntent;
    lhs?: string;
    rhs?: string;
    targetKey?: string;
    fnName?: string;
    argLatex?: string;
    argsLatex?: string[];
    varName?: string;
    vars?: string[];
    order?: number;
    isGradient?: boolean;
    evalAtLatex?: string;
    innerExprLatex?: string;
}
/**
 * Classifies a normalized LaTeX assertion into one of the domain intents.
 */
export declare function classifyAssertionIntent(normalizedLatex: string, scope: ScopeManager): ClassifiedIntent;

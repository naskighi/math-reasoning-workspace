import type { MathJsonExpression } from '../types/index.js';
export interface EvalOptions {
    env?: Record<string, number>;
    maxNodes?: number;
}
/**
 * Safe numeric evaluator over MathJSON AST.
 * NEVER uses eval() or new Function().
 */
export declare function evaluateMathJson(node: MathJsonExpression, options?: EvalOptions): number | null;
/**
 * Extracts free symbol names from a MathJSON expression (excluding known constants).
 */
export declare function extractSymbols(node: MathJsonExpression): Set<string>;
/**
 * Replaces every occurrence of a symbol string in a MathJSON AST.
 */
export declare function replaceMathJsonSymbol(node: MathJsonExpression, target: string, replacement: MathJsonExpression): MathJsonExpression;
/**
 * Numerical central difference derivative at a point for Layer-2 verification.
 */
export declare function numericalDerivativeAt(node: MathJsonExpression, varName: string, x: number, env?: Record<string, number>): number | null;
export declare function countAstNodes(node: MathJsonExpression): number;

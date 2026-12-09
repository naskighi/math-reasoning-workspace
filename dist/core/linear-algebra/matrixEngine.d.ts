import type { CortexEngineAdapter } from '../adapters/CortexEngineAdapter.js';
import type { ScopeManager } from '../scope/ScopeManager.js';
import type { MathJsonExpression } from '../types/index.js';
export interface MatrixValue {
    kind: 'matrix';
    rows: string[][];
    numRows: number;
    numCols: number;
}
export interface ScalarValue {
    kind: 'scalar';
    latex: string;
}
export type LinearValue = MatrixValue | ScalarValue;
export interface MatrixEvalResult {
    ok: boolean;
    value?: LinearValue;
    error?: string;
}
export declare function containsMatrixSyntax(latex: string): boolean;
export declare function parseMatrixLiteral(latex: string): MatrixValue | null;
/**
 * Evaluates a LaTeX expression that may contain matrices, vectors, transposes,
 * determinants, scalar-matrix products, matrix-matrix products, and matrix sums.
 */
export declare function evaluateLinearExpression(rawLatex: string, scope: ScopeManager): MatrixEvalResult;
export declare function checkMatrixEquivalence(a: MatrixValue, b: MatrixValue, adapter: CortexEngineAdapter, signal?: AbortSignal): Promise<{
    equivalent: boolean;
    method: string;
    message?: string;
}>;
export declare function isMatrixSimplified(mat: MatrixValue, adapter: CortexEngineAdapter): Promise<boolean>;
export declare function matrixToJson(mat: MatrixValue): MathJsonExpression;

import type { MathDefinition, MathJsonExpression } from '../types/index.js';
export interface RegisteredFunction {
    name: string;
    paramName: string;
    rhsLatex: string;
    canonicalRhs?: MathJsonExpression;
    locked: boolean;
    sourceId?: string;
}
export interface RegisteredVariable {
    name: string;
    rhsLatex: string;
    canonicalRhs?: MathJsonExpression;
    locked: boolean;
    sequence?: number;
}
/**
 * Manages locked exercise definitions and student-declared auxiliary definitions.
 * In `exercise` variant, exercise definitions are immutable: student attempts to
 * write `f(x) = ...` never overwrite `f`.
 * In `scratchpad` variant, students can freely declare and update functions/variables.
 */
export declare class ScopeManager {
    private functions;
    private variables;
    clear(): void;
    clearUnlocked(): void;
    registerLockedDefinition(def: MathDefinition, parsed: {
        kind: 'function' | 'variable';
        name: string;
        paramName?: string;
        rhsLatex: string;
        canonicalRhs?: MathJsonExpression;
    }): void;
    registerAuxiliaryFunction(name: string, paramName: string, rhsLatex: string, canonicalRhs?: MathJsonExpression): boolean;
    registerAuxiliaryVariable(name: string, rhsLatex: string, canonicalRhs?: MathJsonExpression, sequence?: number): boolean;
    getFunction(name: string): RegisteredFunction | undefined;
    getVariable(name: string): RegisteredVariable | undefined;
    isLockedFunction(name: string): boolean;
    isLockedVariable(name: string): boolean;
    listFunctions(): RegisteredFunction[];
    listVariables(): RegisteredVariable[];
}

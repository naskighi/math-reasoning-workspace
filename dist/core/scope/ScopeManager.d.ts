import type { MathDefinition, MathJsonExpression } from '../types/index.js';
export interface RegisteredFunction {
    name: string;
    paramName: string;
    paramNames: string[];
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
    kind?: 'binding' | 'equation';
}
export declare class ScopeNode {
    readonly parent: ScopeNode | null;
    readonly depth: number;
    readonly functions: Map<string, RegisteredFunction>;
    readonly variables: Map<string, RegisteredVariable>;
    readonly assertionIds: Set<string>;
    constructor(parent?: ScopeNode | null, depth?: number);
    resolveFunction(name: string): RegisteredFunction | undefined;
    resolveVariable(name: string): RegisteredVariable | undefined;
    listFunctions(): RegisteredFunction[];
    listVariables(): RegisteredVariable[];
}
/**
 * Manages locked exercise definitions and student-declared auxiliary definitions
 * across nested lexical scopes (`ScopeNode`).
 * Supports single and multivariable functions (`f(x)`, `f(x, y)`), chained auxiliary
 * variables (`u = 3x + 2`, `\hat{y} = w x`), shadowing in child blocks, and conflict checks.
 */
export declare class ScopeManager {
    private root;
    private stack;
    private get active();
    getActiveDepth(): number;
    recordAssertion(id: string): void;
    isAssertionInActiveChain(id: string): boolean;
    enterScopeAtDepth(targetDepth: number): ScopeNode;
    clear(): void;
    clearUnlocked(): void;
    registerLockedDefinition(def: MathDefinition, parsed: {
        kind: 'function' | 'variable';
        name: string;
        paramName?: string;
        paramNames?: string[];
        rhsLatex: string;
        canonicalRhs?: MathJsonExpression;
    }): void;
    registerAuxiliaryFunction(name: string, paramNameOrList: string | string[], rhsLatex: string, canonicalRhs?: MathJsonExpression): boolean;
    registerAuxiliaryVariable(name: string, rhsLatex: string, canonicalRhs?: MathJsonExpression, sequence?: number, kind?: 'binding' | 'equation'): boolean;
    getLocalVariable(name: string): RegisteredVariable | undefined;
    getFunction(name: string): RegisteredFunction | undefined;
    getVariable(name: string): RegisteredVariable | undefined;
    isLockedFunction(name: string): boolean;
    isLockedVariable(name: string): boolean;
    listFunctions(): RegisteredFunction[];
    listVariables(): RegisteredVariable[];
    getVariableSubstitutions(): Record<string, MathJsonExpression>;
}

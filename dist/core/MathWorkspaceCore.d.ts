import type { AddAssertionResult, MathAssertion, MathEngineAdapter, MathExercise, MathExerciseResult, WorkspaceCoreOptions, WorkspaceMode, WorkspaceVariant } from './types/index.js';
export declare class MathWorkspaceCore {
    private adapter;
    private scope;
    private exercise;
    private mode;
    private variant;
    private locale;
    private assertions;
    private activeEquation;
    private startedAt?;
    private completedAt?;
    private userTitle?;
    private activeAbortController;
    constructor(options?: WorkspaceCoreOptions);
    setAdapter(adapter: MathEngineAdapter): void;
    getAdapter(): MathEngineAdapter;
    setMode(mode: WorkspaceMode): void;
    getMode(): WorkspaceMode;
    setVariant(variant: WorkspaceVariant): void;
    getVariant(): WorkspaceVariant;
    setLocale(locale: string): void;
    getTitle(): string;
    setTitle(title: string): void;
    getExercise(): MathExercise;
    setExercise(exercise: MathExercise): Promise<void>;
    private registerExerciseDefinitions;
    private extractVarNameFromLhs;
    private getMultiArgFunctions;
    private resolveDecimalSeparator;
    private abortPending;
    private expandWithScope;
    private hasTopLevelComma;
    /**
     * Resolve derivadas Leibniz de variaveis definidas no escopo dentro de uma expressao,
     * como \frac{da}{dz} (com a = \varphi(z)) e \frac{dz}{dw} (com z = w x + b), trocando-as pela derivada.
     * A variavel do denominador nao e expandida: e ela que e a variavel independente da derivada.
     */
    private resolveLeibnizDerivatives;
    private resolveInlineDerivatives;
    private resolvePrimeDerivatives;
    private parseAssertionInput;
    addAssertion(rawLatex: string, insertIndex?: number): Promise<AddAssertionResult>;
    addNote(rawText: string, explicitDepth?: number, insertIndex?: number): Promise<AddAssertionResult>;
    moveAssertion(id: string, direction: 'up' | 'down'): Promise<boolean>;
    moveAssertionToIndex(id: string, toIndex: number): Promise<boolean>;
    setAssertionDepth(id: string, depth: number): Promise<boolean>;
    updateAssertion(id: string, newRawLatex: string): Promise<AddAssertionResult>;
    removeAssertion(id: string): Promise<void>;
    revalidateAll(): Promise<void>;
    revealNextHint(assertionId: string): MathAssertion | null;
    getAssertions(): MathAssertion[];
    getMatchedGoalIds(): string[];
    getResult(): MathExerciseResult;
    restoreResult(snapshot: MathExerciseResult): Promise<void>;
    reset(): void;
    private isCompleted;
    private validateCommaAssignments;
    private validateChainedEquality;
    private recomputeCompletionTimestamp;
    /**
     * Valida uma afirmacao. Funcoes abstratas (\varphi(z), \sigma(z), f'(z) sem definicao) sao trocadas,
     * apenas durante a validacao, por uma funcao concreta generica e sua derivada exata.
     */
    private validateSingleAssertion;
    private validateSingleAssertionImpl;
    private tryMatchExpectedGoal;
    private findMatchingGoalHint;
}
/**
 * Formats an exercise and its step-by-step assertions into clean Markdown (with $ / $$ math blocks).
 */
export declare function exportResultToMarkdown(exercise: MathExercise, result: MathExerciseResult): string;

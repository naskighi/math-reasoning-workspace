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
    private activeAbortController;
    constructor(options?: WorkspaceCoreOptions);
    setAdapter(adapter: MathEngineAdapter): void;
    getAdapter(): MathEngineAdapter;
    setMode(mode: WorkspaceMode): void;
    getMode(): WorkspaceMode;
    setVariant(variant: WorkspaceVariant): void;
    getVariant(): WorkspaceVariant;
    setLocale(locale: string): void;
    getExercise(): MathExercise;
    setExercise(exercise: MathExercise): Promise<void>;
    private registerExerciseDefinitions;
    private extractVarNameFromLhs;
    private getMultiArgFunctions;
    private resolveDecimalSeparator;
    private abortPending;
    private expandWithScope;
    private hasTopLevelComma;
    private resolveInlineDerivatives;
    private parseAssertionInput;
    addAssertion(rawLatex: string): Promise<AddAssertionResult>;
    addNote(rawText: string, explicitDepth?: number): Promise<AddAssertionResult>;
    moveAssertion(id: string, direction: 'up' | 'down'): Promise<boolean>;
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
    private validateSingleAssertion;
    private tryMatchExpectedGoal;
    private findMatchingGoalHint;
}
/**
 * Formats an exercise and its step-by-step assertions into clean Markdown (with $ / $$ math blocks).
 */
export declare function exportResultToMarkdown(exercise: MathExercise, result: MathExerciseResult): string;

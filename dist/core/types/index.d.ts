export type MathJsonExpression = unknown;
export type WorkspaceMode = 'guided' | 'strict' | 'exploratory';
export type WorkspaceVariant = 'exercise' | 'scratchpad';
export interface ParseResult {
    valid: boolean;
    normalized?: string;
    rawJson?: MathJsonExpression;
    canonicalJson?: MathJsonExpression;
    error?: string;
}
export interface EquivalenceResult {
    equivalent: boolean | 'undetermined';
    method: 'symbolic' | 'numerical_refutation' | 'numerical_check' | 'remote';
}
export interface MathEngineAdapter {
    readonly id: string;
    readonly capabilities: {
        symbolicEquivalence: boolean;
        derivatives: boolean;
        integrals: boolean;
        limits: boolean;
    };
    parse(latex: string, options?: {
        form?: 'raw' | 'canonical';
        decimalSeparator?: '.' | ',';
        multiArgFunctions?: Set<string>;
    }): Promise<ParseResult>;
    differentiate(exprLatex: string, varName: string, signal?: AbortSignal): Promise<MathJsonExpression | null>;
    checkEquivalence(lhs: MathJsonExpression, rhs: MathJsonExpression, varName?: string, signal?: AbortSignal): Promise<EquivalenceResult>;
    isSimplified(rawJson: MathJsonExpression, hasVariable: boolean): boolean;
    dispose?(): void;
}
export interface MathDefinition {
    id: string;
    name: string;
    expression: string;
    description?: string;
}
export interface MathExpectedResult {
    id: string;
    description?: string;
    latex: string;
    acceptedFormsLatex?: string[];
    requireSimplified?: boolean;
    required?: boolean;
    hints?: string[];
}
export interface MathExercise {
    id: string;
    title?: string;
    statement: string;
    definitions?: MathDefinition[];
    validation?: {
        mode: WorkspaceMode;
        validateOnAdd?: boolean;
        allowUnverifiedAssertions?: boolean;
        requireJustification?: boolean;
        decimalSeparator?: ',' | '.' | 'auto';
    };
    expectedResults?: MathExpectedResult[];
    initialAssertions?: MathAssertion[];
}
export type AssertionStatus = 'pending' | 'validating' | 'correct' | 'incorrect' | 'invalid_syntax' | 'incomplete' | 'unjustified' | 'unverified';
export type AssertionIntent = 'evaluation' | 'derivative' | 'equality' | 'auxiliary_definition' | 'expression';
export interface AssertionFeedback {
    message: string;
    detail?: string;
    hints?: string[];
    severity?: 'info' | 'success' | 'warning' | 'error';
}
export interface MathAssertion {
    id: string;
    sequence: number;
    kind?: 'math' | 'note';
    depth?: number;
    latex: string;
    canonical?: MathJsonExpression;
    intent?: AssertionIntent;
    stepKind?: 'intermediate' | 'goal_match' | 'contradiction' | null;
    isStale?: boolean;
    status: AssertionStatus;
    hintLevel?: number;
    feedback?: AssertionFeedback;
    validation?: {
        engineId: string;
        method?: string;
        ruleId?: string;
        matchedExpectedResultId?: string;
        validatedAt?: string;
    };
    createdAt: string;
    updatedAt?: string;
}
export interface MathExerciseResult {
    exerciseId: string;
    /** Titulo definido pelo usuario (usado no modo scratchpad). */
    title?: string;
    mode: WorkspaceMode;
    assertions: MathAssertion[];
    matchedGoalIds: string[];
    progress: {
        totalAssertions: number;
        correctAssertions: number;
        pendingAssertions: number;
        incorrectAssertions: number;
    };
    completed: boolean;
    startedAt?: string;
    completedAt?: string;
}
export interface WorkspaceCoreOptions {
    adapter?: MathEngineAdapter;
    mode?: WorkspaceMode;
    variant?: WorkspaceVariant;
    locale?: string;
}
export interface AddAssertionResult {
    assertion: MathAssertion;
    added: boolean;
}

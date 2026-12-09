export * from './types/index.js';
export { CortexEngineAdapter } from './adapters/CortexEngineAdapter.js';
export {
  normalizeLatex,
  preValidateLatex,
  detectNonMathTextSegments,
  convertNonMathTextToFormula,
  splitTopLevelEquality,
  parseDerivativeTarget,
  parseFunctionCall,
  parseAssignableVariableLhs,
} from './adapters/latexNormalizer.js';
export {
  evaluateMathJson,
  extractSymbols,
  numericalDerivativeAt,
  countAstNodes,
} from './adapters/mathJsonEval.js';
export {
  normalizeKnownOperators,
  expandActivationFunctions,
  normalizeDecoratedSymbols,
  denormalizeSymbolToLatex,
  denormalizeLatexString,
} from './adapters/symbolRegistry.js';
export {
  parseIntegralExpression,
  parseLimitExpression,
  validateIntegralEquality,
  validateLimitEquality,
} from './calculus/calculusEngine.js';
export {
  containsMatrixSyntax,
  parseMatrixLiteral,
  evaluateLinearExpression,
  checkMatrixEquivalence,
  isMatrixSimplified,
} from './linear-algebra/matrixEngine.js';
export { ScopeManager } from './scope/ScopeManager.js';
export { classifyAssertionIntent } from './validation/IntentClassifier.js';
export { checkCoherence } from './validation/CoherenceChecker.js';
export { buildErrorFeedback } from './validation/FeedbackEngine.js';
export { MathWorkspaceCore, exportResultToMarkdown } from './MathWorkspaceCore.js';

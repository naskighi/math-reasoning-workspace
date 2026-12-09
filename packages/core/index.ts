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
} from './adapters/latexNormalizer.js';
export {
  evaluateMathJson,
  extractSymbols,
  numericalDerivativeAt,
  countAstNodes,
} from './adapters/mathJsonEval.js';
export { ScopeManager } from './scope/ScopeManager.js';
export { classifyAssertionIntent } from './validation/IntentClassifier.js';
export { checkCoherence } from './validation/CoherenceChecker.js';
export { buildErrorFeedback } from './validation/FeedbackEngine.js';
export { MathWorkspaceCore } from './MathWorkspaceCore.js';

import type { AssertionIntent } from '../types/index.js';
import type { ScopeManager } from '../scope/ScopeManager.js';
import {
  parseDerivativeTarget,
  parseFunctionCall,
  splitTopLevelEquality,
} from '../adapters/latexNormalizer.js';

export interface ClassifiedIntent {
  intent: AssertionIntent;
  lhs?: string;
  rhs?: string;
  targetKey?: string;
  fnName?: string;
  argLatex?: string;
  varName?: string;
  evalAtLatex?: string;
  innerExprLatex?: string;
}

/**
 * Classifies a normalized LaTeX assertion into one of the 5 domain intents.
 */
export function classifyAssertionIntent(
  normalizedLatex: string,
  scope: ScopeManager
): ClassifiedIntent {
  const eq = splitTopLevelEquality(normalizedLatex);
  if (!eq) {
    return { intent: 'expression' };
  }

  const { lhs, rhs } = eq;

  // 1. Derivative notation: f'(x) = ..., f'(1) = ..., \frac{d}{dx}(...) = ...
  const deriv = parseDerivativeTarget(lhs);
  if (deriv) {
    const targetKey = deriv.fnName
      ? `${deriv.fnName}'(${deriv.evalAtLatex ?? deriv.varName})`
      : `d/d${deriv.varName}(${deriv.innerExprLatex ?? ''})`;
    return {
      intent: 'derivative',
      lhs,
      rhs,
      targetKey,
      fnName: deriv.fnName,
      varName: deriv.varName,
      evalAtLatex: deriv.evalAtLatex,
      innerExprLatex: deriv.innerExprLatex,
    };
  }

  // 2. Function evaluation or redefinition check: f(1) = ... or f(x) = ...
  const fnCall = parseFunctionCall(lhs);
  if (fnCall) {
    const isSimpleParam = /^[a-zA-Z]$/.test(fnCall.argLatex);
    const fnInScope = scope.getFunction(fnCall.fnName);

    // If function is NOT in scope and arg is a simple variable (e.g. g(x) = 2x),
    // it's an auxiliary function definition.
    if (!fnInScope && isSimpleParam) {
      return {
        intent: 'auxiliary_definition',
        lhs,
        rhs,
        targetKey: `${fnCall.fnName}(${fnCall.argLatex})`,
        fnName: fnCall.fnName,
        argLatex: fnCall.argLatex,
      };
    }

    return {
      intent: 'evaluation',
      lhs,
      rhs,
      targetKey: `${fnCall.fnName}(${fnCall.argLatex})`,
      fnName: fnCall.fnName,
      argLatex: fnCall.argLatex,
    };
  }

  // 3. Simple variable assignment: a = 1 or u = 2x + 1
  const simpleVar = lhs.match(/^([a-zA-Z])$/);
  if (simpleVar) {
    const varName = simpleVar[1];
    if (!scope.isLockedVariable(varName)) {
      return {
        intent: 'auxiliary_definition',
        lhs,
        rhs,
        targetKey: varName,
        varName,
      };
    }
  }

  // 4. General algebraic equality: 2x + 12 = 2(x + 6)
  return {
    intent: 'equality',
    lhs,
    rhs,
  };
}

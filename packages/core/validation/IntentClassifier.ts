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
  argsLatex?: string[];
  varName?: string;
  vars?: string[];
  order?: number;
  isGradient?: boolean;
  evalAtLatex?: string;
  innerExprLatex?: string;
}

/**
 * Classifies a normalized LaTeX assertion into one of the domain intents.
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

  // 1. Derivative or gradient notation: f'(x), f''(x), \frac{\partial f}{\partial x}, \nabla f
  const deriv = parseDerivativeTarget(lhs);
  if (deriv) {
    const targetKey = deriv.kind === 'gradient'
      ? `nabla_${deriv.fnName}(${deriv.evalAtLatex ?? ''})`
      : deriv.fnName
        ? `${deriv.fnName}_d${(deriv.vars ?? [deriv.varName]).join('')}(${deriv.evalAtLatex ?? ''})`
        : `d/d${deriv.varName}(${deriv.innerExprLatex ?? ''})`;
    return {
      intent: 'derivative',
      lhs,
      rhs,
      targetKey,
      fnName: deriv.fnName,
      varName: deriv.varName,
      vars: deriv.vars ?? [deriv.varName],
      order: deriv.order ?? 1,
      isGradient: deriv.kind === 'gradient',
      evalAtLatex: deriv.evalAtLatex,
      innerExprLatex: deriv.innerExprLatex,
    };
  }

  // 1b. Subscript partial shorthand: f_x(x, y) or f_x(1, 2) when f is in scope with param x
  const subPartialMatch = lhs.trim().match(/^([a-zA-Z]+)_([a-zA-Z])(?:\s*\((.+)\))?$/);
  if (subPartialMatch) {
    const fnName = subPartialMatch[1];
    const varName = subPartialMatch[2];
    const fnDef = scope.getFunction(fnName);
    if (fnDef && fnDef.paramNames.includes(varName)) {
      const arg = subPartialMatch[3]?.trim();
      const isSimpleVars = arg
        ? arg.split(',').every((a) => /^[a-zA-Z]$/.test(a.trim()))
        : true;
      return {
        intent: 'derivative',
        lhs,
        rhs,
        targetKey: `${fnName}_d${varName}(${!isSimpleVars && arg ? arg : ''})`,
        fnName,
        varName,
        vars: [varName],
        order: 1,
        evalAtLatex: !isSimpleVars && arg ? arg : undefined,
      };
    }
  }

  // 2. Function evaluation or auxiliary definition: f(1) = ..., f(x, y) = ..., f(1, 2) = ...
  const fnCall = parseFunctionCall(lhs);
  if (fnCall) {
    const allSimpleParams = fnCall.argsLatex.every((a) => /^[a-zA-Z]$/.test(a));
    const fnInScope = scope.getFunction(fnCall.fnName);

    if (!fnInScope && allSimpleParams) {
      return {
        intent: 'auxiliary_definition',
        lhs,
        rhs,
        targetKey: `${fnCall.fnName}(${fnCall.argsLatex.join(',')})`,
        fnName: fnCall.fnName,
        argLatex: fnCall.argLatex,
        argsLatex: fnCall.argsLatex,
      };
    }

    return {
      intent: 'evaluation',
      lhs,
      rhs,
      targetKey: `${fnCall.fnName}(${fnCall.argsLatex.join(',')})`,
      fnName: fnCall.fnName,
      argLatex: fnCall.argLatex,
      argsLatex: fnCall.argsLatex,
    };
  }

  // 3. Simple or normalized variable assignment: a = 1, u = 2x + 1, \mathrm{mrwhaty} = w x
  const trimmedLhs = lhs.trim();
  const simpleVar = trimmedLhs.match(/^(?:([a-zA-Z])|\\mathrm\{(mrw[a-zA-Z0-9]+)\}|(mrw[a-zA-Z0-9]+))$/);
  if (simpleVar) {
    const varName = simpleVar[1] || simpleVar[2] || simpleVar[3];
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

  // 4. General algebraic / integral / limit / matrix equality
  return {
    intent: 'equality',
    lhs,
    rhs,
  };
}

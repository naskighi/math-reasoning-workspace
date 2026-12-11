import type { MathJsonExpression } from '../types/index.js';

export interface EvalOptions {
  env?: Record<string, number>;
  maxNodes?: number;
}

interface EvalBudget {
  remaining: number;
}

/**
 * Safe numeric evaluator over MathJSON AST.
 * NEVER uses eval() or new Function().
 */
export function evaluateMathJson(
  node: MathJsonExpression,
  options: EvalOptions = {}
): number | null {
  const budget: EvalBudget = { remaining: options.maxNodes ?? 500 };
  const env = options.env ?? {};
  try {
    const val = evalNode(node, env, budget);
    return typeof val === 'number' && Number.isFinite(val) ? val : null;
  } catch {
    return null;
  }
}

function consumeBudget(budget: EvalBudget): void {
  budget.remaining -= 1;
  if (budget.remaining < 0) {
    throw new Error('Evaluation node budget exceeded');
  }
}

function evalNode(
  node: MathJsonExpression,
  env: Record<string, number>,
  budget: EvalBudget
): number {
  consumeBudget(budget);

  if (typeof node === 'number') {
    return node;
  }

  if (typeof node === 'string') {
    if (node in env) return env[node];
    if (node === 'Pi') return Math.PI;
    if (node === 'ExponentialE' || node === 'e') return Math.E;
    if (node === 'ImaginaryUnit') return NaN;
    return NaN;
  }

  if (typeof node === 'object' && node !== null && !Array.isArray(node)) {
    const obj = node as Record<string, unknown>;
    if (typeof obj.num === 'string' || typeof obj.num === 'number') {
      return Number(obj.num);
    }
    return NaN;
  }

  if (!Array.isArray(node) || node.length === 0) {
    return NaN;
  }

  const [head, ...args] = node;
  if (typeof head !== 'string') return NaN;

  switch (head) {
    case 'Add': {
      let sum = 0;
      for (const a of args) sum += evalNode(a, env, budget);
      return sum;
    }
    case 'Subtract': {
      if (args.length === 1) return -evalNode(args[0], env, budget);
      if (args.length === 2) return evalNode(args[0], env, budget) - evalNode(args[1], env, budget);
      return NaN;
    }
    case 'Negate': {
      return args.length === 1 ? -evalNode(args[0], env, budget) : NaN;
    }
    case 'Multiply': {
      let prod = 1;
      for (const a of args) prod *= evalNode(a, env, budget);
      return prod;
    }
    case 'Divide':
    case 'Rational': {
      if (args.length !== 2) return NaN;
      const denom = evalNode(args[1], env, budget);
      if (denom === 0) return NaN;
      return evalNode(args[0], env, budget) / denom;
    }
    case 'Power': {
      if (args.length !== 2) return NaN;
      const base = evalNode(args[0], env, budget);
      const exp = evalNode(args[1], env, budget);
      return Math.pow(base, exp);
    }
    case 'Square': {
      if (args.length !== 1) return NaN;
      const v = evalNode(args[0], env, budget);
      return v * v;
    }
    case 'Sqrt': {
      if (args.length !== 1) return NaN;
      const v = evalNode(args[0], env, budget);
      return v < 0 ? NaN : Math.sqrt(v);
    }
    case 'Exp': {
      return args.length === 1 ? Math.exp(evalNode(args[0], env, budget)) : NaN;
    }
    case 'Ln': {
      if (args.length !== 1) return NaN;
      const v = evalNode(args[0], env, budget);
      return v <= 0 ? NaN : Math.log(v);
    }
    case 'Log': {
      if (args.length === 1) {
        const v = evalNode(args[0], env, budget);
        return v <= 0 ? NaN : Math.log10(v);
      }
      if (args.length === 2) {
        const v = evalNode(args[0], env, budget);
        const b = evalNode(args[1], env, budget);
        if (v <= 0 || b <= 0 || b === 1) return NaN;
        return Math.log(v) / Math.log(b);
      }
      return NaN;
    }
    case 'Sin':
      return args.length === 1 ? Math.sin(evalNode(args[0], env, budget)) : NaN;
    case 'Cos':
      return args.length === 1 ? Math.cos(evalNode(args[0], env, budget)) : NaN;
    case 'Tan':
      return args.length === 1 ? Math.tan(evalNode(args[0], env, budget)) : NaN;
    case 'Tanh':
      return args.length === 1 ? Math.tanh(evalNode(args[0], env, budget)) : NaN;
    case 'Abs':
      return args.length === 1 ? Math.abs(evalNode(args[0], env, budget)) : NaN;
    case 'Max':
      return args.length >= 1 ? Math.max(...args.map((a) => evalNode(a, env, budget))) : NaN;
    case 'Min':
      return args.length >= 1 ? Math.min(...args.map((a) => evalNode(a, env, budget))) : NaN;
    case 'ReLU':
      return args.length === 1 ? Math.max(0, evalNode(args[0], env, budget)) : NaN;
    case 'Sigmoid': {
      if (args.length !== 1) return NaN;
      const v = evalNode(args[0], env, budget);
      return 1 / (1 + Math.exp(-v));
    }
    case 'Sign': {
      if (args.length !== 1) return NaN;
      const v = evalNode(args[0], env, budget);
      return v > 0 ? 1 : v < 0 ? -1 : 0;
    }
    case 'Delimiter':
    case 'Hold':
      return args.length >= 1 ? evalNode(args[0], env, budget) : NaN;
    default:
      return NaN;
  }
}

/**
 * Extracts free symbol names from a MathJSON expression (excluding known constants).
 */
export function extractSymbols(node: MathJsonExpression): Set<string> {
  const symbols = new Set<string>();
  const constants = new Set(['Pi', 'ExponentialE', 'ImaginaryUnit', 'True', 'False', 'Nothing']);

  function walk(n: MathJsonExpression): void {
    if (typeof n === 'string') {
      if (!constants.has(n)) symbols.add(n);
      return;
    }
    if (Array.isArray(n) && n.length > 0) {
      for (let i = 1; i < n.length; i++) {
        walk(n[i]);
      }
    }
  }

  walk(node);
  return symbols;
}

/**
 * Replaces every occurrence of a symbol string in a MathJSON AST.
 */
export function replaceMathJsonSymbol(
  node: MathJsonExpression,
  target: string,
  replacement: MathJsonExpression
): MathJsonExpression {
  if (typeof node === 'string') return node === target ? replacement : node;
  if (Array.isArray(node)) {
    return [
      node[0],
      ...node.slice(1).map((child) => replaceMathJsonSymbol(child, target, replacement)),
    ] as MathJsonExpression;
  }
  return node;
}

/**
 * Numerical central difference derivative at a point for Layer-2 verification.
 */
export function numericalDerivativeAt(
  node: MathJsonExpression,
  varName: string,
  x: number,
  env: Record<string, number> = {}
): number | null {
  const h = 1e-5;
  const fPlus = evaluateMathJson(node, { env: { ...env, [varName]: x + h } });
  const fMinus = evaluateMathJson(node, { env: { ...env, [varName]: x - h } });
  if (fPlus === null || fMinus === null) return null;
  const deriv = (fPlus - fMinus) / (2 * h);
  return Number.isFinite(deriv) ? deriv : null;
}

export function countAstNodes(node: MathJsonExpression): number {
  if (!Array.isArray(node)) return 1;
  let total = 1;
  for (let i = 1; i < node.length; i++) {
    total += countAstNodes(node[i]);
  }
  return total;
}

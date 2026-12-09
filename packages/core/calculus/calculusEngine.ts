import type { CortexEngineAdapter } from '../adapters/CortexEngineAdapter.js';
import { evaluateMathJson } from '../adapters/mathJsonEval.js';
import type { MathJsonExpression } from '../types/index.js';

export interface ParsedIntegral {
  kind: 'indefinite' | 'definite';
  integrandLatex: string;
  varName: string;
  lowerLatex?: string;
  upperLatex?: string;
  fullLatex: string;
}

export interface ParsedLimit {
  varName: string;
  targetLatex: string;
  direction: 'both' | 'plus' | 'minus';
  isInfinity: 'pos' | 'neg' | null;
  bodyLatex: string;
}

export interface CalculusValidationResult {
  handled: boolean;
  valid: boolean;
  intermediate?: boolean;
  method?: string;
  message?: string;
}

/**
 * Parses `\int ... dx` or `\int_{a}^{b} ... dx` or `\int_a^b ... dx`.
 */
export function parseIntegralExpression(latex: string): ParsedIntegral | null {
  const s = latex.trim();
  if (!s.startsWith('\\int')) return null;

  let rest = s.slice(4).trim();
  let lowerLatex: string | undefined;
  let upperLatex: string | undefined;

  if (rest.startsWith('_')) {
    const low = readScriptArg(rest.slice(1));
    if (!low) return null;
    lowerLatex = low.value;
    rest = low.rest.trim();
    if (rest.startsWith('^')) {
      const up = readScriptArg(rest.slice(1));
      if (!up) return null;
      upperLatex = up.value;
      rest = up.rest.trim();
    }
  } else if (rest.startsWith('^')) {
    const up = readScriptArg(rest.slice(1));
    if (!up) return null;
    upperLatex = up.value;
    rest = up.rest.trim();
    if (rest.startsWith('_')) {
      const low = readScriptArg(rest.slice(1));
      if (!low) return null;
      lowerLatex = low.value;
      rest = low.rest.trim();
    }
  }

  // Extract trailing differential d<var> (e.g., `dx`, `\, dx`, `\mathrm{d}x`)
  const diffMatch = rest.match(/^(.*?)(?:\\,|\\;|\\:|\s)*(?:\\mathrm\{d\}|\\text\{d\}|d)\s*([a-zA-Z])\s*$/);
  if (!diffMatch) return null;

  const integrandLatex = diffMatch[1].trim();
  const varName = diffMatch[2];
  if (!integrandLatex) return null;

  return {
    kind: lowerLatex !== undefined && upperLatex !== undefined ? 'definite' : 'indefinite',
    integrandLatex,
    varName,
    lowerLatex,
    upperLatex,
    fullLatex: s,
  };
}

function readScriptArg(input: string): { value: string; rest: string } | null {
  const s = input.trimStart();
  if (!s) return null;
  if (s[0] === '{') {
    let depth = 1;
    let i = 1;
    while (i < s.length && depth > 0) {
      if (s[i] === '{' && s[i - 1] !== '\\') depth++;
      else if (s[i] === '}' && s[i - 1] !== '\\') depth--;
      i++;
    }
    if (depth !== 0) return null;
    return { value: s.slice(1, i - 1).trim(), rest: s.slice(i) };
  }
  const m = s.match(/^(-?[a-zA-Z0-9]+)/);
  if (!m) return null;
  return { value: m[1], rest: s.slice(m[0].length) };
}

/**
 * Validates `\int f(x) dx = RHS` or `\int_a^b f(x) dx = RHS`.
 */
export async function validateIntegralEquality(
  integral: ParsedIntegral,
  rhsLatex: string,
  adapter: CortexEngineAdapter,
  signal?: AbortSignal
): Promise<CalculusValidationResult> {
  // If RHS still contains an unresolved \int, check if it's an intermediate step
  if (rhsLatex.includes('\\int')) {
    return {
      handled: true,
      valid: true,
      intermediate: true,
      method: 'symbolic',
      message: 'Passo intermediário de integração registrado. Continue até eliminar a integral.',
    };
  }

  const rhsParsed = await adapter.parse(rhsLatex);
  if (!rhsParsed.valid || rhsParsed.canonicalJson === undefined) {
    return { handled: true, valid: false, message: rhsParsed.error || 'Lado direito inválido.' };
  }

  if (integral.kind === 'indefinite') {
    // Proof by differentiation: d/dvar (RHS) === integrand
    const derivJson = await adapter.differentiate(rhsLatex, integral.varName, signal);
    const integParsed = await adapter.parse(integral.integrandLatex);
    if (!derivJson || !integParsed.valid || integParsed.canonicalJson === undefined) {
      return {
        handled: true,
        valid: false,
        message: 'Não foi possível verificar a primitiva simbolicamente.',
      };
    }

    const eqRes = await adapter.checkEquivalence(
      derivJson,
      integParsed.canonicalJson,
      integral.varName,
      signal
    );
    if (eqRes.equivalent === true) {
      return {
        handled: true,
        valid: true,
        method: eqRes.method,
        message: 'Integral indefinida correta (verificada por derivação).',
      };
    }
    return {
      handled: true,
      valid: false,
      method: eqRes.method,
      message: 'A derivada da sua resposta não corresponde ao integrando.',
    };
  }

  // Definite integral
  // Layer 1: Safe Composite Simpson's Rule over MathJSON AST when bounds & RHS are numeric
  const aParsed = await adapter.parse(integral.lowerLatex!);
  const bParsed = await adapter.parse(integral.upperLatex!);
  const integParsed = await adapter.parse(integral.integrandLatex);

  if (
    aParsed.valid &&
    bParsed.valid &&
    integParsed.valid &&
    aParsed.canonicalJson !== undefined &&
    bParsed.canonicalJson !== undefined &&
    integParsed.canonicalJson !== undefined
  ) {
    const a = evaluateMathJson(aParsed.canonicalJson);
    const b = evaluateMathJson(bParsed.canonicalJson);
    const rhsVal = evaluateMathJson(rhsParsed.canonicalJson);
    if (a !== null && b !== null && rhsVal !== null) {
      const approx = simpsonIntegrate(integParsed.canonicalJson, integral.varName, a, b, 256);
      if (approx !== null) {
        const tol = 1e-4 * Math.max(1, Math.abs(approx));
        if (Math.abs(approx - rhsVal) <= tol) {
          return {
            handled: true,
            valid: true,
            method: 'numerical_check',
            message: 'Integral definida correta.',
          };
        }
        return {
          handled: true,
          valid: false,
          method: 'numerical_refutation',
          message: 'O valor da integral definida não corresponde à área esperada.',
        };
      }
    }
  }

  // Layer 2: Symbolic evaluation via Compute Engine (for symbolic bounds)
  const ceVal = adapter.evaluateLatex(integral.fullLatex);
  if (ceVal !== null && !(Array.isArray(ceVal) && ceVal[0] === 'Integrate')) {
    const eqRes = await adapter.checkEquivalence(ceVal, rhsParsed.canonicalJson, undefined, signal);
    if (eqRes.equivalent === true) {
      return {
        handled: true,
        valid: true,
        method: eqRes.method,
        message: 'Integral definida correta.',
      };
    }
    if (eqRes.equivalent === false) {
      return {
        handled: true,
        valid: false,
        method: eqRes.method,
        message: 'O valor da integral definida não está correto.',
      };
    }
  }

  return {
    handled: true,
    valid: false,
    message: 'Não foi possível validar a integral definida.',
  };
}

function simpsonIntegrate(
  expr: MathJsonExpression,
  varName: string,
  a: number,
  b: number,
  n: number
): number | null {
  if (a === b) return 0;
  const h = (b - a) / n;
  const f0 = evaluateMathJson(expr, { env: { [varName]: a } });
  const fn = evaluateMathJson(expr, { env: { [varName]: b } });
  if (f0 === null || fn === null) return null;

  let sum = f0 + fn;
  for (let i = 1; i < n; i++) {
    const x = a + i * h;
    const fx = evaluateMathJson(expr, { env: { [varName]: x } });
    if (fx === null) return null;
    sum += (i % 2 === 0 ? 2 : 4) * fx;
  }
  return (h / 3) * sum;
}

/**
 * Parses `\lim_{x \to a} body` (supporting `a^+`, `a^-`, `\infty`, `+\infty`, `-\infty`).
 */
export function parseLimitExpression(latex: string): ParsedLimit | null {
  const s = latex.trim();
  if (!s.startsWith('\\lim')) return null;

  const afterLim = s.slice(4).trimStart();
  if (!afterLim.startsWith('_')) return null;

  const sub = readScriptArg(afterLim.slice(1));
  if (!sub) return null;

  const arrowMatch = sub.value.match(/^([a-zA-Z]+)\s*(?:\\to|\\rightarrow)\s*(.+)$/);
  if (!arrowMatch) return null;

  const varName = arrowMatch[1];
  let targetRaw = arrowMatch[2].trim();
  let direction: 'both' | 'plus' | 'minus' = 'both';
  let isInfinity: 'pos' | 'neg' | null = null;

  if (/^\+?\\infty$/.test(targetRaw)) {
    isInfinity = 'pos';
  } else if (/^-\\infty$/.test(targetRaw)) {
    isInfinity = 'neg';
  } else if (/\^\s*(?:\+|\{\+\})$/.test(targetRaw)) {
    direction = 'plus';
    targetRaw = targetRaw.replace(/\^\s*(?:\+|\{\+\})$/, '').trim();
  } else if (/\^\s*(?:-|\{-\})$/.test(targetRaw)) {
    direction = 'minus';
    targetRaw = targetRaw.replace(/\^\s*(?:-|\{-\})$/, '').trim();
  }

  const bodyLatex = sub.rest.trim();
  if (!bodyLatex) return null;

  return {
    varName,
    targetLatex: targetRaw,
    direction,
    isInfinity,
    bodyLatex,
  };
}

/**
 * Validates `\lim_{x \to a} body = RHS` via direct substitution / symbolic L'Hôpital
 * and adaptive numerical convergence check.
 */
export async function validateLimitEquality(
  limit: ParsedLimit,
  rhsLatex: string,
  adapter: CortexEngineAdapter,
  signal?: AbortSignal
): Promise<CalculusValidationResult> {
  const rhsNorm = rhsLatex.trim();
  const rhsIsPosInf = /^\+?\\infty$/.test(rhsNorm);
  const rhsIsNegInf = /^-\\infty$/.test(rhsNorm);

  let rhsNum: number | null = null;
  if (!rhsIsPosInf && !rhsIsNegInf) {
    const rhsParsed = await adapter.parse(rhsLatex);
    if (!rhsParsed.valid || rhsParsed.canonicalJson === undefined) {
      return { handled: true, valid: false, message: rhsParsed.error || 'Valor do limite inválido.' };
    }
    rhsNum = evaluateMathJson(rhsParsed.canonicalJson);
  }

  const bodyParsed = await adapter.parse(limit.bodyLatex);
  if (!bodyParsed.valid || bodyParsed.canonicalJson === undefined) {
    return { handled: true, valid: false, message: bodyParsed.error || 'Expressão do limite inválida.' };
  }

  // Layer 1: Finite target direct substitution or symbolic L'Hôpital (up to 3x)
  if (!limit.isInfinity && rhsNum !== null) {
    const targetParsed = await adapter.parse(limit.targetLatex);
    const targetVal =
      targetParsed.valid && targetParsed.canonicalJson !== undefined
        ? evaluateMathJson(targetParsed.canonicalJson)
        : null;

    if (targetVal !== null) {
      const directVal = evaluateMathJson(bodyParsed.canonicalJson, {
        env: { [limit.varName]: targetVal },
      });
      if (directVal !== null && Math.abs(directVal - rhsNum) <= 1e-6 * Math.max(1, Math.abs(rhsNum))) {
        return { handled: true, valid: true, method: 'symbolic', message: 'Limite correto.' };
      }

      // Symbolic L'Hôpital if body is a fraction Divide(num, den)
      const hopital = await trySymbolicLHopital(
        bodyParsed.canonicalJson,
        limit.varName,
        targetVal,
        adapter,
        signal
      );
      if (hopital !== null) {
        if (Math.abs(hopital - rhsNum) <= 1e-6 * Math.max(1, Math.abs(rhsNum))) {
          return { handled: true, valid: true, method: 'symbolic', message: 'Limite correto.' };
        }
        return {
          handled: true,
          valid: false,
          method: 'numerical_refutation',
          message: 'O valor do limite não está correto.',
        };
      }
    }
  }

  // Layer 2: Adaptive numerical approach
  if (limit.isInfinity) {
    const sign = limit.isInfinity === 'pos' ? 1 : -1;
    const vals = [1e2, 1e4, 1e6].map((m) =>
      evaluateMathJson(bodyParsed.canonicalJson, { env: { [limit.varName]: sign * m } })
    );
    if (vals.every((v) => v !== null)) {
      const v1 = vals[1]!;
      const v2 = vals[2]!;
      if (rhsIsPosInf && v2 > v1 && v2 > 1e3) {
        return { handled: true, valid: true, method: 'numerical_check', message: 'Limite correto (+∞).' };
      }
      if (rhsIsNegInf && v2 < v1 && v2 < -1e3) {
        return { handled: true, valid: true, method: 'numerical_check', message: 'Limite correto (-∞).' };
      }
      if (rhsNum !== null && Math.abs(v2 - rhsNum) <= 1e-3 * Math.max(1, Math.abs(rhsNum))) {
        return { handled: true, valid: true, method: 'numerical_check', message: 'Limite correto.' };
      }
      return {
        handled: true,
        valid: false,
        method: 'numerical_refutation',
        message: 'O limite assintótico não converge para esse valor.',
      };
    }
  } else {
    const targetParsed = await adapter.parse(limit.targetLatex);
    const a =
      targetParsed.valid && targetParsed.canonicalJson !== undefined
        ? evaluateMathJson(targetParsed.canonicalJson)
        : null;
    if (a !== null) {
      const hs = [1e-2, 1e-4, 1e-6];
      const rightVals = hs.map((h) =>
        evaluateMathJson(bodyParsed.canonicalJson, { env: { [limit.varName]: a + h } })
      );
      const leftVals = hs.map((h) =>
        evaluateMathJson(bodyParsed.canonicalJson, { env: { [limit.varName]: a - h } })
      );

      if (limit.direction === 'both') {
        const r = rightVals[2];
        const l = leftVals[2];
        if (r !== null && l !== null) {
          const tolDiff = 1e-2 * Math.max(1, Math.abs(r), Math.abs(l));
          if (Math.abs(r - l) > tolDiff) {
            return {
              handled: true,
              valid: false,
              method: 'numerical_refutation',
              message: 'Os limites laterais pela esquerda e pela direita divergem; o limite bilateral não existe.',
            };
          }
          const avg = (r + l) / 2;
          if (rhsNum !== null && Math.abs(avg - rhsNum) <= 1e-3 * Math.max(1, Math.abs(rhsNum))) {
            return { handled: true, valid: true, method: 'numerical_check', message: 'Limite correto.' };
          }
        }
      } else {
        const side = limit.direction === 'plus' ? rightVals : leftVals;
        const v1 = side[1];
        const v2 = side[2];
        if (v1 !== null && v2 !== null) {
          if (rhsIsPosInf && v2 > v1 && v2 > 1e3) {
            return { handled: true, valid: true, method: 'numerical_check', message: 'Limite lateral correto (+∞).' };
          }
          if (rhsIsNegInf && v2 < v1 && v2 < -1e3) {
            return { handled: true, valid: true, method: 'numerical_check', message: 'Limite lateral correto (-∞).' };
          }
          if (rhsNum !== null && Math.abs(v2 - rhsNum) <= 1e-3 * Math.max(1, Math.abs(rhsNum))) {
            return { handled: true, valid: true, method: 'numerical_check', message: 'Limite lateral correto.' };
          }
        }
      }
    }
  }

  return {
    handled: true,
    valid: false,
    method: 'numerical_refutation',
    message: 'O valor informado para o limite não confere.',
  };
}

async function trySymbolicLHopital(
  json: MathJsonExpression,
  varName: string,
  targetVal: number,
  adapter: CortexEngineAdapter,
  signal?: AbortSignal
): Promise<number | null> {
  if (!Array.isArray(json) || json[0] !== 'Divide' || json.length !== 3) {
    return null;
  }

  let numLatex = adapter.toLatex(json[1]);
  let denLatex = adapter.toLatex(json[2]);

  for (let step = 0; step < 3; step++) {
    const dNum = await adapter.differentiate(numLatex, varName, signal);
    const dDen = await adapter.differentiate(denLatex, varName, signal);
    if (!dNum || !dDen) return null;

    const nVal = evaluateMathJson(dNum, { env: { [varName]: targetVal } });
    const dVal = evaluateMathJson(dDen, { env: { [varName]: targetVal } });
    if (nVal !== null && dVal !== null && Math.abs(dVal) > 1e-12) {
      return nVal / dVal;
    }

    numLatex = adapter.toLatex(dNum);
    denLatex = adapter.toLatex(dDen);
  }

  return null;
}

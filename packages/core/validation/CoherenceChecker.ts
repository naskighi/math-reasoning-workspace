import type { MathAssertion, MathEngineAdapter, MathJsonExpression } from '../types/index.js';
import { splitTopLevelEquality } from '../adapters/latexNormalizer.js';

export interface CoherenceCheckResult {
  coherent: boolean;
  contradictsSequence?: number;
  contradictsLatex?: string;
}

/**
 * Checks whether a new assertion contradicts a previously validated assertion
 * on the same mathematical target (e.g., `f(1) = 15` followed by `f(1) = 16`).
 */
export async function checkCoherence(
  targetKey: string | undefined,
  newRhsCanonical: MathJsonExpression,
  previousAssertions: MathAssertion[],
  adapter: MathEngineAdapter,
  signal?: AbortSignal,
  expandJson?: (json: MathJsonExpression) => MathJsonExpression
): Promise<CoherenceCheckResult> {
  if (!targetKey) {
    return { coherent: true };
  }

  for (const prev of previousAssertions) {
    if (prev.status !== 'correct') continue;
    const prevEq = splitTopLevelEquality(prev.latex);
    if (!prevEq) continue;

    // Compare normalized LHS target key
    const prevTarget = normalizeTargetKey(prevEq.lhs);
    if (prevTarget !== normalizeTargetKey(targetKey)) continue;

    const prevParsed = await adapter.parse(prevEq.rhs);
    if (!prevParsed.valid || prevParsed.canonicalJson === undefined) continue;

    const prevExpanded = expandJson ? expandJson(prevParsed.canonicalJson) : prevParsed.canonicalJson;

    const eqRes = await adapter.checkEquivalence(
      prevExpanded,
      newRhsCanonical,
      undefined,
      signal
    );

    if (eqRes.equivalent === false) {
      return {
        coherent: false,
        contradictsSequence: prev.sequence,
        contradictsLatex: prev.latex,
      };
    }
  }

  return { coherent: true };
}

function normalizeTargetKey(lhs: string): string {
  return lhs
    .replace(/\^\{\\prime\}/g, "'")
    .replace(/\^\\prime/g, "'")
    .replace(/\\prime/g, "'")
    .replace(/\\left|\\right/g, '')
    .replace(/\s+/g, '');
}

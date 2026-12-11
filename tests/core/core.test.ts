import { describe, expect, it } from 'vitest';
import {
  MathWorkspaceCore,
  CortexEngineAdapter,
  convertNonMathTextToFormula,
  detectNonMathTextSegments,
  evaluateMathJson,
  normalizeLatex,
  type MathExercise,
} from '@mrw/core';

const BASE_EXERCISE: MathExercise = {
  id: 'ex-1',
  title: 'Avaliação e Derivada',
  statement: 'Considere $f(x) = x^2 + 12x + 2$. Determine $f(1)$ e $f\'(x)$.',
  definitions: [{ id: 'd1', name: 'f', expression: 'f(x) = x^2 + 12x + 2' }],
  validation: { mode: 'guided' },
  expectedResults: [
    { id: 'g1', latex: 'f(1) = 15', requireSimplified: true },
    { id: 'g2', latex: "f'(x) = 2x + 12", requireSimplified: true },
  ],
};

describe('MathWorkspaceCore — Cenários A-J da Especificação', () => {
  it('Cenário B: diferencia passo intermediário de meta concluída (requireSimplified)', async () => {
    const core = new MathWorkspaceCore();
    await core.setExercise(BASE_EXERCISE);

    const step1 = await core.addAssertion('f(1) = 1^2 + 12 + 2');
    expect(step1.added).toBe(true);
    expect(step1.assertion.status).toBe('correct');
    expect(step1.assertion.stepKind).toBe('intermediate');
    expect(core.getResult().matchedGoalIds).toEqual([]);

    const step2 = await core.addAssertion('f(1) = 15');
    expect(step2.added).toBe(true);
    expect(step2.assertion.status).toBe('correct');
    expect(step2.assertion.stepKind).toBe('goal_match');
    expect(core.getResult().matchedGoalIds).toEqual(['g1']);
  });

  it('Cenário C: marca erro aritmético como incorrect e fornece dicas progressivas', async () => {
    const core = new MathWorkspaceCore();
    await core.setExercise(BASE_EXERCISE);

    const err = await core.addAssertion('f(1) = 16');
    expect(err.added).toBe(true);
    expect(err.assertion.status).toBe('incorrect');
    expect(err.assertion.feedback?.hints?.length).toBeGreaterThan(0);

    const revealed = core.revealNextHint(err.assertion.id);
    expect(revealed?.hintLevel).toBe(1);
  });

  it('Cenário D & E: valida derivada simbólica e equivalências algébricas', async () => {
    const core = new MathWorkspaceCore();
    await core.setExercise({
      id: 'ex-chain',
      statement: 'Derive $h(x) = (2x + 1)^2$.',
      definitions: [{ id: 'dh', name: 'h', expression: 'h(x) = (2x + 1)^2' }],
      expectedResults: [
        {
          id: 'gh',
          latex: "h'(x) = 4(2x + 1)",
          acceptedFormsLatex: ["h'(x) = 8x + 4"],
          requireSimplified: true,
        },
      ],
    });

    const d1 = await core.addAssertion("h'(x) = 4(2x + 1)");
    expect(d1.assertion.status).toBe('correct');
    expect(d1.assertion.stepKind).toBe('goal_match');
    expect(core.getResult().completed).toBe(true);

    // Also test commuted polynomial form on BASE_EXERCISE
    await core.setExercise(BASE_EXERCISE);
    const d2 = await core.addAssertion("f'(x) = 12 + 2x");
    expect(d2.assertion.status).toBe('correct');
    expect(d2.assertion.stepKind).toBe('goal_match');
  });

  it('Cenário F: aceita sintaxe inválida no histórico com status invalid_syntax e rejeita apenas vazio', async () => {
    const core = new MathWorkspaceCore();
    await core.setExercise(BASE_EXERCISE);

    const empty = await core.addAssertion('   ');
    expect(empty.added).toBe(false);
    expect(empty.assertion.status).toBe('invalid_syntax');
    expect(core.getAssertions()).toHaveLength(0);

    const bad = await core.addAssertion("f'(x) = 2x +");
    expect(bad.added).toBe(true);
    expect(bad.assertion.status).toBe('invalid_syntax');
    expect(core.getAssertions()).toHaveLength(1);
    expect(core.getResult().progress.incorrectAssertions).toBe(1);
  });

  it('Cenário H: salva e restaura resolução via getResult() / restoreResult()', async () => {
    const core = new MathWorkspaceCore();
    await core.setExercise(BASE_EXERCISE);
    await core.addAssertion('f(1) = 15');
    await core.addAssertion("f'(x) = 2x + 12");

    const snapshot = core.getResult();
    expect(snapshot.completed).toBe(true);
    expect(snapshot.assertions).toHaveLength(2);

    const core2 = new MathWorkspaceCore();
    await core2.setExercise(BASE_EXERCISE);
    await core2.restoreResult(snapshot);
    expect(core2.getResult().completed).toBe(true);
    expect(core2.getResult().matchedGoalIds).toEqual(['g1', 'g2']);
  });

  it('Cenário I: escopo imutável impede sobrescrever f(x) do enunciado', async () => {
    const core = new MathWorkspaceCore();
    await core.setExercise(BASE_EXERCISE);

    const overrideAttempt = await core.addAssertion('f(x) = 16');
    expect(overrideAttempt.assertion.status).toBe('incorrect');

    // Original f(1) = 15 must still be validated against x^2 + 12x + 2, not 16
    const evalAfter = await core.addAssertion('f(1) = 15');
    expect(evalAfter.assertion.status).toBe('correct');
    expect(evalAfter.assertion.stepKind).toBe('goal_match');
  });

  it('Cenário J: cascata de revalidação ao editar etapa anterior', async () => {
    const core = new MathWorkspaceCore();
    await core.setExercise({
      ...BASE_EXERCISE,
      validation: { mode: 'strict' },
    });

    const a1 = await core.addAssertion('f(1) = 16'); // incorrect
    await core.addAssertion('f(1) = 15');
    await core.addAssertion("f'(x) = 2x + 12");
    expect(core.getResult().completed).toBe(false); // strict mode blocks completion due to a1

    // Fix a1 to a valid intermediate step
    await core.updateAssertion(a1.assertion.id, 'f(1) = 1 + 12 + 2');
    expect(core.getResult().completed).toBe(true);
  });

  it('detecta contradição entre etapas sobre o mesmo alvo', async () => {
    const core = new MathWorkspaceCore();
    await core.setExercise(BASE_EXERCISE);

    await core.addAssertion('f(1) = 15');
    const contradiction = await core.addAssertion('f(1) = 16');
    expect(contradiction.assertion.status).toBe('incorrect');
  });

  it('suporta notação de Leibniz (\\frac{d}{dx})', async () => {
    const core = new MathWorkspaceCore();
    await core.setExercise(BASE_EXERCISE);

    const res = await core.addAssertion('\\frac{d}{dx}(x^2 + 12x + 2) = 2x + 12');
    expect(res.assertion.status).toBe('correct');
  });

  it('suporta notação de Leibniz com barra (dL/dw) e função multivariável L(w)', async () => {
    const core = new MathWorkspaceCore({ variant: 'scratchpad' });
    const def = await core.addAssertion('L(w) = \\frac{1}{2}(w \\cdot x - y)^2');
    expect(def.assertion.status).toBe('correct');

    const slashRes = await core.addAssertion('dL/dw = x^2w - xy');
    expect(slashRes.assertion.status).toBe('correct');

    const fracRes = await core.addAssertion('\\frac{dL}{dw} = x^2w - xy');
    expect(fracRes.assertion.status).toBe('correct');
  });

  it('modo scratchpad permite declarar funções livres e simplificar expressões', async () => {
    const core = new MathWorkspaceCore({ variant: 'scratchpad' });
    const def = await core.addAssertion('g(x) = x^3');
    expect(def.assertion.status).toBe('correct');

    const deriv = await core.addAssertion("g'(x) = 3x^2");
    expect(deriv.assertion.status).toBe('correct');

    const expr = await core.addAssertion('2 + 3 \\cdot 4');
    expect(expr.assertion.status).toBe('unverified');
    expect(expr.assertion.feedback?.detail).toContain('14');
  });
});

describe('Normalização pt-BR conservadora e avaliador AST seguro', () => {
  it('converte vírgula decimal apenas fora de chamadas multivariáveis', () => {
    expect(normalizeLatex('1,5 + 2,25', { decimalSeparator: ',' })).toBe('1.5 + 2.25');
    expect(normalizeLatex('f(1, 2)', { decimalSeparator: ',' })).toBe('f(1, 2)');
  });

  it('avalia MathJSON sem eval e respeita orçamento de nós', async () => {
    const adapter = new CortexEngineAdapter();
    const parsed = await adapter.parse('2^3 + 4');
    expect(evaluateMathJson(parsed.canonicalJson)).toBe(12);
    expect(evaluateMathJson(parsed.canonicalJson, { maxNodes: 1 })).toBeNull();
  });

  it('aceita trechos em modo texto (\\text{...} / \\textasciicircum) como invalid_syntax no histórico e permite conversão', async () => {
    expect(detectNonMathTextSegments('f(x) = x\\text{^2 + 3x}')).toEqual(['^2 + 3x']);
    expect(detectNonMathTextSegments('f(x) = x\\textasciicircum 2 + 3x')).toEqual(['^ (acento literal)']);
    expect(convertNonMathTextToFormula('f(x) = x\\text{^2 + 3x}')).toBe('f(x) = x^2 + 3x');
    expect(convertNonMathTextToFormula('f(x) = x\\textasciicircum 2 + 3x')).toBe('f(x) = x^2 + 3x');

    const core = new MathWorkspaceCore({ variant: 'scratchpad' });
    const bad = await core.addAssertion('f(x) = x\\text{^2 + 3x}');
    expect(bad.added).toBe(true);
    expect(bad.assertion.status).toBe('invalid_syntax');
    expect(bad.assertion.feedback?.message).toContain('texto comum');
    expect(core.getAssertions()).toHaveLength(1);

    const fixed = await core.addAssertion(convertNonMathTextToFormula('f(x) = x\\text{^2 + 3x}'));
    expect(fixed.added).toBe(true);
    expect(fixed.assertion.status).toBe('correct');
    const deriv = await core.addAssertion("f'(x) = 2x + 3");
    expect(deriv.assertion.status).toBe('correct');
  });

  it('suporta inserção de fórmula e nota no meio da lista com renumeração e revalidação em cascata', async () => {
    const core = new MathWorkspaceCore({ variant: 'scratchpad' });
    await core.addAssertion('x = 2');
    await core.addAssertion('y = x + 3');
    // Antes de definir z = 5, y = 5 é válido; se inserirmos x = 10 no meio, y = x + 3 continua válido e z = y = 13 muda
    await core.addAssertion('y = 5');

    // Inserir nota antes de y = x + 3 (índice 1)
    const noteRes = await core.addNote('Cálculo intermediário', undefined, 1);
    expect(noteRes.added).toBe(true);
    expect(core.getAssertions().map((a) => a.sequence)).toEqual([1, 2, 3, 4]);
    expect(core.getAssertions()[1].kind).toBe('note');

    // Inserir nova definição w = 2x no índice 2
    const insRes = await core.addAssertion('w = 2x', 2);
    expect(insRes.added).toBe(true);
    expect(insRes.assertion.status).toBe('correct');
    expect(core.getAssertions().map((a) => a.sequence)).toEqual([1, 2, 3, 4, 5]);
    expect(core.getAssertions()[2].latex).toBe('w = 2x');
    expect(core.getAssertions()[4].status).toBe('correct');
  });

  it('aceita updateAssertion com sintaxe inválida, revalida dependentes e preserva status em restoreResult()', async () => {
    const core = new MathWorkspaceCore({ variant: 'scratchpad' });
    const a1 = await core.addAssertion('x = 2');
    await core.addAssertion('y = x + 3');
    await core.addAssertion('y = 5');

    const updated = await core.updateAssertion(a1.assertion.id, 'x = 2 +');
    expect(updated.added).toBe(true);
    expect(updated.assertion.status).toBe('invalid_syntax');
    expect(core.getAssertions()[0].status).toBe('invalid_syntax');
    expect(core.getAssertions()[2].status).toBe('incorrect');

    const snapshot = core.getResult();
    const core2 = new MathWorkspaceCore({ variant: 'scratchpad' });
    await core2.restoreResult(snapshot);
    expect(core2.getAssertions()[0].status).toBe('invalid_syntax');
    expect(core2.getAssertions()[0].latex).toBe('x = 2 +');
  });
});

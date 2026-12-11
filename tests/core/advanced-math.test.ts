import { describe, expect, it } from 'vitest';
import {
  MathWorkspaceCore,
  denormalizeSymbolToLatex,
  exportResultToMarkdown,
  normalizeDecoratedSymbols,
} from '@mrw/core';

describe('Notações de IA, Estatística e Variáveis Auxiliares Encadeadas', () => {
  it('suporta \\hat{y}, ŷ, \\bar{x}, \\tilde{y}, \\vec{v}, y^* e índices z^{(1)} sem incompatible-type', async () => {
    const core = new MathWorkspaceCore({ variant: 'scratchpad' });

    const r1 = await core.addAssertion('L(w) = \\frac{1}{2}(w \\cdot x - y)^2');
    expect(r1.assertion.status).toBe('correct');

    const r2 = await core.addAssertion('\\hat{y} = w \\cdot x');
    expect(r2.assertion.status).toBe('correct');

    // Caso exato do print do usuário usando \hat{y} após definir \hat{y} = w*x
    const r3 = await core.addAssertion('\\frac{dL}{dw} = (\\hat{y} - y) \\cdot x');
    expect(r3.assertion.status).toBe('correct');

    // Unicode ŷ também funciona
    const r4 = await core.addAssertion('dL/dw = (ŷ - y) \\cdot x');
    expect(r4.assertion.status).toBe('correct');

    // Outros decoradores e índices de camada
    const r5 = await core.addAssertion('\\bar{x} = 2');
    expect(r5.assertion.status).toBe('correct');
    const r6 = await core.addAssertion('(\\bar{x} + 3) \\cdot 2 = 10');
    expect(r6.assertion.status).toBe('correct');

    const r7 = await core.addAssertion('z^{(1)} = w \\cdot x + b');
    expect(r7.assertion.status).toBe('correct');

    const norm = normalizeDecoratedSymbols('\\hat{y}');
    expect(norm).toBe('\\mathrm{mrwhaty}');
    expect(denormalizeSymbolToLatex('mrwhaty')).toBe('\\hat{y}');
  });

  it('valida substituição encadeada de variáveis auxiliares e diferencia intermediário de meta final', async () => {
    const core = new MathWorkspaceCore();
    await core.setExercise({
      id: 'ex-aux-chain',
      statement: 'Derive $f(x) = (3x + 2)^2$.',
      definitions: [{ id: 'd1', name: 'f', expression: 'f(x) = (3x + 2)^2' }],
      expectedResults: [
        { id: 'g1', latex: "f'(x) = 6(3x + 2)", requireSimplified: true },
      ],
    });

    const uDef = await core.addAssertion('u = 3x + 2');
    expect(uDef.assertion.status).toBe('correct');

    // Usa u: matematicamente válido, mas intermediário pois meta exige termos originais
    const inter = await core.addAssertion("f'(x) = 2u \\cdot 3");
    expect(inter.assertion.status).toBe('correct');
    expect(inter.assertion.stepKind).toBe('intermediate');
    expect(core.getResult().completed).toBe(false);

    const finalStep = await core.addAssertion("f'(x) = 6(3x + 2)");
    expect(finalStep.assertion.status).toBe('correct');
    expect(finalStep.assertion.stepKind).toBe('goal_match');
    expect(core.getResult().completed).toBe(true);
  });
});

describe('Cálculo Multivariável, Ordem Superior e Gradiente', () => {
  it('avalia f(x, y), calcula derivadas parciais, mistas e vetor gradiente', async () => {
    const core = new MathWorkspaceCore();
    await core.setExercise({
      id: 'ex-multi',
      statement: 'Dada $f(x, y) = x^2 y + 3y^2$, calcule $f(1, 2)$, $\\frac{\\partial f}{\\partial x}$, $\\frac{\\partial^2 f}{\\partial x \\partial y}$ e $\\nabla f(1, 2)$.',
      definitions: [{ id: 'df', name: 'f', expression: 'f(x, y) = x^2 y + 3y^2' }],
      expectedResults: [
        { id: 'g1', latex: 'f(1, 2) = 14', requireSimplified: true },
        { id: 'g2', latex: '\\frac{\\partial f}{\\partial x} = 2xy', requireSimplified: true },
        { id: 'g3', latex: '\\frac{\\partial^2 f}{\\partial x \\partial y} = 2x', requireSimplified: true },
        { id: 'g4', latex: '\\nabla f(1, 2) = \\begin{bmatrix} 4 \\\\ 13 \\end{bmatrix}', requireSimplified: true },
      ],
    });

    const s1 = await core.addAssertion('f(1, 2) = 14');
    expect(s1.assertion.status).toBe('correct');
    expect(s1.assertion.stepKind).toBe('goal_match');

    const s2 = await core.addAssertion('\\frac{\\partial f}{\\partial x} = 2xy');
    expect(s2.assertion.status).toBe('correct');
    expect(s2.assertion.stepKind).toBe('goal_match');

    const s3 = await core.addAssertion('\\frac{\\partial^2 f}{\\partial x \\partial y} = 2x');
    expect(s3.assertion.status).toBe('correct');
    expect(s3.assertion.stepKind).toBe('goal_match');

    const s4 = await core.addAssertion('\\nabla f(1, 2) = \\begin{bmatrix} 4 \\\\ 13 \\end{bmatrix}');
    expect(s4.assertion.status).toBe('correct');
    expect(s4.assertion.stepKind).toBe('goal_match');
    expect(core.getResult().completed).toBe(true);
  });
});

describe('Integrais e Limites', () => {
  it('valida integrais indefinidas (+ C via derivação) e definidas', async () => {
    const core = new MathWorkspaceCore({ variant: 'scratchpad' });

    const indef1 = await core.addAssertion('\\int (2x + 3) dx = x^2 + 3x + C');
    expect(indef1.assertion.status).toBe('correct');

    const indef2 = await core.addAssertion('\\int x e^x dx = (x - 1)e^x + C');
    expect(indef2.assertion.status).toBe('correct');

    const indefWrong = await core.addAssertion('\\int (2x + 3) dx = x^2 + C');
    expect(indefWrong.assertion.status).toBe('incorrect');

    const def1 = await core.addAssertion('\\int_0^2 (2x + 3) dx = 10');
    expect(def1.assertion.status).toBe('correct');

    const def2 = await core.addAssertion('\\int_{0}^{\\pi} \\sin(x) dx = 2');
    expect(def2.assertion.status).toBe('correct');
  });

  it('valida limites finitos (L\'Hôpital), no infinito e rejeita limite bilateral inexistente', async () => {
    const core = new MathWorkspaceCore({ variant: 'scratchpad' });

    const l1 = await core.addAssertion('\\lim_{x \\to 0} \\frac{\\sin(x)}{x} = 1');
    expect(l1.assertion.status).toBe('correct');

    const l2 = await core.addAssertion('\\lim_{x \\to 2} \\frac{x^2 - 4}{x - 2} = 4');
    expect(l2.assertion.status).toBe('correct');

    const l3 = await core.addAssertion('\\lim_{x \\to \\infty} \\frac{2x + 1}{x} = 2');
    expect(l3.assertion.status).toBe('correct');

    const lDiverge = await core.addAssertion('\\lim_{x \\to 0} \\frac{1}{x} = 0');
    expect(lDiverge.assertion.status).toBe('incorrect');
    expect(lDiverge.assertion.feedback?.message).toContain('divergem');
  });
});

describe('Vetores e Matrizes', () => {
  it('valida soma, produto matricial (intermediário vs simplificado), transposta e determinante', async () => {
    const core = new MathWorkspaceCore();
    await core.setExercise({
      id: 'ex-mat',
      statement: 'Calcule o produto $A \\cdot v$ e $\\det(A)$.',
      definitions: [
        { id: 'dA', name: 'A', expression: 'A = \\begin{bmatrix} 1 & 2 \\\\ 3 & 4 \\end{bmatrix}' },
        { id: 'dv', name: 'v', expression: 'v = \\begin{bmatrix} 5 \\\\ 6 \\end{bmatrix}' },
      ],
      expectedResults: [
        { id: 'g1', latex: 'A \\cdot v = \\begin{bmatrix} 17 \\\\ 39 \\end{bmatrix}', requireSimplified: true },
        { id: 'g2', latex: '\\det(A) = -2', requireSimplified: true },
      ],
    });

    const inter = await core.addAssertion('A \\cdot v = \\begin{bmatrix} 1\\cdot 5 + 2\\cdot 6 \\\\ 3\\cdot 5 + 4\\cdot 6 \\end{bmatrix}');
    expect(inter.assertion.status).toBe('correct');
    expect(inter.assertion.stepKind).toBe('intermediate');

    const prod = await core.addAssertion('A \\cdot v = \\begin{bmatrix} 17 \\\\ 39 \\end{bmatrix}');
    expect(prod.assertion.status).toBe('correct');
    expect(prod.assertion.stepKind).toBe('goal_match');

    const det = await core.addAssertion('\\det(A) = -2');
    expect(det.assertion.status).toBe('correct');
    expect(det.assertion.stepKind).toBe('goal_match');

    const transp = await core.addAssertion('A^T = \\begin{bmatrix} 1 & 3 \\\\ 2 & 4 \\end{bmatrix}');
    expect(transp.assertion.status).toBe('correct');

    // Dimensão incompatível
    const badDim = await core.addAssertion('A + v = \\begin{bmatrix} 1 \\\\ 2 \\end{bmatrix}');
    expect(badDim.assertion.status).toBe('incorrect');
    expect(badDim.assertion.feedback?.message).toContain('incompatíveis');
  });
});

describe('Funções de Ativação e Proteção de Modo Texto', () => {
  it('suporta \\text{ReLU}, \\text{sigmoid} e \\max, mantendo \\text{^2 + 3x} bloqueado', async () => {
    const core = new MathWorkspaceCore({ variant: 'scratchpad' });

    const r1 = await core.addAssertion('\\text{ReLU}(-3) = 0');
    expect(r1.assertion.status).toBe('correct');

    const r2 = await core.addAssertion('\\text{ReLU}(5) = 5');
    expect(r2.assertion.status).toBe('correct');

    const s1 = await core.addAssertion('\\text{sigmoid}(0) = 0.5');
    expect(s1.assertion.status).toBe('correct');

    const bad = await core.addAssertion('f(x) = x\\text{^2 + 3x}');
    expect(bad.added).toBe(false);
    expect(bad.assertion.status).toBe('invalid_syntax');
  });
});

describe('Variáveis Gregas/Subscritas, Vírgula pt-BR e Feedback Limpo (v0.2.1)', () => {
  it('declara η = 0,10 e w_0 = 1 sem erro e valida passos seguintes de Descida do Gradiente', async () => {
    const core = new MathWorkspaceCore({ variant: 'scratchpad' });

    const rEta = await core.addAssertion('η = 0,10');
    expect(rEta.assertion.status).toBe('correct');
    expect(rEta.assertion.intent).toBe('auxiliary_definition');

    const rW0 = await core.addAssertion('w_0 = 1');
    expect(rW0.assertion.status).toBe('correct');
    expect(rW0.assertion.intent).toBe('auxiliary_definition');

    const rW1Def = await core.addAssertion('w_1 = w_0 - η \\cdot 4');
    expect(rW1Def.assertion.status).toBe('correct');
    expect(rW1Def.assertion.intent).toBe('auxiliary_definition');

    // Próxima linha sobre w_1 valida contra a definição anterior (1 - 0.1*4 = 0.6)
    const rW1Eval = await core.addAssertion('w_1 = 0,6');
    expect(rW1Eval.assertion.status).toBe('correct');

    const rW1Wrong = await core.addAssertion('w_1 = 0,7');
    expect(rW1Wrong.assertion.status).toBe('incorrect');
  });

  it('não vaza mrwhaty no feedback de ŷ = w * x e suporta pt-BR em 1D vs multivariável', async () => {
    const core = new MathWorkspaceCore({ variant: 'scratchpad' });

    const yHat = await core.addAssertion('ŷ = w \\cdot x');
    expect(yHat.assertion.status).toBe('correct');
    expect(yHat.assertion.feedback?.message).toContain('$ŷ$');
    expect(yHat.assertion.feedback?.message).not.toContain('mrwhaty');

    await core.addAssertion('d(s) = s(1 - s)');
    const dPt = await core.addAssertion('d(0,5) = 0,25');
    expect(dPt.assertion.status).toBe('correct');

    await core.addAssertion('f(x, y) = x^2 y + 3y^2');
    const fMulti = await core.addAssertion('f(1,2) = 14');
    expect(fMulti.assertion.status).toBe('correct');
  });

  it('valida derivada simbólica de L(w) mesmo após x=3 e y=9 declarados no rascunho (v0.2.5)', async () => {
    const core = new MathWorkspaceCore({ variant: 'scratchpad' });
    await core.addAssertion('ŷ = w \\cdot x');
    await core.addAssertion('x = 3');
    await core.addAssertion('y = 9');
    await core.addAssertion('L(w) = \\frac{1}{2}(xw - y)^2');
    await core.addAssertion('w_0 = 1,0');
    await core.addAssertion('η = 0,10');
    const upd = await core.addAssertion('L(w) = \\frac{1}{2}x^2w^2 - xyw + \\frac{1}{2}y^2');
    expect(upd.assertion.status).toBe('correct');

    const deriv = await core.addAssertion('\\frac{dL}{dw} = x^2w - xy');
    expect(deriv.assertion.status).toBe('correct');

    // Passo 13 e 14: usar L'(w_0) no lado direito de w_1 = w_0 - η * (L'(w_0)) e validar w_1 = 2,8
    const w1Def = await core.addAssertion("w_1 = w_0 - η \\cdot (L'(w_0))");
    expect(w1Def.assertion.status).toBe('correct');
    expect(w1Def.assertion.intent).toBe('auxiliary_definition');

    const w1Val = await core.addAssertion('w_1 = 2,8');
    expect(w1Val.assertion.status).toBe('correct');

    const w1Wrong = await core.addAssertion('w_1 = 2,5');
    expect(w1Wrong.assertion.status).toBe('incorrect');
  });

  it('suporta múltiplas atribuições por vírgula (x=3, y=9) e igualdades encadeadas (y=3x=3\\cdot3=9)', async () => {
    const core = new MathWorkspaceCore({ variant: 'scratchpad' });

    const multi = await core.addAssertion('x=3, y=9');
    expect(multi.assertion.status).toBe('correct');

    const chainOk = await core.addAssertion('y=3x=3\\cdot 3=9');
    expect(chainOk.assertion.status).toBe('correct');

    const chainNewVar = await core.addAssertion('z=2x=2\\cdot 3=6');
    expect(chainNewVar.assertion.status).toBe('correct');

    const checkZ = await core.addAssertion('z=6');
    expect(checkZ.assertion.status).toBe('correct');

    const chainWrong = await core.addAssertion('y=3x=3\\cdot 4=9');
    expect(chainWrong.assertion.status).toBe('incorrect');
  });

  it('resolve equação condicional passo a passo (0 = 10w - 20 -> 20 = 10w -> w = 20/10 -> w = 2)', async () => {
    const core = new MathWorkspaceCore({ variant: 'scratchpad' });
    expect((await core.addAssertion('L(w) = 5w^2 - 20w + 23')).assertion.status).toBe('correct');
    expect((await core.addAssertion('\\frac{dL}{dw} = 10w - 20')).assertion.status).toBe('correct');
    expect((await core.addAssertion('0 = 10w - 20')).assertion.status).toBe('correct');
    expect((await core.addAssertion('20 = 10w')).assertion.status).toBe('correct');

    // Passo errado na equação condicional deve ser rejeitado
    expect((await core.addAssertion('20 = 5w')).assertion.status).toBe('incorrect');

    // Conclusão errada também deve ser rejeitada
    expect((await core.addAssertion('w = 5')).assertion.status).toBe('incorrect');

    // Conclusão correta e avaliação seguinte
    expect((await core.addAssertion('w = \\frac{20}{10}')).assertion.status).toBe('correct');
    expect((await core.addAssertion('w = 2')).assertion.status).toBe('correct');
    expect((await core.addAssertion('L(2) = 5 \\cdot 4 - 20 \\cdot 2 + 23')).assertion.status).toBe('correct');
    expect((await core.addAssertion('L(2) = 3')).assertion.status).toBe('correct');
  });

  it('deriva variável auxiliar encadeada sem parênteses (L = 1/2(ŷ-y)^2 -> dL/dw)', async () => {
    const core = new MathWorkspaceCore({ variant: 'scratchpad' });
    expect((await core.addAssertion('ŷ = w \\cdot x')).assertion.status).toBe('correct');
    expect((await core.addAssertion('x = -2')).assertion.status).toBe('correct');
    expect((await core.addAssertion('y = 4')).assertion.status).toBe('correct');
    expect((await core.addAssertion('L = \\frac{1}{2}(ŷ - y)^2')).assertion.status).toBe('correct');
    expect((await core.addAssertion('\\frac{dL}{dw} = (ŷ - y) \\cdot x')).assertion.status).toBe('correct');
    expect((await core.addAssertion('w = 1')).assertion.status).toBe('correct');
    expect((await core.addAssertion('ŷ = -2')).assertion.status).toBe('correct');
    expect((await core.addAssertion('\\frac{dL}{dw} = (-2 - 4) \\cdot -2')).assertion.status).toBe('correct');
    expect((await core.addAssertion('\\frac{dL}{dw} = (-6) \\cdot -2')).assertion.status).toBe('correct');
    expect((await core.addAssertion('\\frac{dL}{dw} = 12')).assertion.status).toBe('correct');
  });

  it('suporta notas/títulos de seção e expoentes Unicode (x² -> x^{2})', async () => {
    const core = new MathWorkspaceCore({ variant: 'scratchpad' });
    const note = await core.addNote('Encontrar derivada de f(x)');
    expect(note.added).toBe(true);
    expect(note.assertion.kind).toBe('note');

    expect((await core.addAssertion('f(x) = x² + 3x')).assertion.status).toBe('correct');
    expect((await core.addAssertion("f'(x) = 2x + 3")).assertion.status).toBe('correct');

    const md = exportResultToMarkdown(core.getExercise(), core.getResult());
    expect(md).toContain('### Encontrar derivada de f(x)');
  });

  it('suporta blocos e subblocos aninhados (ScopeNode), shadowing, conflito no mesmo escopo e moveAssertion', async () => {
    const core = new MathWorkspaceCore({ variant: 'scratchpad' });

    await core.addNote('# Bloco Raiz');
    expect((await core.addAssertion('y = 3w')).assertion.status).toBe('correct');
    expect((await core.addAssertion('e = y - 10')).assertion.status).toBe('correct');
    expect((await core.addAssertion('L = \\frac{1}{2} e^2')).assertion.status).toBe('correct');
    expect((await core.addAssertion('\\frac{dy}{dw} = 3')).assertion.status).toBe('correct');

    await core.addNote('## Subbloco 1');
    const w2 = await core.addAssertion('w = 2');
    expect(w2.assertion.status).toBe('correct');
    // Conflito no mesmo escopo: w=2 e w=5 no mesmo bloco
    expect((await core.addAssertion('w = 5')).assertion.status).toBe('incorrect');
    expect((await core.addAssertion('y = 6')).assertion.status).toBe('correct');
    expect((await core.addAssertion('y = 7')).assertion.status).toBe('incorrect');
    expect((await core.addAssertion('\\frac{dy}{dw} = 3')).assertion.status).toBe('correct');

    await core.addNote('### Subbloco 1.1');
    expect((await core.addAssertion('e = -4')).assertion.status).toBe('correct');
    expect((await core.addAssertion('L = 8')).assertion.status).toBe('correct');
    // Shadowing em subbloco filho: w=5 é válido no Subbloco 1.1 sem afetar o pai
    expect((await core.addAssertion('w = 5')).assertion.status).toBe('correct');

    await core.addNote('## Subbloco 2');
    expect((await core.addAssertion('w = 1')).assertion.status).toBe('correct');
    expect((await core.addAssertion('y = 3')).assertion.status).toBe('correct');
    expect((await core.addAssertion('e = -7')).assertion.status).toBe('correct');

    // Reordenação com reavaliação
    const assertions = core.getAssertions();
    const lastId = assertions[assertions.length - 1].id;
    expect(await core.moveAssertion(lastId, 'up')).toBe(true);
    const afterMove = core.getAssertions();
    expect(afterMove[afterMove.length - 2].id).toBe(lastId);
    expect(afterMove[afterMove.length - 2].status).toBe('correct');
  });

  it("suporta derivada composta inline z'(g(x)) na Regra da Cadeia e rejeita vírgula malformada sem '='", async () => {
    const core = new MathWorkspaceCore();
    await core.setExercise({
      id: 'ex-chain-inline',
      title: 'Regra da Cadeia',
      statement: 'Derive f(x) = (3x+2)^2',
      definitions: [{ id: 'd1', name: 'f', expression: 'f(x) = (3x+2)^2' }],
      validation: { mode: 'guided' },
      expectedResults: [{ id: 'g1', description: "Calcular f'(x)", latex: "f'(x)=6(3x+2)" }],
    });

    expect((await core.addAssertion("g(x)=3x+2, g'(x)=3")).assertion.status).toBe('correct');
    expect((await core.addAssertion("z(u)=u^2, z'(u)=2u")).assertion.status).toBe('correct');
    expect((await core.addAssertion("f'(x) = g'(x) \\cdot z'(g(x))")).assertion.status).toBe('correct');

    expect((await core.addAssertion("z(x)=x^2, z'2x")).assertion.status).toBe('invalid_syntax');
  });

  it('trata "e" como variável ao derivar em relação a e (e não como número de Euler)', async () => {
    const core = new MathWorkspaceCore({ variant: 'scratchpad' });
    expect((await core.addAssertion('h=xw_1,y_0=h\\cdot w_2,e=y_0-y')).assertion.status).toBe('correct');
    expect((await core.addAssertion('L=\\frac12e^2')).assertion.status).toBe('correct');
    expect((await core.addAssertion('y=10,w_1=2,w_2=1.5')).assertion.status).toBe('correct');

    expect((await core.addAssertion('\\frac{dL}{de}=e')).assertion.status).toBe('correct');
    expect((await core.addAssertion('\\frac{\\partial L}{\\partial e}=e')).assertion.status).toBe('correct');
    expect((await core.addAssertion('\\frac{dL}{de}=2e')).assertion.status).toBe('incorrect');

    // Quando e NÃO está definido como variável, e^x continua usando o número de Euler
    expect((await core.addAssertion('f(x)=e^x')).assertion.status).toBe('correct');
    // (Neste rascunho 'e' já foi definido no escopo; em um rascunho limpo e^x usa Euler)
    const fresh = new MathWorkspaceCore({ variant: 'scratchpad' });
    expect((await fresh.addAssertion('f(x)=e^x')).assertion.status).toBe('correct');
    expect((await fresh.addAssertion('\\frac{df}{dx}=e^x')).assertion.status).toBe('correct');
  });
});

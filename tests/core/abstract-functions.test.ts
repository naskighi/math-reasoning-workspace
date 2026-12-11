import { describe, it, expect } from 'vitest';
import { MathWorkspaceCore } from '../../packages/core/MathWorkspaceCore';
import {
  collectDefinedHeads,
  collectPrimedNames,
  rewriteAbstractFunctions,
} from '../../packages/core/adapters/abstractFunctions';
import { looksStructurallyValid } from '../../packages/core/adapters/syntaxHeuristics';

const ctx = (extra?: { fn?: string[]; latexes?: string[] }) => {
  const latexes = extra?.latexes ?? [];
  return {
    isDefinedFunction: (n: string) => (extra?.fn ?? []).includes(n),
    primedNames: collectPrimedNames(latexes),
    definedHeads: collectDefinedHeads(latexes),
  };
};

describe('funcoes abstratas: reescrita', () => {
  it('troca \\varphi(z) e \\varphi\'(z) por funcao concreta e derivada', () => {
    const a = rewriteAbstractFunctions('a=\\varphi(z)', ctx());
    const d = rewriteAbstractFunctions('\\varphi^{\\prime}(z)\\cdot x', ctx());
    const d2 = rewriteAbstractFunctions("\\varphi'(z)\\cdot x", ctx());
    expect(a).not.toContain('varphi');
    expect(d).not.toContain('prime');
    expect(d).toBe(d2);
    expect(d).toContain('\\cdot x');
  });

  it('nao toca em funcoes definidas pelo usuario nem em multiplicacao com letras comuns', () => {
    const latexes = ['f(x)=3x^2', "f'(x)=6x"];
    const c = ctx({ latexes });
    expect(rewriteAbstractFunctions('f(x)=3x^2', c)).toBe('f(x)=3x^2');
    expect(rewriteAbstractFunctions("f'(x)=6x", c)).toBe("f'(x)=6x");
    expect(rewriteAbstractFunctions('x(y+1)=2', ctx())).toBe('x(y+1)=2');
    expect(rewriteAbstractFunctions('\\frac{dh}{dw}=2', ctx())).toBe('\\frac{dh}{dw}=2');
  });

  it('latin so e abstrata quando aparece com derivada e nao esta definida', () => {
    const latexes = ["g'(z)=1"];
    expect(rewriteAbstractFunctions('a=g(z)', ctx({ latexes }))).not.toBe('a=g(z)');
    expect(rewriteAbstractFunctions('a=g(z)', ctx())).toBe('a=g(z)');
  });
});

describe('heuristica de sintaxe', () => {
  it('separa erro de digitacao de notacao nao suportada', () => {
    expect(looksStructurallyValid('(((')).toBe(false);
    expect(looksStructurallyValid('x = 2 +')).toBe(false);
    expect(looksStructurallyValid('\\frac{a}{')).toBe(false);
    expect(looksStructurallyValid('\\frac{da}{dw}=\\operatorname{foo}(z)\\cdot x')).toBe(true);
  });
});

describe('regra da cadeia com funcao abstrata', () => {
  it('valida da/dw = \\varphi\'(z) x a partir de a=\\varphi(z) e z=w x+b', async () => {
    const core = new MathWorkspaceCore({ variant: 'scratchpad' });
    await core.addAssertion('z=w\\cdot x+b');
    await core.addAssertion('a=\\varphi(z)');
    const w = await core.addAssertion("\\frac{da}{dw}=\\varphi^{\\prime}(z)\\cdot x");
    const b = await core.addAssertion("\\frac{da}{db}=\\varphi^{\\prime}(z)\\cdot1");
    expect(w.assertion.status).toBe('correct');
    expect(b.assertion.status).toBe('correct');
    // o texto original do usuario e preservado
    expect(core.getAssertions()[2].latex).toBe("\\frac{da}{dw}=\\varphi^{\\prime}(z)\\cdot x");
  });

  it('marca como incorreta uma regra da cadeia errada', async () => {
    const core = new MathWorkspaceCore({ variant: 'scratchpad' });
    await core.addAssertion('z=w\\cdot x+b');
    await core.addAssertion('a=\\varphi(z)');
    const bad = await core.addAssertion("\\frac{da}{dw}=\\varphi^{\\prime}(z)\\cdot b");
    expect(bad.assertion.status).toBe('incorrect');
  });

  it('sequencia do usuario (Pre-requisito 4): sem erros de sintaxe; o passo com dz/da fica incorreto', async () => {
    const core = new MathWorkspaceCore({ variant: 'scratchpad' });
    const steps = [
      'z=w\\cdot x+b',
      'a=\\varphi(z)',
      '\\frac{da}{\\differentialD w}=\\frac{da}{dz}\\cdot\\frac{dz}{da}',
      '\\frac{da}{dw}=\\varphi^{\\prime}(z)\\cdot x',
      '\\frac{da}{db}=\\varphi^{\\prime}(z)\\cdot1',
      '\\frac{da}{\\differentialD w}=\\frac{da}{dz}\\cdot\\frac{dz}{dw}',
    ];
    const status: string[] = [];
    for (const s of steps) status.push((await core.addAssertion(s)).assertion.status);
    expect(status).toEqual(['correct', 'correct', 'incorrect', 'correct', 'correct', 'correct']);
  }, 60000);

  it('notacao que o motor nao entende (mas bem escrita) vira "nao verificada", nao erro de sintaxe', async () => {
    const core = new MathWorkspaceCore({ variant: 'scratchpad' });
    const r = await core.addAssertion('\\frac{da}{dw}=\\operatorname{foo}(z)\\cdot x');
    expect(r.assertion.status).toBe('unverified');
    expect(r.assertion.feedback?.severity).toBe('warning');
    expect(r.assertion.feedback?.message).toContain('Não foi possível verificar');

    const broken = await core.addAssertion('x = (2 +');
    expect(broken.assertion.status).toBe('invalid_syntax');
  });

  it('aceita o d de diferencial do MathLive (\\differentialD)', async () => {
    const core = new MathWorkspaceCore({ variant: 'scratchpad' });
    await core.addAssertion('z=w\\cdot x+b');
    const ok = await core.addAssertion('\\frac{dz}{\\differentialD w}=x');
    expect(ok.assertion.status).toBe('correct');
    const bad = await core.addAssertion('\\frac{dz}{\\differentialD w}=b');
    expect(bad.assertion.status).toBe('incorrect');
  });
});

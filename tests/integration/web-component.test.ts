// @vitest-environment happy-dom
import { describe, expect, it } from 'vitest';
import '../../packages/index.js';
import type { MathReasoningWorkspaceElement } from '../../packages/web-component/index.js';

describe('<math-reasoning-workspace> Web Component integration', () => {
  it('registra o custom element e inicializa via JSON declarativo', async () => {
    expect(customElements.get('math-reasoning-workspace')).toBeDefined();

    const el = document.createElement('math-reasoning-workspace') as MathReasoningWorkspaceElement;
    const script = document.createElement('script');
    script.type = 'application/json';
    script.textContent = JSON.stringify({
      id: 'ex-dom-1',
      title: 'Teste DOM',
      statement: 'Calcule $f(1)$ para $f(x) = x^2 + 12x + 2$.',
      definitions: [{ id: 'd1', name: 'f', expression: 'f(x) = x^2 + 12x + 2' }],
      expectedResults: [{ id: 'g1', latex: 'f(1) = 15', requireSimplified: true }],
    });
    el.appendChild(script);
    document.body.appendChild(el);

    // Wait microtasks for async setExercise
    await new Promise((r) => setTimeout(r, 30));

    expect(el.shadowRoot).not.toBeNull();
    expect(el.shadowRoot?.textContent).toContain('Teste DOM');

    let completedFired = false;
    document.addEventListener('exercise-completed', () => {
      completedFired = true;
    });

    const a1 = await el.addAssertion('f(1) = 15');
    expect(a1.status).toBe('correct');
    expect(a1.stepKind).toBe('goal_match');
    expect(completedFired).toBe(true);

    el.remove();
  });

  it('suporta variante scratchpad sem enunciado obrigatório', async () => {
    const el = document.createElement('math-reasoning-workspace') as MathReasoningWorkspaceElement;
    el.setAttribute('variant', 'scratchpad');
    document.body.appendChild(el);

    const a1 = await el.addAssertion('f(x) = 3x^2');
    expect(a1.status).toBe('correct');

    const a2 = await el.addAssertion("f'(x) = 6x");
    expect(a2.status).toBe('correct');
    expect(el.getResult().completed).toBe(false);

    const md = el.exportMarkdown();
    expect(md).toContain('## Rascunho Matemático');
    expect(md).toContain('1. $$f(x) = 3x^2$$');
    expect(md).toContain("2. $$f'(x) = 6x$$");

    const chips = el.shadowRoot?.querySelectorAll('.mrw-symbol-chip');
    expect(chips?.length).toBeGreaterThan(0);

    el.remove();
  });
});

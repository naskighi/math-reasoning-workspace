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
    expect(md).toContain('## Sem título');
    expect(md).toContain('1. $$f(x) = 3x^2$$');
    expect(md).toContain("2. $$f'(x) = 6x$$");

    el.focusEditor();
    const chips = el.shadowRoot?.querySelectorAll('.mrw-symbol-chip');
    expect(chips?.length).toBeGreaterThan(0);

    el.remove();
  });

  it('permite nomear o rascunho livre e preserva o título no resultado', async () => {
    const el = document.createElement('math-reasoning-workspace') as MathReasoningWorkspaceElement;
    el.setAttribute('variant', 'scratchpad');
    document.body.appendChild(el);
    await el.addAssertion('f(x) = 3x^2');

    const input = el.shadowRoot?.querySelector('.mrw-title-input') as HTMLInputElement;
    expect(input).toBeTruthy();
    expect(input.placeholder).toBe('Sem título');

    const events: string[] = [];
    el.addEventListener('title-changed', (ev) => events.push((ev as CustomEvent).detail.title));
    input.value = '  Regra da cadeia  ';
    input.dispatchEvent(new Event('change'));

    expect(events).toEqual(['Regra da cadeia']);
    expect(el.getTitle()).toBe('Regra da cadeia');
    const snapshot = el.getResult();
    expect(snapshot.title).toBe('Regra da cadeia');
    expect(el.exportMarkdown()).toContain('## Regra da cadeia');

    el.reset();
    await el.restoreResult(snapshot);
    expect(el.getTitle()).toBe('Regra da cadeia');

    el.remove();
  });

  it('desfaz e refaz adicao, remocao, titulo e limpeza', async () => {
    const el = document.createElement('math-reasoning-workspace') as MathReasoningWorkspaceElement;
    el.setAttribute('variant', 'scratchpad');
    document.body.appendChild(el);

    const events: boolean[] = [];
    el.addEventListener('history-changed', (ev) => events.push((ev as CustomEvent).detail.canUndo));
    expect(el.canUndo).toBe(false);

    const a1 = await el.addAssertion('f(x) = 3x^2');
    await el.addAssertion("f'(x) = 6x");
    expect(el.getAssertions()).toHaveLength(2);
    expect(el.canUndo).toBe(true);

    await el.undo();
    expect(el.getAssertions()).toHaveLength(1);
    expect(el.canRedo).toBe(true);
    await el.redo();
    expect(el.getAssertions()).toHaveLength(2);
    expect(el.canRedo).toBe(false);

    await el.removeAssertion(a1.id);
    expect(el.getAssertions()).toHaveLength(1);
    await el.undo();
    expect(el.getAssertions()).toHaveLength(2);

    el.setTitle('Minha serie');
    expect(el.getTitle()).toBe('Minha serie');
    await el.undo();
    expect(el.getTitle()).toBe('');
    await el.redo();
    expect(el.getTitle()).toBe('Minha serie');

    el.reset();
    expect(el.getAssertions()).toHaveLength(0);
    await el.undo();
    expect(el.getAssertions()).toHaveLength(2);
    expect(el.getTitle()).toBe('Minha serie');

    // uma nova acao apos desfazer descarta o redo
    await el.undo();
    await el.addAssertion('g(x) = x');
    expect(el.canRedo).toBe(false);

    // entradas vazias nao entram no historico
    const depth = events.length;
    await el.addAssertion('');
    expect(events.length).toBe(depth);

    // restoreResult e a base nova: historico limpo
    await el.restoreResult(el.getResult());
    expect(el.canUndo).toBe(false);

    el.remove();
  });

  it('edita fórmulas e notas inline ao clicar na linha, revalida em cascata e cancela com Escape', async () => {
    const el = document.createElement('math-reasoning-workspace') as MathReasoningWorkspaceElement;
    el.setAttribute('variant', 'scratchpad');
    document.body.appendChild(el);

    await el.addAssertion('x = 2');
    await el.addAssertion('y = x + 3');
    const step3 = await el.addAssertion('y = 5');
    expect(step3.status).toBe('correct');

    // Sem editor aberto, não há .mrw-step-row.is-editing
    expect(el.shadowRoot?.querySelector('.mrw-step-row.is-editing')).toBeNull();

    // Clicar na primeira linha (x = 2) abre o editor inline nela
    const rows = el.shadowRoot?.querySelectorAll('.mrw-step-row.is-editable') ?? [];
    expect(rows.length).toBe(3);
    (rows[0] as HTMLElement).click();

    const editingRow = el.shadowRoot?.querySelector('.mrw-step-row.is-editing');
    expect(editingRow).not.toBeNull();
    const mf = editingRow?.querySelector('math-field.mrw-math-input') as { value: string; dispatchEvent: (e: Event) => boolean } | null;
    expect(mf).not.toBeNull();
    expect(mf?.value).toBe('x = 2');

    // Escape cancela sem alterar nada
    mf?.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    expect(el.shadowRoot?.querySelector('.mrw-step-row.is-editing')).toBeNull();
    expect(el.getAssertions()[0].latex).toBe('x = 2');

    // Abrir novamente, alterar para x = 4 e pressionar Enter -> revalida y = 5 como incorreto
    const rowsAgain = el.shadowRoot?.querySelectorAll('.mrw-step-row.is-editable') ?? [];
    (rowsAgain[0] as HTMLElement).click();
    const mf2 = el.shadowRoot?.querySelector('.mrw-step-row.is-editing math-field.mrw-math-input') as unknown as { value: string; dispatchEvent: (e: Event) => boolean };
    mf2.value = 'x = 4';
    mf2.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));

    await new Promise((r) => setTimeout(r, 40));
    expect(el.getAssertions()[0].latex).toBe('x = 4');
    expect(el.getAssertions()[2].status).toBe('incorrect');

    el.remove();
  });

  it('insere fórmulas e notas no meio da lista pelas zonas contextuais e suporta undo/redo', async () => {
    const el = document.createElement('math-reasoning-workspace') as MathReasoningWorkspaceElement;
    el.setAttribute('variant', 'scratchpad');
    document.body.appendChild(el);

    await el.addAssertion('x = 2');
    await el.addAssertion('y = x + 3');

    const insertNoteBtn = el.shadowRoot?.querySelector('[data-insert-note="1"]') as HTMLButtonElement | null;
    expect(insertNoteBtn).not.toBeNull();
    insertNoteBtn?.click();

    const noteInput = el.shadowRoot?.querySelector('.mrw-step-row.is-editing input.mrw-note-input') as HTMLInputElement | null;
    expect(noteInput).not.toBeNull();
    if (noteInput) {
      noteInput.value = 'Passo intermediário';
      noteInput.dispatchEvent(new Event('input', { bubbles: true }));
      noteInput.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
    }

    await new Promise((r) => setTimeout(r, 30));
    expect(el.getAssertions()).toHaveLength(3);
    expect(el.getAssertions()[1].kind).toBe('note');
    expect(el.getAssertions()[1].latex).toBe('Passo intermediário');
    expect(el.getAssertions().map((a) => a.sequence)).toEqual([1, 2, 3]);

    // Inserir fórmula no índice 2
    const insertMathBtn = el.shadowRoot?.querySelector('[data-insert-math="2"]') as HTMLButtonElement | null;
    expect(insertMathBtn).not.toBeNull();
    insertMathBtn?.click();

    const mf = el.shadowRoot?.querySelector('.mrw-step-row.is-editing math-field.mrw-math-input') as unknown as { value: string; dispatchEvent: (e: Event) => boolean } | null;
    expect(mf).not.toBeNull();
    if (mf) {
      mf.value = 'z = 10';
      mf.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
    }

    await new Promise((r) => setTimeout(r, 40));
    expect(el.getAssertions()).toHaveLength(4);
    expect(el.getAssertions()[2].latex).toBe('z = 10');
    expect(el.getAssertions()[2].status).toBe('correct');

    await el.undo();
    expect(el.getAssertions()).toHaveLength(3);
    await el.redo();
    expect(el.getAssertions()).toHaveLength(4);

    el.remove();
  });

  it('abre editor inline no fim ao clicar em + Nova fórmula / + Novo subtítulo e fecha com Escape', async () => {
    const el = document.createElement('math-reasoning-workspace') as MathReasoningWorkspaceElement;
    el.setAttribute('variant', 'scratchpad');
    document.body.appendChild(el);

    await el.addAssertion('w_1 = 2');

    const addMathBtn = el.shadowRoot?.querySelector('.mrw-add-math-btn') as HTMLButtonElement | null;
    expect(addMathBtn).not.toBeNull();
    addMathBtn?.click();

    expect(el.shadowRoot?.querySelector('.mrw-step-row.is-editing')).not.toBeNull();
    expect(el.shadowRoot?.querySelectorAll('.mrw-symbol-chip').length).toBeGreaterThan(0);

    const mf = el.shadowRoot?.querySelector('.mrw-step-row.is-editing math-field.mrw-math-input') as HTMLElement | null;
    mf?.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    expect(el.shadowRoot?.querySelector('.mrw-step-row.is-editing')).toBeNull();

    const addNoteBtn = el.shadowRoot?.querySelector('.mrw-add-note-btn') as HTMLButtonElement | null;
    expect(addNoteBtn).not.toBeNull();
    addNoteBtn?.click();

    const noteIn = el.shadowRoot?.querySelector('.mrw-step-row.is-editing input.mrw-note-input') as HTMLInputElement | null;
    expect(noteIn).not.toBeNull();
    noteIn?.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    expect(el.shadowRoot?.querySelector('.mrw-step-row.is-editing')).toBeNull();

    el.remove();
  });

  it('aceita expressões com erro de sintaxe na lista e exibe como erro com suporte a undo/redo e edição inline', async () => {
    const el = document.createElement('math-reasoning-workspace') as MathReasoningWorkspaceElement;
    el.setAttribute('variant', 'scratchpad');
    document.body.appendChild(el);

    const res = await el.addAssertion('(((');
    expect(res.status).toBe('invalid_syntax');
    expect(el.getAssertions()).toHaveLength(1);
    expect(el.shadowRoot?.querySelector('.mrw-editor-error')).toBeNull();

    const row = el.shadowRoot?.querySelector('.mrw-step-row.status-invalid_syntax') as HTMLElement | null;
    expect(row).not.toBeNull();
    const pill = row?.querySelector('.mrw-status-pill.is-error');
    expect(pill?.textContent).toBe('✕ Erro de sintaxe');
    const fb = row?.querySelector('.mrw-feedback.is-error');
    expect(fb).not.toBeNull();

    await el.undo();
    expect(el.getAssertions()).toHaveLength(0);
    await el.redo();
    expect(el.getAssertions()).toHaveLength(1);
    expect(el.getAssertions()[0].status).toBe('invalid_syntax');

    // Clicar na linha com erro abre edição inline e permite corrigir para fórmula válida
    const rowToEdit = el.shadowRoot?.querySelector('.mrw-step-row.status-invalid_syntax.is-editable') as HTMLElement | null;
    rowToEdit?.click();
    const mf = el.shadowRoot?.querySelector('.mrw-step-row.is-editing math-field.mrw-math-input') as unknown as { value: string; dispatchEvent: (e: Event) => boolean } | null;
    expect(mf).not.toBeNull();
    if (mf) {
      mf.value = 'x = 2';
      mf.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
    }
    await new Promise((r) => setTimeout(r, 40));
    expect(el.getAssertions()[0].status).toBe('correct');
    expect(el.getAssertions()[0].latex).toBe('x = 2');

    el.remove();
  });

  it('reordena por arrastar e soltar (moveAssertionTo) com desfazer e usa o icone de arrastar no lugar das setas', async () => {
    const el = document.createElement('math-reasoning-workspace') as MathReasoningWorkspaceElement;
    el.setAttribute('variant', 'scratchpad');
    document.body.appendChild(el);

    await el.addAssertion('a = 1');
    await el.addAssertion('b = 2');
    await el.addAssertion('c = 3');

    const handles = el.shadowRoot?.querySelectorAll('.mrw-drag-handle');
    expect(handles?.length).toBe(3);
    // o icone de arrastar fica no canto esquerdo do card, antes do numero da formula
    const firstLeft = el.shadowRoot?.querySelector('.mrw-step-row .mrw-step-left');
    expect(firstLeft?.firstElementChild).toBe(handles?.[0]);
    expect(el.shadowRoot?.querySelector('.mrw-step-actions .mrw-drag-handle')).toBeNull();
    expect(el.shadowRoot?.querySelector('[aria-label="Mover para cima"]')).toBeNull();
    expect(el.shadowRoot?.querySelectorAll('.mrw-step-row[data-step-index]').length).toBe(3);

    const ids = el.getAssertions().map((a) => a.id);
    await el.moveAssertionTo(ids[0], 2);
    expect(el.getAssertions().map((a) => a.latex)).toEqual(['b = 2', 'c = 3', 'a = 1']);
    expect(el.getAssertions().map((a) => a.sequence)).toEqual([1, 2, 3]);

    await el.moveAssertionTo(ids[0], 99);
    expect(el.getAssertions().map((a) => a.latex)).toEqual(['b = 2', 'c = 3', 'a = 1']);

    await el.undo();
    expect(el.getAssertions().map((a) => a.latex)).toEqual(['a = 1', 'b = 2', 'c = 3']);

    el.remove();
  });

  it('ao trocar de um editor aberto para editar outra formula, carrega o valor dela (e vice-versa)', async () => {
    const el = document.createElement('math-reasoning-workspace') as MathReasoningWorkspaceElement;
    el.setAttribute('variant', 'scratchpad');
    document.body.appendChild(el);

    await el.addAssertion('x = 2');
    await el.addAssertion('y = x + 1');

    type Internals = {
      startInsertingAt: (i: number, k: 'math' | 'note') => void;
      startEditingAssertion: (a: unknown) => void;
      mathInput: { value: string } | null;
    };
    const inner = el as unknown as Internals;

    // abre "nova formula" (vazio) e depois edita uma existente
    inner.startInsertingAt(2, 'math');
    expect(inner.mathInput?.value).toBe('');
    inner.startEditingAssertion(el.getAssertions()[0]);
    expect(inner.mathInput?.value).toBe('x = 2');

    // edita uma existente e depois abre "nova formula": deve vir vazia
    inner.startInsertingAt(1, 'math');
    expect(inner.mathInput?.value).toBe('');

    // editar uma e depois outra
    inner.startEditingAssertion(el.getAssertions()[0]);
    inner.startEditingAssertion(el.getAssertions()[1]);
    expect(inner.mathInput?.value).toBe('y = x + 1');

    el.remove();
  });

  it('permite inserir formula ou nota antes do primeiro card', async () => {
    const el = document.createElement('math-reasoning-workspace') as MathReasoningWorkspaceElement;
    el.setAttribute('variant', 'scratchpad');
    document.body.appendChild(el);

    await el.addAssertion('b = 2');

    const zone0 = el.shadowRoot?.querySelector('.mrw-insert-zone[data-insert-index="0"]');
    expect(zone0).not.toBeNull();
    const firstChild = el.shadowRoot?.querySelector('.mrw-history')?.firstElementChild;
    expect(firstChild).toBe(zone0);

    (zone0?.querySelector('[data-insert-math="0"]') as HTMLButtonElement).click();
    const mf = (el as unknown as { mathInput: { value: string; dispatchEvent: (e: Event) => boolean } }).mathInput;
    expect(mf).not.toBeNull();
    mf.value = 'a = 1';
    mf.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
    await new Promise((r) => setTimeout(r, 60));
    expect(el.getAssertions().map((a) => a.latex)).toEqual(['a = 1', 'b = 2']);
    expect(el.getAssertions().map((a) => a.sequence)).toEqual([1, 2]);

    await el.insertNoteAt(0, 'Inicio');
    expect(el.getAssertions()[0].kind).toBe('note');
    expect(el.getAssertions()[0].latex).toBe('Inicio');
    expect(el.getAssertions()).toHaveLength(3);

    el.remove();
  });

  it('mostra "Não verificada" (e nao erro de sintaxe) para notacao bem escrita que o motor nao entende', async () => {
    const el = document.createElement('math-reasoning-workspace') as MathReasoningWorkspaceElement;
    el.setAttribute('variant', 'scratchpad');
    document.body.appendChild(el);

    const res = await el.addAssertion('\\frac{da}{dw}=\\operatorname{foo}(z)\\cdot x');
    expect(res.status).toBe('unverified');
    const row = el.shadowRoot?.querySelector('.mrw-step-row.status-unverified');
    expect(row).not.toBeNull();
    expect(row?.querySelector('.mrw-status-pill')?.textContent).toContain('Não verificada');
    expect(row?.querySelector('.mrw-status-pill.is-warn')).not.toBeNull();
    expect(el.exportMarkdown()).toContain('Não verificada');

    el.remove();
  });

  it('nao gera atalhos de simbolos a partir de notas/subtitulos nem de formulas com erro de sintaxe', async () => {
    const el = document.createElement('math-reasoning-workspace') as MathReasoningWorkspaceElement;
    el.setAttribute('variant', 'scratchpad');
    document.body.appendChild(el);

    await el.addAssertion('w = 1');
    await el.addNote('Para y=2');
    await el.addAssertion('(((');

    const symbols = (
      el as unknown as {
        collectUsedSymbols: (ex: unknown, a: unknown) => string[];
      }
    ).collectUsedSymbols(el.exercise, el.getAssertions());
    expect(symbols).toContain('w');
    expect(symbols.join('|')).not.toContain('Para');
    expect(symbols.join('|')).not.toContain('(((');

    el.remove();
  });
});
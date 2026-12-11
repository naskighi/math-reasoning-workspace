import 'mathlive';
import { MathfieldElement, convertLatexToMarkup } from 'mathlive';
// @ts-expect-error Vite inline CSS import
import mathliveStaticCss from 'mathlive/static.css?inline';
// @ts-expect-error Vite inline CSS import
import mathliveFontsCss from 'mathlive/fonts.css?inline';
import {
  MathWorkspaceCore,
  convertNonMathTextToFormula,
  detectNonMathTextSegments,
  exportResultToMarkdown,
  splitTopLevelEquality,
  type MathAssertion,
  type MathEngineAdapter,
  type MathExercise,
  type MathExerciseResult,
  type WorkspaceMode,
  type WorkspaceVariant,
} from '@mrw/core';
import { WORKSPACE_STYLES } from './styles.js';

export class MathReasoningWorkspaceElement extends HTMLElement {
  static observedAttributes = [
    'mode',
    'variant',
    'readonly',
    'locale',
    'theme',
    'fonts-directory',
  ];

  private core: MathWorkspaceCore;
  private shadow: ShadowRoot;
  private mathInput: MathfieldElement | null = null;
  private noteInput: HTMLInputElement | null = null;
  private inputKind: 'math' | 'note' = 'math';
  private liveWarningEl: HTMLElement | null = null;
  private editingAssertionId: string | null = null;
  private insertingAtIndex: number | null = null;
  private draftValue = '';
  private editorError: string | null = null;
  private isSubmitting = false;
  private initializedFromChildJson = false;
  private liveMessage = '';
  private undoStack: MathExerciseResult[] = [];
  private redoStack: MathExerciseResult[] = [];
  private applyingHistory = false;
  private titleFocusSnapshot: MathExerciseResult | null = null;
  private static readonly HISTORY_LIMIT = 50;

  constructor() {
    super();
    this.core = new MathWorkspaceCore();
    this.shadow = this.attachShadow({ mode: 'open' });
    if (MathfieldElement) {
      MathfieldElement.soundsDirectory = null;
    }
  }

  static setFontsDirectory(dir: string): void {
    if (MathfieldElement) {
      MathfieldElement.fontsDirectory = dir;
    }
  }

  get exercise(): MathExercise {
    return this.core.getExercise();
  }

  set exercise(value: MathExercise) {
    void this.setExercise(value);
  }

  get mode(): WorkspaceMode {
    return this.core.getMode();
  }

  set mode(value: WorkspaceMode) {
    this.core.setMode(value);
    this.setAttribute('mode', value);
    this.render();
  }

  get variant(): WorkspaceVariant {
    return this.core.getVariant();
  }

  set variant(value: WorkspaceVariant) {
    this.core.setVariant(value);
    this.setAttribute('variant', value);
    this.render();
  }

  get engineAdapter(): MathEngineAdapter {
    return this.core.getAdapter();
  }

  set engineAdapter(adapter: MathEngineAdapter) {
    this.core.setAdapter(adapter);
  }

  get readonly(): boolean {
    return this.hasAttribute('readonly');
  }

  set readonly(value: boolean) {
    if (value) this.setAttribute('readonly', '');
    else this.removeAttribute('readonly');
    this.render();
  }

  get locale(): string {
    return this.getAttribute('locale') || 'pt-BR';
  }

  set locale(value: string) {
    this.setAttribute('locale', value);
    this.core.setLocale(value);
  }

  get theme(): string | Record<string, string> {
    return this.getAttribute('theme') || 'light';
  }

  set theme(value: string | Record<string, string>) {
    if (typeof value === 'string') {
      this.setAttribute('theme', value);
    } else if (value && typeof value === 'object') {
      for (const [k, v] of Object.entries(value)) {
        this.style.setProperty(k.startsWith('--') ? k : `--mrw-${k}`, v);
      }
    }
  }

  get fontsDirectory(): string | null {
    return this.getAttribute('fonts-directory');
  }

  set fontsDirectory(value: string | null) {
    if (value) {
      this.setAttribute('fonts-directory', value);
      if (MathfieldElement) MathfieldElement.fontsDirectory = value;
    } else {
      this.removeAttribute('fonts-directory');
    }
  }

  connectedCallback(): void {
    const fontsAttr = this.getAttribute('fonts-directory');
    if (fontsAttr && MathfieldElement) {
      MathfieldElement.fontsDirectory = fontsAttr;
    }

    const modeAttr = this.getAttribute('mode') as WorkspaceMode | null;
    if (modeAttr) this.core.setMode(modeAttr);

    const variantAttr = this.getAttribute('variant') as WorkspaceVariant | null;
    if (variantAttr) this.core.setVariant(variantAttr);

    const localeAttr = this.getAttribute('locale');
    if (localeAttr) this.core.setLocale(localeAttr);

    // Support declarative <script type="application/json"> inside the element
    if (!this.initializedFromChildJson) {
      const jsonScript = this.querySelector('script[type="application/json"]');
      if (jsonScript?.textContent?.trim()) {
        this.initializedFromChildJson = true;
        try {
          const parsed = JSON.parse(jsonScript.textContent) as MathExercise;
          void this.setExercise(parsed);
        } catch (err) {
          this.emit('workspace-error', {
            message: 'Falha ao ler configuração JSON do exercício.',
            error: err instanceof Error ? err.message : String(err),
          });
        }
      }
    }

    this.render();
    this.emit('math-workspace-ready', {
      exerciseId: this.core.getExercise().id,
      variant: this.core.getVariant(),
      mode: this.core.getMode(),
    });
  }

  attributeChangedCallback(name: string, _oldVal: string | null, newVal: string | null): void {
    if (name === 'mode' && newVal && (newVal === 'guided' || newVal === 'strict' || newVal === 'exploratory')) {
      this.core.setMode(newVal);
      this.render();
    } else if (name === 'variant' && newVal && (newVal === 'exercise' || newVal === 'scratchpad')) {
      this.core.setVariant(newVal);
      this.render();
    } else if (name === 'locale' && newVal) {
      this.core.setLocale(newVal);
    } else if (name === 'fonts-directory' && newVal) {
      if (MathfieldElement) MathfieldElement.fontsDirectory = newVal;
    } else if (name === 'readonly') {
      this.render();
    }
  }

  async setExercise(exercise: MathExercise): Promise<void> {
    this.editingAssertionId = null;
    this.insertingAtIndex = null;
    this.draftValue = '';
    this.editorError = null;
    await this.core.setExercise(exercise);
    this.clearHistory();
    this.render();
  }

  async addAssertion(latex: string): Promise<MathAssertion> {
    return this.tracked(() => this.addAssertionImpl(latex));
  }

  async insertAssertionAt(index: number, latex: string): Promise<MathAssertion> {
    return this.tracked(() => this.addAssertionImpl(latex, index));
  }

  private async addAssertionImpl(latex: string, insertIndex?: number): Promise<MathAssertion> {
    this.isSubmitting = true;
    this.editorError = null;
    this.emit('assertion-validation-started', { latex });

    try {
      const res = await this.core.addAssertion(latex, insertIndex);
      if (!res.added) {
        this.editorError = res.assertion.feedback?.message || 'Sintaxe inválida.';
        this.announce(this.editorError);
        this.render();
        return res.assertion;
      }

      if (this.mathInput) {
        this.mathInput.value = '';
      }
      this.draftValue = '';

      this.emit('assertion-added', { assertion: res.assertion });
      this.emit('assertion-validated', { assertion: res.assertion });
      this.announce(res.assertion.feedback?.message || 'Etapa validada.');

      const result = this.core.getResult();
      if (result.completed) {
        this.emit('exercise-completed', { result });
      }

      this.render();
      return res.assertion;
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Erro ao validar etapa.';
      this.editorError = message;
      this.emit('workspace-error', { message });
      this.render();
      throw err;
    } finally {
      this.isSubmitting = false;
    }
  }

  async addNote(rawText: string): Promise<MathAssertion> {
    return this.tracked(() => this.addNoteImpl(rawText));
  }

  async insertNoteAt(index: number, rawText: string): Promise<MathAssertion> {
    return this.tracked(() => this.addNoteImpl(rawText, index));
  }

  private async addNoteImpl(rawText: string, insertIndex?: number): Promise<MathAssertion> {
    this.isSubmitting = true;
    this.editorError = null;
    try {
      const res = await this.core.addNote(rawText, undefined, insertIndex);
      if (!res.added) {
        this.editorError = res.assertion.feedback?.message || 'Digite um título ou comentário.';
        this.render();
        return res.assertion;
      }
      if (this.noteInput) this.noteInput.value = '';
      this.draftValue = '';
      this.emit('assertion-added', { assertion: res.assertion });
      this.render();
      return res.assertion;
    } finally {
      this.isSubmitting = false;
    }
  }

  async updateAssertion(id: string, latex: string): Promise<MathAssertion> {
    return this.tracked(() => this.updateAssertionImpl(id, latex));
  }

  private async updateAssertionImpl(id: string, latex: string): Promise<MathAssertion> {
    this.isSubmitting = true;
    this.editorError = null;
    this.emit('assertion-validation-started', { id, latex });

    try {
      const res = await this.core.updateAssertion(id, latex);
      if (!res.added) {
        this.editorError = res.assertion.feedback?.message || 'Sintaxe inválida.';
        this.announce(this.editorError);
        this.render();
        return res.assertion;
      }

      this.editingAssertionId = null;
      this.draftValue = '';
      if (this.mathInput) {
        this.mathInput.value = '';
      }

      this.emit('assertion-changed', { assertion: res.assertion });
      this.emit('assertion-validated', { assertion: res.assertion });

      const result = this.core.getResult();
      if (result.completed) {
        this.emit('exercise-completed', { result });
      }

      this.render();
      return res.assertion;
    } finally {
      this.isSubmitting = false;
    }
  }

  async removeAssertion(id: string): Promise<void> {
    return this.tracked(() => this.removeAssertionImpl(id));
  }

  private async removeAssertionImpl(id: string): Promise<void> {
    await this.core.removeAssertion(id);
    if (this.editingAssertionId === id) {
      this.editingAssertionId = null;
      this.draftValue = '';
    }
    this.insertingAtIndex = null;
    this.emit('assertion-removed', { id });
    this.render();
  }

  async moveAssertion(id: string, direction: 'up' | 'down'): Promise<void> {
    return this.tracked(() => this.moveAssertionImpl(id, direction));
  }

  private async moveAssertionImpl(id: string, direction: 'up' | 'down'): Promise<void> {
    const moved = await this.core.moveAssertion(id, direction);
    if (!moved) return;
    this.emit('assertion-changed', { id, direction });
    this.render();
  }

  async moveAssertionTo(id: string, toIndex: number): Promise<void> {
    return this.tracked(async () => {
      const moved = await this.core.moveAssertionToIndex(id, toIndex);
      if (!moved) return;
      this.emit('assertion-changed', { id, toIndex });
      this.render();
    });
  }

  async setAssertionDepth(id: string, depth: number): Promise<void> {
    return this.tracked(() => this.setAssertionDepthImpl(id, depth));
  }

  private async setAssertionDepthImpl(id: string, depth: number): Promise<void> {
    const changed = await this.core.setAssertionDepth(id, depth);
    if (!changed) return;
    this.emit('assertion-changed', { id, depth });
    this.render();
  }

  get canUndo(): boolean {
    return this.undoStack.length > 0;
  }

  get canRedo(): boolean {
    return this.redoStack.length > 0;
  }

  async undo(): Promise<boolean> {
    const prev = this.undoStack.pop();
    if (!prev) return false;
    this.redoStack.push(this.snapshot());
    await this.applyHistorySnapshot(prev);
    return true;
  }

  async redo(): Promise<boolean> {
    const next = this.redoStack.pop();
    if (!next) return false;
    this.undoStack.push(this.snapshot());
    await this.applyHistorySnapshot(next);
    return true;
  }

  clearHistory(): void {
    if (this.undoStack.length === 0 && this.redoStack.length === 0) return;
    this.undoStack = [];
    this.redoStack = [];
    this.emitHistoryChanged();
  }

  private snapshot(): MathExerciseResult {
    return JSON.parse(JSON.stringify(this.core.getResult())) as MathExerciseResult;
  }

  private stateKey(snap: MathExerciseResult): string {
    return JSON.stringify({
      t: snap.title ?? '',
      a: snap.assertions.map((a) => [a.id, a.kind ?? 'math', a.latex, a.depth ?? 0]),
    });
  }

  private pushHistoryIfChanged(before: MathExerciseResult): void {
    if (this.applyingHistory) return;
    if (this.stateKey(before) === this.stateKey(this.snapshot())) return;
    this.undoStack.push(before);
    if (this.undoStack.length > MathReasoningWorkspaceElement.HISTORY_LIMIT) this.undoStack.shift();
    this.redoStack = [];
    this.emitHistoryChanged();
  }

  private async tracked<T>(fn: () => Promise<T>): Promise<T> {
    const before = this.snapshot();
    try {
      return await fn();
    } finally {
      this.pushHistoryIfChanged(before);
    }
  }

  private async applyHistorySnapshot(snap: MathExerciseResult): Promise<void> {
    this.applyingHistory = true;
    try {
      this.editingAssertionId = null;
      this.insertingAtIndex = null;
      this.draftValue = '';
      this.editorError = null;
      await this.core.restoreResult(snap);
    } finally {
      this.applyingHistory = false;
    }
    this.render();
    this.emitHistoryChanged();
  }

  private emitHistoryChanged(): void {
    this.emit('history-changed', { canUndo: this.canUndo, canRedo: this.canRedo });
  }

  getTitle(): string {
    return this.core.getTitle();
  }

  setTitle(title: string): void {
    const before = this.snapshot();
    this.core.setTitle(title);
    this.pushHistoryIfChanged(before);
    this.render();
    this.emit('title-changed', { title: this.core.getTitle() });
  }

  getAssertions(): MathAssertion[] {
    return this.core.getAssertions();
  }

  getResult(): MathExerciseResult {
    return this.core.getResult();
  }

  async restoreResult(snapshot: MathExerciseResult): Promise<void> {
    await this.core.restoreResult(snapshot);
    this.clearHistory();
    this.render();
  }

  reset(): void {
    const before = this.snapshot();
    this.core.reset();
    this.pushHistoryIfChanged(before);
    this.editingAssertionId = null;
    this.insertingAtIndex = null;
    this.draftValue = '';
    this.inputKind = 'math';
    this.editorError = null;
    if (this.mathInput) this.mathInput.value = '';
    if (this.noteInput) this.noteInput.value = '';
    this.render();
  }

  focusEditor(): void {
    if (!this.readonly && this.editingAssertionId === null && this.insertingAtIndex === null) {
      this.startInsertingAt(this.core.getAssertions().length, this.inputKind);
      return;
    }
    this.focusActiveInlineInput();
  }

  private focusActiveInlineInput(): void {
    if (this.inputKind === 'note') {
      if (this.noteInput) {
        this.noteInput.focus();
        const len = this.noteInput.value.length;
        this.noteInput.setSelectionRange?.(len, len);
      }
    } else {
      this.mathInput?.focus();
    }
  }

  private startEditingAssertion(item: MathAssertion): void {
    this.editingAssertionId = item.id;
    this.insertingAtIndex = null;
    this.inputKind = item.kind === 'note' ? 'note' : 'math';
    this.draftValue = item.latex;
    this.editorError = null;
    // Descarta o editor anterior: render() copia o valor do input atual para o rascunho
    this.mathInput = null;
    this.noteInput = null;
    this.render();
    this.focusActiveInlineInput();
  }

  private startInsertingAt(index: number, kind: 'math' | 'note'): void {
    const len = this.core.getAssertions().length;
    this.editingAssertionId = null;
    this.insertingAtIndex = Math.max(0, Math.min(index, len));
    this.inputKind = kind;
    this.draftValue = '';
    this.editorError = null;
    // Descarta o editor anterior: render() copia o valor do input atual para o rascunho
    this.mathInput = null;
    this.noteInput = null;
    this.render();
    this.focusActiveInlineInput();
  }

  private cancelInlineEditor(): void {
    this.editingAssertionId = null;
    this.insertingAtIndex = null;
    this.draftValue = '';
    this.editorError = null;
    if (this.mathInput) this.mathInput.value = '';
    if (this.noteInput) this.noteInput.value = '';
    this.render();
  }

  printSequence(): void {
    const exercise = this.core.getExercise();
    const assertions = this.core.getAssertions();
    if (assertions.length === 0) return;

    const title =
      this.core.getTitle() ||
      exercise.title ||
      (this.variant === 'scratchpad' ? 'Sem título' : 'Resolução Passo a Passo');
    const fontsDir = (this.getAttribute('fonts-directory') || MathfieldElement.fontsDirectory || '/fonts').replace(/\/+$/, '');
    const fontsCss = String(mathliveFontsCss || '').replace(/url\((["']?)fonts\//g, `url($1${fontsDir}/`);

    const stepsHtml = assertions
      .map((item) => {
      const indentStyle = (item.depth ?? 0) > 0 ? `margin-left:${(item.depth ?? 0) * 18}px;` : '';
      if (item.kind === 'note') {
        return `<h3 class="mrw-print-section" style="${indentStyle}">${escapeHtml(item.latex)}</h3>`;
      }
        const badge = getStatusLabel(item).label;
        let formulaHtml = '';
        try {
          formulaHtml = convertLatexToMarkup(item.latex);
        } catch {
          formulaHtml = `<code>${escapeHtml(item.latex)}</code>`;
        }
        return `
          <div class="mrw-print-step" style="${indentStyle}">
            <span class="mrw-print-num">#${item.sequence}</span>
            <div class="mrw-print-math">${formulaHtml}</div>
            <span class="mrw-print-badge">${escapeHtml(badge)}</span>
          </div>`;
      })
      .join('\n');

    const html = `<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8" />
  <title>${escapeHtml(title)}</title>
  <style>
    ${fontsCss}
    ${mathliveStaticCss}
    body { font-family: system-ui, -apple-system, Segoe UI, Roboto, sans-serif; color: #0f172a; margin: 24px; line-height: 1.5; }
    h1 { font-size: 18px; margin: 0 0 4px; }
    .meta { font-size: 12px; color: #64748b; margin-bottom: 18px; }
    .mrw-print-section { font-size: 14px; font-weight: 700; margin: 16px 0 8px; padding: 6px 10px; border-left: 4px solid #0284c7; background: #f1f5f9; border-radius: 4px; }
    .mrw-print-step { display: flex; align-items: center; gap: 12px; padding: 8px 10px; border: 1px solid #e2e8f0; border-radius: 8px; margin-bottom: 8px; break-inside: avoid; }
    .mrw-print-num { font-size: 12px; font-weight: 700; color: #64748b; min-width: 24px; }
    .mrw-print-math { flex: 1; font-size: 16px; overflow-x: auto; }
    .mrw-print-badge { font-size: 11px; color: #475569; white-space: nowrap; }
    @media print { body { margin: 12mm; } }
  </style>
</head>
<body>
  <h1>${escapeHtml(title)}</h1>
  <div class="meta">Impresso em ${escapeHtml(new Date().toLocaleString('pt-BR'))}</div>
  ${stepsHtml}
</body>
</html>`;

    const iframe = document.createElement('iframe');
    iframe.style.cssText = 'position:fixed;right:0;bottom:0;width:0;height:0;border:0;visibility:hidden;';
    document.body.appendChild(iframe);
    const doc = iframe.contentDocument;
    if (!doc) {
      iframe.remove();
      return;
    }
    doc.open();
    doc.write(html);
    doc.close();
    setTimeout(() => {
      try {
        iframe.contentWindow?.focus();
        iframe.contentWindow?.print();
      } finally {
        setTimeout(() => iframe.remove(), 1500);
      }
    }, 180);
  }

  exportMarkdown(): string {
    return exportResultToMarkdown(this.core.getExercise(), this.core.getResult());
  }

  private async copyMarkdownToClipboard(btn: HTMLButtonElement): Promise<void> {
    const md = this.exportMarkdown();
    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        await navigator.clipboard.writeText(md);
      } else {
        throw new Error('Clipboard API unavailable');
      }
    } catch {
      const ta = document.createElement('textarea');
      ta.value = md;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy');
      } finally {
        ta.remove();
      }
    }
    this.emit('markdown-copied', { markdown: md });
    this.announce('Passo a passo copiado em Markdown.');
    const prevHtml = btn.innerHTML;
    btn.innerHTML =
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>';
    setTimeout(() => {
      btn.innerHTML = prevHtml;
    }, 1500);
  }

  private emit(name: string, detail: unknown): void {
    this.dispatchEvent(
      new CustomEvent(name, {
        bubbles: true,
        composed: true,
        detail,
      })
    );
  }

  private announce(message: string): void {
    this.liveMessage = message;
  }

  private async handleSubmitFromEditor(): Promise<void> {
    if (this.readonly || this.isSubmitting) return;
    const rawValue =
      this.inputKind === 'note'
        ? (this.noteInput?.value ?? this.draftValue)
        : (this.mathInput?.value ?? this.draftValue);
    const trimmed = rawValue.trim();

    if (this.editingAssertionId) {
      const targetId = this.editingAssertionId;
      this.draftValue = rawValue;
      await this.updateAssertion(targetId, trimmed);
      if (this.editorError) {
        this.focusActiveInlineInput();
      }
      return;
    }

    if (this.insertingAtIndex !== null) {
      if (!trimmed) {
        this.cancelInlineEditor();
        return;
      }
      const prevLen = this.core.getAssertions().length;
      const targetIdx = this.insertingAtIndex;
      const wasAppendingAtEnd = targetIdx >= prevLen;
      this.draftValue = rawValue;

      if (this.inputKind === 'note') {
        if (wasAppendingAtEnd) {
          await this.addNote(trimmed);
        } else {
          await this.insertNoteAt(targetIdx, trimmed);
        }
      } else {
        if (wasAppendingAtEnd) {
          await this.addAssertion(trimmed);
        } else {
          await this.insertAssertionAt(targetIdx, trimmed);
        }
      }

      if (!this.editorError) {
        if (wasAppendingAtEnd) {
          this.insertingAtIndex = this.core.getAssertions().length;
          this.inputKind = 'math';
          this.draftValue = '';
          this.render();
          this.focusActiveInlineInput();
        } else {
          this.insertingAtIndex = null;
          this.draftValue = '';
          this.render();
        }
      } else {
        this.focusActiveInlineInput();
      }
      return;
    }

    if (this.inputKind === 'note') {
      await this.addNote(trimmed);
    } else {
      await this.addAssertion(trimmed);
    }
  }

  private render(): void {
    if (this.editingAssertionId !== null || this.insertingAtIndex !== null) {
      if (this.inputKind === 'note' && this.noteInput) {
        this.draftValue = this.noteInput.value ?? this.draftValue;
      } else if (this.inputKind === 'math' && this.mathInput) {
        this.draftValue = this.mathInput.value ?? this.draftValue;
      }
    }
    this.mathInput = null;
    this.noteInput = null;
    this.liveWarningEl = null;

    const exercise = this.core.getExercise();
    const assertions = this.core.getAssertions();
    const result = this.core.getResult();
    const isScratchpad = this.variant === 'scratchpad';
    const isReadonly = this.readonly;

    this.shadow.innerHTML = '';

    const styleEl = document.createElement('style');
    styleEl.textContent = WORKSPACE_STYLES;
    this.shadow.appendChild(styleEl);

    const shell = document.createElement('div');
    shell.className = `mrw-shell${isScratchpad ? ' is-scratchpad' : ''}`;

    // Header
    const header = document.createElement('div');
    header.className = 'mrw-header';

    if (isScratchpad && !isReadonly) {
      const titleInput = document.createElement('input');
      titleInput.type = 'text';
      titleInput.className = 'mrw-title mrw-title-input';
      titleInput.placeholder = 'Sem título';
      titleInput.maxLength = 120;
      titleInput.value = this.core.getTitle();
      titleInput.setAttribute('aria-label', 'Título da sequência');
      titleInput.addEventListener('focus', () => {
        this.titleFocusSnapshot = this.snapshot();
      });
      titleInput.addEventListener('input', () => {
        this.core.setTitle(titleInput.value);
      });
      titleInput.addEventListener('change', () => {
        this.core.setTitle(titleInput.value);
        if (this.titleFocusSnapshot) this.pushHistoryIfChanged(this.titleFocusSnapshot);
        this.titleFocusSnapshot = null;
        this.emit('title-changed', { title: this.core.getTitle() });
      });
      titleInput.addEventListener('keydown', (ev) => {
        if (ev.key === 'Enter') titleInput.blur();
      });
      header.appendChild(titleInput);
    } else {
      const title = document.createElement('h3');
      title.className = 'mrw-title';
      title.textContent =
        this.core.getTitle() ||
        exercise.title ||
        (isScratchpad ? 'Sem título' : 'Resolução Passo a Passo');
      header.appendChild(title);
    }

    const badges = document.createElement('div');
    badges.className = 'mrw-badges';
    if (!isReadonly) {
      const mkHistoryBtn = (label: string, path: string, enabled: boolean, run: () => void) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'mrw-action-icon-btn';
        b.title = label;
        b.setAttribute('aria-label', label);
        b.disabled = !enabled;
        b.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${path}</svg>`;
        b.addEventListener('click', run);
        return b;
      };
      badges.appendChild(
        mkHistoryBtn('Desfazer', '<path d="M3 7v6h6"/><path d="M21 17a9 9 0 0 0-9-9 9 9 0 0 0-6 2.3L3 13"/>', this.canUndo, () => void this.undo())
      );
      badges.appendChild(
        mkHistoryBtn('Refazer', '<path d="M21 7v6h-6"/><path d="M3 17a9 9 0 0 1 9-9 9 9 0 0 1 6 2.3L21 13"/>', this.canRedo, () => void this.redo())
      );
    }
    if (assertions.length > 0) {
      const copyMdBtn = document.createElement('button');
      copyMdBtn.type = 'button';
      copyMdBtn.className = 'mrw-action-icon-btn';
      copyMdBtn.title = 'Copiar passo a passo em Markdown';
      copyMdBtn.setAttribute('aria-label', 'Copiar passo a passo em Markdown');
      copyMdBtn.innerHTML =
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>';
      copyMdBtn.addEventListener('click', () => {
        void this.copyMarkdownToClipboard(copyMdBtn);
      });
      badges.appendChild(copyMdBtn);

      const printBtn = document.createElement('button');
      printBtn.type = 'button';
      printBtn.className = 'mrw-icon-btn mrw-action-icon-btn';
      printBtn.title = 'Imprimir sequência formatada';
      printBtn.setAttribute('aria-label', 'Imprimir sequência formatada');
      printBtn.innerHTML =
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect width="12" height="8" x="6" y="14"/></svg>';
      printBtn.addEventListener('click', () => this.printSequence());
      badges.appendChild(printBtn);
    }
    if (!isScratchpad) {
      const modeBadge = document.createElement('span');
      modeBadge.className = 'mrw-badge';
      modeBadge.textContent =
        this.mode === 'strict' ? 'Modo Estrito' : this.mode === 'exploratory' ? 'Exploratório' : 'Guiado';
      badges.appendChild(modeBadge);
    } else {
      const clearBtn = document.createElement('button');
      clearBtn.type = 'button';
      clearBtn.className = 'mrw-icon-btn';
      clearBtn.textContent = 'Limpar';
      clearBtn.disabled = assertions.length === 0;
      clearBtn.addEventListener('click', () => this.reset());
      badges.appendChild(clearBtn);
    }
    header.appendChild(badges);
    shell.appendChild(header);

    // Statement
    if (!isScratchpad && exercise.statement) {
      const stmt = document.createElement('div');
      stmt.className = 'mrw-statement';
      this.appendRichMathText(stmt, exercise.statement);
      shell.appendChild(stmt);
    }

    // Definitions
    if (!isScratchpad && exercise.definitions && exercise.definitions.length > 0) {
      const defsBox = document.createElement('div');
      defsBox.className = 'mrw-definitions';
      const lbl = document.createElement('p');
      lbl.className = 'mrw-section-label';
      lbl.textContent = 'Definições do Exercício';
      defsBox.appendChild(lbl);

      const list = document.createElement('div');
      list.className = 'mrw-def-list';
      for (const def of exercise.definitions) {
        const chip = document.createElement('div');
        chip.className = 'mrw-def-chip';
        chip.appendChild(this.createStaticMath(def.expression, 'mrw-static-math'));
        list.appendChild(chip);
      }
      defsBox.appendChild(list);
      shell.appendChild(defsBox);
    }

    // Goals checklist
    if (!isScratchpad && exercise.expectedResults && exercise.expectedResults.length > 0) {
      const goalsBox = document.createElement('div');
      goalsBox.className = 'mrw-goals';
      const lbl = document.createElement('p');
      lbl.className = 'mrw-section-label';
      lbl.textContent = `Metas (${result.matchedGoalIds.length}/${exercise.expectedResults.length})`;
      goalsBox.appendChild(lbl);

      const ul = document.createElement('ul');
      ul.className = 'mrw-goal-list';
      for (const goal of exercise.expectedResults) {
        const done = result.matchedGoalIds.includes(goal.id);
        const li = document.createElement('li');
        li.className = `mrw-goal-item${done ? ' is-done' : ''}`;

        const icon = document.createElement('span');
        icon.className = 'mrw-goal-icon';
        icon.setAttribute('aria-hidden', 'true');
        icon.textContent = done ? '✓' : '○';
        li.appendChild(icon);

        const textSpan = document.createElement('span');
        this.appendRichMathText(textSpan, goal.description || `$${goal.latex}$`);
        li.appendChild(textSpan);
        ul.appendChild(li);
      }
      goalsBox.appendChild(ul);
      shell.appendChild(goalsBox);
    }

    // Assertions history (with inline editing & contextual mid-list insertion)
    const history = document.createElement('div');
    history.className = 'mrw-history';
    if (assertions.length === 0) {
      if (!isReadonly && this.insertingAtIndex === 0) {
        history.appendChild(
          this.renderInlineEditor({
            mode: 'insert',
            kind: this.inputKind,
            insertIndex: 0,
            depth: 0,
            exercise,
            assertions,
          })
        );
      } else {
        const empty = document.createElement('div');
        empty.className = `mrw-empty${!isReadonly ? ' is-clickable' : ''}`;
        empty.textContent = isScratchpad
          ? 'Clique aqui ou em "+ Nova fórmula" para testar expressões, funções ou derivadas.'
          : 'Nenhuma etapa adicionada ainda. Clique aqui ou em "+ Nova fórmula" para começar.';
        if (!isReadonly) {
          empty.addEventListener('click', () => {
            this.startInsertingAt(0, 'math');
          });
        }
        history.appendChild(empty);
      }
    } else {
      for (let i = 0; i < assertions.length; i++) {
        // Zona de insercao antes de cada card, inclusive antes do primeiro (i = 0)
        if (!isReadonly) {
          if (this.insertingAtIndex === i) {
            const prevDepth = assertions[i - 1]?.depth ?? 0;
            history.appendChild(
              this.renderInlineEditor({
                mode: 'insert',
                kind: this.inputKind,
                insertIndex: i,
                depth: prevDepth,
                exercise,
                assertions,
              })
            );
          } else {
            history.appendChild(this.renderInsertZone(i));
          }
        }

        const item = assertions[i];
        if (!isReadonly && this.editingAssertionId === item.id) {
          history.appendChild(
            this.renderInlineEditor({
              mode: 'edit',
              kind: item.kind === 'note' ? 'note' : 'math',
              item,
              depth: item.depth ?? 0,
              exercise,
              assertions,
            })
          );
        } else {
          history.appendChild(this.renderAssertionRow(item, isReadonly, i, assertions.length));
        }
      }

      if (!isReadonly && this.insertingAtIndex === assertions.length) {
        const lastDepth = assertions[assertions.length - 1]?.depth ?? 0;
        history.appendChild(
          this.renderInlineEditor({
            mode: 'insert',
            kind: this.inputKind,
            insertIndex: assertions.length,
            depth: lastDepth,
            exercise,
            assertions,
          })
        );
      }
    }
    shell.appendChild(history);

    // Completion banner
    if (result.completed) {
      const banner = document.createElement('div');
      banner.className = 'mrw-completion-banner';
      banner.textContent = '✓ Exercício concluído! Todas as metas foram atingidas.';
      shell.appendChild(banner);
    }

    // Compact inline add bar (replaces fixed bottom editor box)
    if (!isReadonly && this.insertingAtIndex !== assertions.length) {
      const addBar = document.createElement('div');
      addBar.className = 'mrw-inline-add-bar';

      const addMathBtn = document.createElement('button');
      addMathBtn.type = 'button';
      addMathBtn.className = 'mrw-btn mrw-btn-primary mrw-btn-sm mrw-add-math-btn';
      addMathBtn.textContent = '+ Nova fórmula';
      addMathBtn.addEventListener('click', () => {
        this.startInsertingAt(assertions.length, 'math');
      });

      const addNoteBtn = document.createElement('button');
      addNoteBtn.type = 'button';
      addNoteBtn.className = 'mrw-btn mrw-btn-sm mrw-add-note-btn';
      addNoteBtn.textContent = '+ Novo subtítulo / nota';
      addNoteBtn.addEventListener('click', () => {
        this.startInsertingAt(assertions.length, 'note');
      });

      addBar.append(addMathBtn, addNoteBtn);
      shell.appendChild(addBar);
    }

    // Accessible live region
    const live = document.createElement('div');
    live.className = 'mrw-sr-only';
    live.setAttribute('aria-live', 'polite');
    live.textContent = this.liveMessage;
    shell.appendChild(live);

    this.shadow.appendChild(shell);
  }

  private renderAssertionRow(
    item: MathAssertion,
    isReadonly: boolean,
    index = 0,
    total = 1
  ): HTMLElement {
    const isNote = item.kind === 'note';
    const depth = item.depth ?? 0;
    const row = document.createElement('div');
    row.className = isNote
      ? `mrw-step-row is-note${depth > 0 ? ' is-nested' : ''}${!isReadonly ? ' is-editable' : ''}`
      : `mrw-step-row status-${item.status}${item.isStale ? ' is-stale' : ''}${depth > 0 ? ' is-nested' : ''}${!isReadonly ? ' is-editable' : ''}`;
    if (depth > 0) {
      row.style.setProperty('--mrw-depth', String(depth));
    }
    row.dataset.stepIndex = String(index);

    if (!isReadonly) {
      row.title = isNote ? 'Clique para editar subtítulo' : 'Clique para editar fórmula';
      row.addEventListener('click', (ev) => {
        const target = ev.target as HTMLElement | null;
        if (target?.closest('button, a, input, .mrw-step-actions, .mrw-hints')) return;
        const selection = typeof window !== 'undefined' ? window.getSelection?.() : null;
        if (selection && selection.toString().length > 0) return;
        this.startEditingAssertion(item);
      });
    }

    const top = document.createElement('div');
    top.className = 'mrw-step-top';

    const left = document.createElement('div');
    left.className = 'mrw-step-left';

    let fbText = '';
    if (isNote) {
      const noteEl = document.createElement('div');
      noteEl.className = 'mrw-note-title';
      noteEl.textContent = item.latex;
      left.appendChild(noteEl);
    } else {
      const num = document.createElement('span');
      num.className = 'mrw-step-num';
      num.textContent = `#${item.sequence}`;
      left.appendChild(num);

      const pill = document.createElement('span');
      const pillInfo = getStatusLabel(item);
      const isCompactValid = item.status === 'correct' && item.stepKind !== 'goal_match';
      pill.className = `mrw-status-pill ${pillInfo.cls}${isCompactValid ? ' is-compact' : ''}`;
      pill.textContent = isCompactValid ? '✓' : pillInfo.label;
      fbText = item.feedback?.message
        ? item.feedback.detail
          ? `${item.feedback.message} (${item.feedback.detail})`
          : item.feedback.message
        : '';
      if (fbText) {
        pill.title = fbText.replace(/\$/g, '');
      } else if (isCompactValid) {
        pill.title = pillInfo.label.replace(/^✓\s*/, '');
      }
      left.appendChild(pill);
    }
    top.appendChild(left);

    const actions = document.createElement('div');
    actions.className = 'mrw-step-actions';

    if (!isReadonly) {
      if (total > 1) {
        const handle = document.createElement('button');
        handle.type = 'button';
        handle.className = 'mrw-action-icon-btn mrw-drag-handle';
        handle.title = 'Arraste para reordenar';
        handle.setAttribute('aria-label', 'Arrastar para reordenar (ou use as setas para cima e para baixo)');
        handle.innerHTML =
          '<svg viewBox="0 0 24 24" fill="currentColor" stroke="none" aria-hidden="true"><circle cx="9" cy="6" r="1.6"/><circle cx="15" cy="6" r="1.6"/><circle cx="9" cy="12" r="1.6"/><circle cx="15" cy="12" r="1.6"/><circle cx="9" cy="18" r="1.6"/><circle cx="15" cy="18" r="1.6"/></svg>';
        this.attachDragHandle(handle, item.id, index, total);
        // No canto esquerdo do card, antes do numero da formula
        left.insertBefore(handle, left.firstChild);
      }

      if (depth > 0) {
        const outdentBtn = document.createElement('button');
        outdentBtn.type = 'button';
        outdentBtn.className = 'mrw-action-icon-btn';
        outdentBtn.title = 'Diminuir nível (subir escopo)';
        outdentBtn.setAttribute('aria-label', 'Diminuir nível');
        outdentBtn.innerHTML =
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg>';
        outdentBtn.addEventListener('click', () => {
          void this.setAssertionDepth(item.id, depth - 1);
        });
        actions.appendChild(outdentBtn);
      }

      if (depth < 3) {
        const indentBtn = document.createElement('button');
        indentBtn.type = 'button';
        indentBtn.className = 'mrw-action-icon-btn';
        indentBtn.title = 'Aumentar nível (subbloco aninhado)';
        indentBtn.setAttribute('aria-label', 'Aumentar nível');
        indentBtn.innerHTML =
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>';
        indentBtn.addEventListener('click', () => {
          void this.setAssertionDepth(item.id, depth + 1);
        });
        actions.appendChild(indentBtn);
      }

      const editBtn = document.createElement('button');
      editBtn.type = 'button';
      editBtn.className = 'mrw-action-icon-btn';
      editBtn.title = 'Editar etapa';
      editBtn.setAttribute('aria-label', 'Editar etapa');
      editBtn.innerHTML =
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 1 1 3 3L7 19l-4 1 1-4Z"/></svg>';
      editBtn.addEventListener('click', () => {
        this.startEditingAssertion(item);
      });
      actions.appendChild(editBtn);

      const delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.className = 'mrw-action-icon-btn is-danger';
      delBtn.title = 'Remover etapa';
      delBtn.setAttribute('aria-label', 'Remover etapa');
      delBtn.innerHTML =
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/></svg>';
      delBtn.addEventListener('click', () => {
        void this.removeAssertion(item.id);
      });
      actions.appendChild(delBtn);
    }

    top.appendChild(actions);
    row.appendChild(top);

    if (!isNote) {
      const formulaWrap = document.createElement('div');
      formulaWrap.className = 'mrw-step-formula';
      formulaWrap.appendChild(this.createStaticMath(item.latex, 'mrw-static-math'));
      row.appendChild(formulaWrap);
    }

    const hideFeedbackBelow = item.status === 'correct' && item.feedback?.severity !== 'info';
    if (fbText && !hideFeedbackBelow) {
      const fb = document.createElement('div');
      fb.className = `mrw-feedback${
        item.status === 'incorrect' || item.status === 'invalid_syntax'
          ? ' is-error'
          : item.status === 'correct'
            ? ' is-success'
            : ''
      }`;
      this.appendRichMathText(fb, fbText);
      row.appendChild(fb);
    }

    // Progressive hints
    const hints = item.feedback?.hints ?? [];
    if (hints.length > 0 && item.status === 'incorrect') {
      const shownCount = item.hintLevel ?? 0;
      if (shownCount > 0) {
        const hintsWrap = document.createElement('div');
        hintsWrap.className = 'mrw-hints';
        for (let i = 0; i < Math.min(shownCount, hints.length); i++) {
          const hBox = document.createElement('div');
          hBox.className = 'mrw-hint-box';
          this.appendRichMathText(hBox, `Dica ${i + 1}: ${hints[i]}`);
          hintsWrap.appendChild(hBox);
        }
        row.appendChild(hintsWrap);
      }

      if (shownCount < hints.length) {
        const hintBtn = document.createElement('button');
        hintBtn.type = 'button';
        hintBtn.className = 'mrw-icon-btn';
        hintBtn.style.alignSelf = 'flex-start';
        hintBtn.textContent = shownCount === 0 ? 'Pedir dica' : 'Próxima dica';
        hintBtn.addEventListener('click', () => {
          this.core.revealNextHint(item.id);
          this.render();
        });
        row.appendChild(hintBtn);
      }
    }

    return row;
  }

  private attachDragHandle(handle: HTMLButtonElement, id: string, index: number, total: number): void {
    handle.addEventListener('keydown', (ev) => {
      if (ev.key === 'ArrowUp' && index > 0) {
        ev.preventDefault();
        void this.moveAssertion(id, 'up');
      } else if (ev.key === 'ArrowDown' && index < total - 1) {
        ev.preventDefault();
        void this.moveAssertion(id, 'down');
      }
    });
    handle.addEventListener('pointerdown', (ev) => {
      if (ev.pointerType === 'mouse' && ev.button !== 0) return;
      this.beginDrag(ev, handle, id, index, total);
    });
  }

  private findScrollParent(start: HTMLElement): HTMLElement | null {
    let node: Node | null = start;
    while (node) {
      let next: Node | null = (node as HTMLElement).parentElement;
      if (!next) {
        const root = node.getRootNode();
        next = root instanceof ShadowRoot ? root.host : null;
      }
      if (!next || !(next instanceof HTMLElement)) return null;
      const oy = getComputedStyle(next).overflowY;
      if ((oy === 'auto' || oy === 'scroll') && next.scrollHeight > next.clientHeight) return next;
      node = next;
    }
    return null;
  }

  /** Arrastar e soltar (mouse e toque) para reordenar etapas pelo icone de arrastar. */
  private beginDrag(ev: PointerEvent, handle: HTMLElement, id: string, from: number, total: number): void {
    const history = handle.closest('.mrw-history') as HTMLElement | null;
    if (!history) return;
    const rows = Array.from(history.querySelectorAll<HTMLElement>(':scope > .mrw-step-row[data-step-index]')).sort(
      (a, b) => Number(a.dataset.stepIndex) - Number(b.dataset.stepIndex)
    );
    // Com um editor inline aberto a lista nao esta completa: nao arrasta
    if (rows.length !== total || total < 2) return;

    ev.preventDefault();
    const dragged = rows[from];
    const rects = rows.map((r) => r.getBoundingClientRect());
    const seam = Math.max(0, rects[1].top - rects[0].bottom);
    const shift = rects[from].height + seam;
    const scroller = this.findScrollParent(history);
    const startScroll = scroller ? scroller.scrollTop : 0;
    const startY = ev.clientY;
    const pointerId = ev.pointerId;
    let lastY = startY;
    let active = false;
    let to = from;
    let raf = 0;

    const update = () => {
      const scrolled = scroller ? scroller.scrollTop - startScroll : 0;
      const dy = lastY - startY + scrolled;
      if (!active) {
        if (Math.abs(dy) < 4) return;
        active = true;
        dragged.classList.add('is-dragging');
        history.classList.add('is-sorting');
      }
      dragged.style.transform = `translateY(${dy}px)`;
      const center = rects[from].top + rects[from].height / 2 + dy;
      let count = 0;
      rects.forEach((r, i) => {
        if (i !== from && r.top + r.height / 2 < center) count++;
      });
      to = count;
      rows.forEach((r, i) => {
        if (i === from) return;
        let ty = 0;
        if (from < to && i > from && i <= to) ty = -shift;
        else if (from > to && i >= to && i < from) ty = shift;
        r.style.transform = ty ? `translateY(${ty}px)` : '';
      });
    };

    const loop = () => {
      if (active && scroller) {
        const box = scroller.getBoundingClientRect();
        if (lastY < box.top + 44) scroller.scrollTop -= 10;
        else if (lastY > box.bottom - 44) scroller.scrollTop += 10;
      }
      update();
      raf = requestAnimationFrame(loop);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerId !== pointerId) return;
      lastY = e.clientY;
      if (active) e.preventDefault();
    };

    const finish = (e: PointerEvent, cancelled: boolean) => {
      if (e.pointerId !== pointerId) return;
      cancelAnimationFrame(raf);
      handle.removeEventListener('pointermove', onMove);
      handle.removeEventListener('pointerup', onUp);
      handle.removeEventListener('pointercancel', onCancel);
      try {
        handle.releasePointerCapture(pointerId);
      } catch {
        // pointer already released
      }
      rows.forEach((r) => {
        r.style.transform = '';
      });
      dragged.classList.remove('is-dragging');
      history.classList.remove('is-sorting');
      if (active && !cancelled && to !== from) {
        void this.moveAssertionTo(id, to);
      }
    };
    const onUp = (e: PointerEvent) => finish(e, false);
    const onCancel = (e: PointerEvent) => finish(e, true);

    try {
      handle.setPointerCapture(pointerId);
    } catch {
      // ignore
    }
    handle.addEventListener('pointermove', onMove);
    handle.addEventListener('pointerup', onUp);
    handle.addEventListener('pointercancel', onCancel);
    raf = requestAnimationFrame(loop);
  }

  private renderInsertZone(index: number): HTMLElement {
    const zone = document.createElement('div');
    zone.className = 'mrw-insert-zone';
    zone.dataset.insertIndex = String(index);

    const line = document.createElement('div');
    line.className = 'mrw-insert-line';
    line.setAttribute('aria-hidden', 'true');

    const actions = document.createElement('div');
    actions.className = 'mrw-insert-actions';

    const addMathBtn = document.createElement('button');
    addMathBtn.type = 'button';
    addMathBtn.className = 'mrw-insert-btn';
    addMathBtn.dataset.insertMath = String(index);
    addMathBtn.textContent = '+ fórmula';
    addMathBtn.title = 'Inserir fórmula aqui';
    addMathBtn.addEventListener('click', () => {
      this.startInsertingAt(index, 'math');
    });

    const addNoteBtn = document.createElement('button');
    addNoteBtn.type = 'button';
    addNoteBtn.className = 'mrw-insert-btn';
    addNoteBtn.dataset.insertNote = String(index);
    addNoteBtn.textContent = '+ nota';
    addNoteBtn.title = 'Inserir subtítulo ou nota aqui';
    addNoteBtn.addEventListener('click', () => {
      this.startInsertingAt(index, 'note');
    });

    actions.append(addMathBtn, addNoteBtn);
    zone.append(line, actions);
    return zone;
  }

  private renderSymbolBar(exercise: MathExercise, assertions: MathAssertion[]): HTMLElement | null {
    const symbols = this.collectUsedSymbols(exercise, assertions);
    if (symbols.length === 0) return null;

    const barWrap = document.createElement('div');
    barWrap.className = 'mrw-symbol-bar-wrap';

    const prevBtn = document.createElement('button');
    prevBtn.type = 'button';
    prevBtn.className = 'mrw-symbol-nav';
    prevBtn.textContent = '‹';
    prevBtn.title = 'Símbolos anteriores';
    prevBtn.setAttribute('aria-label', 'Rolar símbolos para a esquerda');
    prevBtn.hidden = true;

    const bar = document.createElement('div');
    bar.className = 'mrw-symbol-bar';
    bar.setAttribute('aria-label', 'Símbolos e variáveis usados');

    const nextBtn = document.createElement('button');
    nextBtn.type = 'button';
    nextBtn.className = 'mrw-symbol-nav';
    nextBtn.textContent = '›';
    nextBtn.title = 'Próximos símbolos';
    nextBtn.setAttribute('aria-label', 'Rolar símbolos para a direita');
    nextBtn.hidden = true;

    for (const sym of symbols) {
      const chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'mrw-symbol-chip';
      chip.title = `Inserir ${sym}`;
      chip.setAttribute('aria-label', `Inserir ${sym}`);
      const symEl = this.createStaticMath(sym, 'mrw-static-math');
      symEl.setAttribute('tabindex', '-1');
      symEl.setAttribute('aria-hidden', 'true');
      (symEl as HTMLElement & { inert?: boolean }).inert = true;
      symEl.style.pointerEvents = 'none';
      const cover = document.createElement('span');
      cover.className = 'mrw-chip-cover';
      cover.setAttribute('aria-hidden', 'true');
      chip.append(symEl, cover);
      chip.addEventListener('pointerdown', (e) => e.preventDefault());
      chip.addEventListener('mousedown', (e) => e.preventDefault());
      chip.addEventListener('click', (e) => {
        e.preventDefault();
        if (!this.mathInput) return;
        const before = this.mathInput.value || '';
        if (typeof this.mathInput.focus === 'function') {
          this.mathInput.focus();
        }
        let inserted = false;
        if (typeof this.mathInput.insert === 'function') {
          inserted = Boolean(
            this.mathInput.insert(sym, { focus: true, selectionMode: 'after' })
          );
        }
        const after = this.mathInput.value || '';
        if (!inserted && after === before) {
          this.mathInput.value = `${before}${sym}`;
          if (typeof this.mathInput.focus === 'function') {
            this.mathInput.focus();
          }
        }
        this.draftValue = this.mathInput.value ?? '';
        this.updateLiveTextWarning(this.mathInput);
      });
      bar.appendChild(chip);
    }

    const updateNavState = () => {
      const hasOverflow = bar.scrollWidth > bar.clientWidth + 2;
      prevBtn.hidden = !hasOverflow;
      nextBtn.hidden = !hasOverflow;
      if (hasOverflow) {
        prevBtn.disabled = bar.scrollLeft <= 1;
        nextBtn.disabled = bar.scrollLeft + bar.clientWidth >= bar.scrollWidth - 1;
      }
    };

    prevBtn.addEventListener('mousedown', (e) => e.preventDefault());
    nextBtn.addEventListener('mousedown', (e) => e.preventDefault());
    prevBtn.addEventListener('click', () => {
      if (typeof bar.scrollBy === 'function') {
        bar.scrollBy({ left: -140, behavior: 'smooth' });
      } else {
        bar.scrollLeft = Math.max(0, bar.scrollLeft - 140);
      }
    });
    nextBtn.addEventListener('click', () => {
      if (typeof bar.scrollBy === 'function') {
        bar.scrollBy({ left: 140, behavior: 'smooth' });
      } else {
        bar.scrollLeft += 140;
      }
    });
    bar.addEventListener('scroll', updateNavState, { passive: true });
    if (typeof ResizeObserver === 'function') {
      const ro = new ResizeObserver(updateNavState);
      ro.observe(bar);
    }
    if (typeof requestAnimationFrame === 'function') {
      requestAnimationFrame(updateNavState);
    }

    barWrap.append(prevBtn, bar, nextBtn);
    return barWrap;
  }

  private renderInlineEditor(opts: {
    mode: 'edit' | 'insert';
    kind: 'math' | 'note';
    item?: MathAssertion;
    insertIndex?: number;
    depth: number;
    exercise: MathExercise;
    assertions: MathAssertion[];
  }): HTMLElement {
    const { mode, kind, item, depth, exercise, assertions } = opts;
    const box = document.createElement('div');
    box.className = `mrw-step-row is-editing${depth > 0 ? ' is-nested' : ''}`;
    if (depth > 0) {
      box.style.setProperty('--mrw-depth', String(depth));
    }

    const headerRow = document.createElement('div');
    headerRow.className = 'mrw-inline-editor-header';

    const label = document.createElement('span');
    label.className = 'mrw-inline-editor-label';
    label.textContent =
      mode === 'edit'
        ? kind === 'note'
          ? 'Editando subtítulo'
          : `Editando etapa #${item?.sequence ?? ''}`
        : kind === 'note'
          ? 'Novo subtítulo / nota'
          : 'Nova fórmula';
    headerRow.appendChild(label);

    const hint = document.createElement('span');
    hint.className = 'mrw-inline-editor-hint';
    hint.textContent = 'Enter salva · Esc cancela';
    headerRow.appendChild(hint);

    box.appendChild(headerRow);

    if (kind === 'math') {
      const symbolBar = this.renderSymbolBar(exercise, assertions);
      if (symbolBar) {
        box.appendChild(symbolBar);
      }
    }

    const row = document.createElement('div');
    row.className = 'mrw-editor-row';

    if (mode === 'insert') {
      const modeToggle = document.createElement('button');
      modeToggle.type = 'button';
      modeToggle.className = `mrw-mode-toggle${kind === 'note' ? ' is-active' : ''}`;
      modeToggle.textContent = kind === 'note' ? '¶' : 'fx';
      modeToggle.title =
        kind === 'note'
          ? 'Modo Título/Comentário ativo (clique para voltar para Fórmula)'
          : 'Modo Fórmula ativo (clique para adicionar Título/Comentário de seção)';
      modeToggle.setAttribute('aria-label', modeToggle.title);
      modeToggle.addEventListener('click', () => {
        this.inputKind = kind === 'math' ? 'note' : 'math';
        this.editorError = null;
        this.render();
        this.focusActiveInlineInput();
      });
      row.appendChild(modeToggle);
    }

    if (kind === 'note') {
      const noteIn = document.createElement('input');
      noteIn.type = 'text';
      noteIn.className = 'mrw-note-input';
      noteIn.placeholder = 'Título de seção ou comentário (Enter para salvar)...';
      noteIn.value = this.draftValue;
      noteIn.addEventListener('input', () => {
        this.draftValue = noteIn.value;
      });
      noteIn.addEventListener('keydown', (e: KeyboardEvent) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          void this.handleSubmitFromEditor();
        } else if (e.key === 'Escape') {
          e.preventDefault();
          this.cancelInlineEditor();
        }
      });
      this.noteInput = noteIn;
      this.mathInput = null;
      row.appendChild(noteIn);
    } else {
      const mf = (typeof MathfieldElement === 'function'
        ? new MathfieldElement()
        : document.createElement('math-field')) as MathfieldElement;
      configureMathfieldSandbox(mf, false);
      mf.className = 'mrw-math-input';
      mf.setAttribute('aria-label', 'Editor de expressão matemática');
      if ('defaultMode' in mf) {
        mf.defaultMode = 'math';
      }
      mf.value = this.draftValue;
      mf.addEventListener('mode-change', () => {
        if (mf.mode === 'text') {
          mf.mode = 'math';
          this.announce('Modo matemático mantido para evitar texto comum.');
        }
      });
      mf.addEventListener('input', () => {
        const normalizedSup = normalizeExponentInput(mf.value ?? '');
        if (normalizedSup !== (mf.value ?? '')) {
          mf.value = normalizedSup;
        }
        this.draftValue = mf.value ?? '';
        this.updateLiveTextWarning(mf);
      });
      mf.addEventListener('keydown', (e: KeyboardEvent) => {
        if (e.key === 'Enter' && !e.shiftKey) {
          e.preventDefault();
          void this.handleSubmitFromEditor();
        } else if (e.key === 'Escape') {
          e.preventDefault();
          this.cancelInlineEditor();
        }
      });
      this.mathInput = mf;
      this.noteInput = null;
      row.appendChild(mf);
    }

    const submitBtn = document.createElement('button');
    submitBtn.type = 'button';
    submitBtn.className = 'mrw-btn mrw-btn-primary mrw-btn-sm';
    submitBtn.textContent =
      mode === 'edit'
        ? 'Salvar'
        : kind === 'note'
          ? 'Adicionar nota'
          : 'Validar etapa';
    submitBtn.addEventListener('click', () => {
      void this.handleSubmitFromEditor();
    });
    row.appendChild(submitBtn);

    const cancelBtn = document.createElement('button');
    cancelBtn.type = 'button';
    cancelBtn.className = 'mrw-btn mrw-btn-sm mrw-cancel-inline-btn';
    cancelBtn.textContent = 'Cancelar';
    cancelBtn.addEventListener('click', () => {
      this.cancelInlineEditor();
    });
    row.appendChild(cancelBtn);

    box.appendChild(row);

    const liveWarn = document.createElement('div');
    liveWarn.className = 'mrw-editor-warning';
    liveWarn.setAttribute('role', 'status');
    liveWarn.hidden = true;
    this.liveWarningEl = liveWarn;
    box.appendChild(liveWarn);
    if (this.mathInput) {
      this.updateLiveTextWarning(this.mathInput);
    }

    if (this.editorError) {
      const errDiv = document.createElement('div');
      errDiv.className = 'mrw-editor-error';
      errDiv.setAttribute('role', 'alert');
      errDiv.textContent = this.editorError;
      box.appendChild(errDiv);
    }

    return box;
  }

  private updateLiveTextWarning(mf: MathfieldElement): void {
    const warnEl = this.liveWarningEl;
    if (!warnEl) return;

    const segments = detectNonMathTextSegments(mf.value ?? '');
    if (segments.length === 0) {
      mf.classList.remove('has-text-warning');
      warnEl.hidden = true;
      warnEl.innerHTML = '';
      return;
    }

    mf.classList.add('has-text-warning');
    warnEl.hidden = false;
    warnEl.innerHTML = '';

    const preview = segments[0].slice(0, 40);
    const textSpan = document.createElement('span');
    textSpan.className = 'mrw-editor-warning-text';
    textSpan.textContent = `⚠ Trecho em texto comum detectado ("${preview}"). Expoentes e operadores precisam ficar em modo fórmula.`;
    warnEl.appendChild(textSpan);

    const fixBtn = document.createElement('button');
    fixBtn.type = 'button';
    fixBtn.className = 'mrw-editor-warning-btn';
    fixBtn.textContent = 'Converter para fórmula';
    fixBtn.addEventListener('click', () => {
      mf.value = convertNonMathTextToFormula(mf.value ?? '');
      this.draftValue = mf.value ?? '';
      this.editorError = null;
      this.updateLiveTextWarning(mf);
      mf.focus();
    });
    warnEl.appendChild(fixBtn);
  }

  private collectUsedSymbols(
    exercise: MathExercise,
    assertions: MathAssertion[]
  ): string[] {
    const seen = new Map<string, string>(); // compactKey -> displayLatex
    const add = (latex: string) => {
      const clean = latex.trim();
      if (!clean) return;
      const key = clean
        .replace(/\\left\s*/g, '')
        .replace(/\\right\s*/g, '')
        .replace(/[\s{}]+/g, '');
      if (!seen.has(key)) seen.set(key, clean);
    };

    const extractFromExpr = (expr: string) => {
      // Decorators like \hat{y}, \bar{x}, \tilde{y}, \vec{v}
      for (const m of expr.matchAll(/\\(?:hat|widehat|bar|overline|tilde|widetilde|vec|overrightarrow)\s*\{\s*[a-zA-Z][a-zA-Z0-9]*\s*\}/g)) {
        add(m[0]);
      }
      // Unicode accented letters
      for (const m of expr.matchAll(/[ŷx̄ȳỹ]/g)) {
        add(m[0]);
      }
      // Greek letters with optional 1-char subscript
      for (const m of expr.matchAll(/\\(?:alpha|beta|gamma|delta|epsilon|zeta|eta|theta|lambda|mu|nu|xi|rho|sigma|tau|phi|chi|psi|omega|Delta|Theta|Lambda|Sigma|Omega)(?:\s*_\s*(?:\{[a-zA-Z0-9]\}|[a-zA-Z0-9]))?/g)) {
        add(m[0]);
      }
      // Unicode Greek
      for (const m of expr.matchAll(/[αβγδεζηθλμνξρστφχψωΔΘΛΣΩ]/g)) {
        add(m[0]);
      }
      // Subscripted Latin variables like w_0, w_{1}
      for (const m of expr.matchAll(/\b[a-zA-Z]\s*_\s*(?:\{[a-zA-Z0-9]+\}|[a-zA-Z0-9])/g)) {
        add(m[0]);
      }
      // Layer indices like z^{(1)}, a^{[2]}
      for (const m of expr.matchAll(/\b[a-zA-Z]\s*\^\s*\{\s*(?:\([a-zA-Z0-9]+\)|\[[a-zA-Z0-9]+\])\s*\}/g)) {
        add(m[0]);
      }
    };

    for (const def of exercise.definitions ?? []) {
      const eq = splitTopLevelEquality(def.expression);
      if (eq) {
        add(eq.lhs);
        extractFromExpr(eq.rhs);
      }
    }

    for (const item of assertions) {
      // Notas/subtitulos sao texto livre, nao fonte de simbolos
      if (item.kind === 'note' || item.status === 'invalid_syntax') continue;
      const eq = splitTopLevelEquality(item.latex);
      if (eq) {
        const lhs = eq.lhs.trim();
        // Add declared/evaluated LHS heads (e.g. w_0, η, ŷ, L(w), L'(w), \frac{dL}{dw})
        if (lhs.length <= 28) add(lhs);
        extractFromExpr(eq.rhs);
      } else {
        extractFromExpr(item.latex);
      }
    }

    // Also include simple single-letter variables declared in assertions (x, y, w, u, a...)
    for (const item of assertions) {
      if (item.kind === 'note' || item.status === 'invalid_syntax') continue;
      const eq = splitTopLevelEquality(item.latex);
      if (eq) {
        const lhs = eq.lhs.trim();
        if (/^[a-zA-Z]$/.test(lhs) && lhs !== 'e') add(lhs);
      }
    }

    return Array.from(seen.values()).slice(0, 18);
  }

  private createStaticMath(latex: string, cls: string): HTMLElement {
    const mf = (typeof MathfieldElement === 'function'
      ? new MathfieldElement()
      : document.createElement('math-field')) as MathfieldElement;
    configureMathfieldSandbox(mf, true);
    mf.className = cls;
    mf.setAttribute('read-only', '');
    try {
      mf.value = latex;
    } catch {
      mf.textContent = latex;
    }
    return mf;
  }

  private appendRichMathText(container: HTMLElement, text: string): void {
    const parts = text.split(/\$([^$]+)\$/g);
    for (let i = 0; i < parts.length; i++) {
      if (i % 2 === 0) {
        if (parts[i]) container.appendChild(document.createTextNode(parts[i]));
      } else {
        container.appendChild(this.createStaticMath(parts[i], 'mrw-inline-math'));
      }
    }
  }
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function normalizeExponentInput(latex: string): string {
  const supMap: Record<string, string> = {
    '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4',
    '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9',
  };
  return latex
    .replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]+/g, (m) => `^{${m.split('').map((c) => supMap[c] ?? c).join('')}}`)
    .replace(/\\text\{\^\}\s*([0-9a-zA-Z])/g, '^{$1}')
    .replace(/\\textasciicircum\s*([0-9a-zA-Z])/g, '^{$1}');
}

function configureMathfieldSandbox(mf: MathfieldElement, isStatic: boolean): void {
  const isOpaqueOrigin =
    typeof window !== 'undefined' &&
    (!window.origin || window.origin === 'null');
  const mfAny = mf as unknown as {
    virtualKeyboardTargetOrigin?: string;
    mathVirtualKeyboardPolicy?: string;
  };
  if (isStatic) {
    mfAny.mathVirtualKeyboardPolicy = 'manual';
  } else if (isOpaqueOrigin) {
    mfAny.mathVirtualKeyboardPolicy = 'sandboxed';
  }
  if (isOpaqueOrigin) {
    mfAny.virtualKeyboardTargetOrigin = '*';
  }
}

function getStatusLabel(item: MathAssertion): { label: string; cls: string } {
  if (item.status === 'correct') {
    return item.stepKind === 'goal_match'
      ? { label: '✓ Meta concluída', cls: 'is-goal' }
      : { label: '✓ Passo válido', cls: 'is-intermediate' };
  }
  if (item.status === 'incorrect') {
    return item.stepKind === 'contradiction'
      ? { label: '✕ Contradição', cls: 'is-error' }
      : { label: '✕ Incorreta', cls: 'is-error' };
  }
  if (item.status === 'invalid_syntax') {
    return { label: '✕ Erro de sintaxe', cls: 'is-error' };
  }
  if (item.status === 'incomplete') {
    return { label: '! Incompleta', cls: 'is-warn' };
  }
  if (item.status === 'unverified' && item.feedback?.severity === 'warning') {
    return { label: '? Não verificada', cls: 'is-warn' };
  }
  if (item.status === 'unverified') {
    return { label: '• Registrada', cls: 'is-intermediate' };
  }
  return { label: '… Validando', cls: 'is-warn' };
}

export function registerMathReasoningWorkspace(tagName = 'math-reasoning-workspace'): void {
  if (typeof customElements !== 'undefined' && !customElements.get(tagName)) {
    customElements.define(tagName, MathReasoningWorkspaceElement);
  }
}

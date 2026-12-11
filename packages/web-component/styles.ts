export const WORKSPACE_STYLES = `
:host {
  --mrw-bg: #ffffff;
  --mrw-surface: #ffffff;
  --mrw-surface-alt: #f8fafc;
  --mrw-text: #0f172a;
  --mrw-text-body: #334155;
  --mrw-muted: #64748b;
  --mrw-accent: #2563eb;
  --mrw-accent-soft: #eff6ff;
  --mrw-border: #e2e8f0;
  --mrw-border-strong: #cbd5e1;
  --mrw-success: #15803d;
  --mrw-success-bg: rgba(21, 128, 61, 0.1);
  --mrw-danger: #b91c1c;
  --mrw-danger-bg: rgba(185, 28, 28, 0.1);
  --mrw-warn: #b45309;
  --mrw-warn-bg: rgba(180, 83, 9, 0.1);
  --mrw-info: #0369a1;
  --mrw-info-bg: rgba(3, 105, 161, 0.1);
  --mrw-radius: 12px;
  --mrw-font: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Inter, sans-serif;

  display: block;
  font-family: var(--mrw-font);
  color: var(--mrw-text);
  box-sizing: border-box;
}

:host([theme="dark"]) {
  --mrw-bg: #0f172a;
  --mrw-surface: #162033;
  --mrw-surface-alt: #1e293b;
  --mrw-text: #f1f5f9;
  --mrw-text-body: #cbd5e1;
  --mrw-muted: #94a3b8;
  --mrw-accent: #38bdf8;
  --mrw-accent-soft: rgba(56, 189, 248, 0.14);
  --mrw-border: #26334a;
  --mrw-border-strong: #334155;
  --mrw-success: #22c55e;
  --mrw-success-bg: rgba(34, 197, 94, 0.14);
  --mrw-danger: #f87171;
  --mrw-danger-bg: rgba(248, 113, 113, 0.14);
  --mrw-warn: #fbbf24;
  --mrw-warn-bg: rgba(251, 191, 36, 0.14);
  --mrw-info: #38bdf8;
  --mrw-info-bg: rgba(56, 189, 248, 0.14);
}

*, *::before, *::after {
  box-sizing: border-box;
}

.mrw-shell {
  background: var(--mrw-surface);
  border: 1px solid var(--mrw-border);
  border-radius: var(--mrw-radius);
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.mrw-shell.is-scratchpad {
  padding: 12px;
  gap: 10px;
}

.mrw-header {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.mrw-title {
  margin: 0;
  font-size: 1rem;
  font-weight: 700;
  color: var(--mrw-text);
}

.mrw-title-input {
  flex: 1;
  min-width: 0;
  padding: 2px 6px;
  border: 1px solid transparent;
  border-radius: 6px;
  background: transparent;
  font-family: inherit;
}

.mrw-title-input::placeholder {
  color: var(--mrw-text-muted, #94a3b8);
  font-weight: 600;
}

.mrw-title-input:hover,
.mrw-title-input:focus {
  border-color: var(--mrw-border, #cbd5e1);
  outline: none;
}

.mrw-badges {
  display: flex;
  align-items: center;
  gap: 6px;
}

.mrw-badge {
  display: inline-flex;
  align-items: center;
  padding: 2px 9px;
  border-radius: 999px;
  font-size: 0.72rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  background: var(--mrw-accent-soft);
  color: var(--mrw-accent);
  border: 1px solid color-mix(in srgb, var(--mrw-accent) 25%, transparent);
}

.mrw-statement {
  font-size: 0.94rem;
  line-height: 1.6;
  color: var(--mrw-text-body);
}

.mrw-definitions, .mrw-goals {
  background: var(--mrw-surface-alt);
  border: 1px solid var(--mrw-border);
  border-radius: 10px;
  padding: 10px 12px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.mrw-section-label {
  font-size: 0.72rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--mrw-muted);
  margin: 0;
}

.mrw-def-list {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.mrw-def-chip {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 10px;
  border-radius: 8px;
  background: var(--mrw-surface);
  border: 1px solid var(--mrw-border);
  overflow-x: auto;
  max-width: 100%;
}

.mrw-goal-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.mrw-goal-item {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.85rem;
  color: var(--mrw-text-body);
}

.mrw-goal-item.is-done {
  color: var(--mrw-success);
  font-weight: 600;
}

.mrw-goal-icon {
  width: 18px;
  height: 18px;
  border-radius: 50%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 0.72rem;
  font-weight: 700;
  border: 1px solid var(--mrw-border-strong);
  flex-shrink: 0;
}

.mrw-goal-item.is-done .mrw-goal-icon {
  background: var(--mrw-success-bg);
  border-color: var(--mrw-success);
  color: var(--mrw-success);
}

.mrw-history {
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.mrw-empty {
  font-size: 0.82rem;
  color: var(--mrw-muted);
  font-style: italic;
  padding: 6px 2px;
}

.mrw-empty.is-clickable {
  cursor: pointer;
  padding: 10px 12px;
  border: 1px dashed var(--mrw-border-strong);
  border-radius: 8px;
  transition: border-color 0.15s ease, background-color 0.15s ease;
}

.mrw-empty.is-clickable:hover {
  border-color: var(--mrw-accent);
  background: var(--mrw-accent-soft);
}

.mrw-step-row {
  display: flex;
  flex-direction: column;
  gap: 3px;
  padding: 7px 10px;
  border-radius: 8px;
  border: 1px solid var(--mrw-border);
  background: var(--mrw-surface);
  transition: border-color 0.15s ease;
}

.mrw-step-row.status-correct {
  border-left: 4px solid var(--mrw-success);
}

.mrw-step-row.status-incorrect,
.mrw-step-row.status-invalid_syntax {
  border-left: 4px solid var(--mrw-danger);
}

.mrw-step-row.status-unverified {
  border-left: 4px solid var(--mrw-info);
}

.mrw-step-row.status-incomplete {
  border-left: 4px solid var(--mrw-warn);
}

.mrw-step-row.is-stale {
  opacity: 0.65;
}

.mrw-step-row.is-editable {
  cursor: pointer;
}

.mrw-step-row.is-editable:hover {
  border-color: var(--mrw-accent);
  background: color-mix(in srgb, var(--mrw-accent) 4%, var(--mrw-surface));
}

.mrw-step-row.is-editing {
  border: 2px solid var(--mrw-accent);
  background: var(--mrw-surface-alt);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--mrw-accent) 16%, transparent);
  padding: 10px 12px;
  gap: 8px;
}

.mrw-inline-editor-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  flex-wrap: wrap;
}

.mrw-inline-editor-label {
  font-size: 0.74rem;
  font-weight: 700;
  color: var(--mrw-accent);
  text-transform: uppercase;
  letter-spacing: 0.04em;
}

.mrw-inline-editor-hint {
  font-size: 0.72rem;
  color: var(--mrw-muted);
}

/* A zona de insercao nao ocupa espaco: fica sobre a divisa entre dois cards. */
.mrw-insert-zone {
  position: relative;
  height: 0;
  z-index: 2;
}

/* a zona antes do primeiro card nao deve somar o gap da lista */
.mrw-history > .mrw-insert-zone:first-child {
  margin-bottom: -3px;
}

/* area de hover um pouco maior que a divisa, sem cobrir os botoes dos cards */
.mrw-insert-zone::before {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  top: -5px;
  bottom: -5px;
}

.mrw-insert-line {
  position: absolute;
  left: 0;
  right: 0;
  top: 50%;
  border-top: 1px dashed var(--mrw-border-strong);
  opacity: 0;
  transition: opacity 0.12s ease;
  pointer-events: none;
}

.mrw-insert-actions {
  position: absolute;
  top: 0;
  left: 50%;
  transform: translate(-50%, -50%);
  z-index: 1;
  display: inline-flex;
  pointer-events: none;
  align-items: center;
  gap: 6px;
  padding: 0 6px;
  background: var(--mrw-surface);
  opacity: 0;
  transition: opacity 0.12s ease;
}

.mrw-insert-zone:hover .mrw-insert-actions,
.mrw-insert-zone:focus-within .mrw-insert-actions {
  pointer-events: auto;
}

.mrw-insert-zone:hover .mrw-insert-line,
.mrw-insert-zone:hover .mrw-insert-actions,
.mrw-insert-zone:focus-within .mrw-insert-line,
.mrw-insert-zone:focus-within .mrw-insert-actions {
  opacity: 1;
}

.mrw-insert-btn {
  padding: 1px 8px;
  border-radius: 999px;
  border: 1px solid var(--mrw-border-strong);
  background: var(--mrw-surface-alt);
  color: var(--mrw-muted);
  font-size: 0.7rem;
  font-weight: 600;
  font-family: inherit;
  cursor: pointer;
  line-height: 1.4;
}

.mrw-insert-btn:hover {
  border-color: var(--mrw-accent);
  color: var(--mrw-accent);
  background: var(--mrw-accent-soft);
}

/* Botoes finais: centralizados sobre uma linha tracejada, no mesmo estilo da divisa entre cards, com mais destaque e sempre visiveis */
/* Arrastar e soltar para reordenar */
.mrw-drag-handle {
  cursor: grab;
  touch-action: none;
  user-select: none;
  -webkit-user-select: none;
}

.mrw-history.is-sorting {
  user-select: none;
  -webkit-user-select: none;
}

.mrw-history.is-sorting .mrw-step-row:not(.is-dragging) {
  transition: transform 0.15s ease;
}

.mrw-history.is-sorting .mrw-insert-zone {
  visibility: hidden;
  pointer-events: none;
}

.mrw-step-row.is-dragging {
  position: relative;
  z-index: 5;
  transition: none;
  cursor: grabbing;
  box-shadow: 0 8px 22px rgba(15, 23, 42, 0.2);
  opacity: 0.97;
}

.mrw-step-row.is-dragging .mrw-drag-handle {
  cursor: grabbing;
}

.mrw-inline-add-bar {
  position: relative;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 6px 0 2px;
}

.mrw-inline-add-bar::before {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  top: calc(50% + 2px);
  border-top: 1px dashed var(--mrw-border-strong);
  pointer-events: none;
}

.mrw-inline-add-bar .mrw-btn.mrw-add-math-btn,
.mrw-inline-add-bar .mrw-btn.mrw-add-note-btn {
  position: relative;
  z-index: 1;
  border-radius: 999px;
  padding: 3px 14px;
  font-size: 0.78rem;
  font-weight: 600;
  line-height: 1.5;
}

.mrw-inline-add-bar .mrw-btn.mrw-add-math-btn {
  background: var(--mrw-accent-soft);
  color: var(--mrw-accent);
  border: 1px solid var(--mrw-accent);
}

.mrw-inline-add-bar .mrw-btn.mrw-add-note-btn {
  background: var(--mrw-surface-alt);
  color: var(--mrw-text);
  border: 1px solid var(--mrw-border-strong);
}

.mrw-inline-add-bar .mrw-btn.mrw-add-math-btn:hover:not(:disabled) {
  background: var(--mrw-accent);
  color: #fff;
}

.mrw-inline-add-bar .mrw-btn.mrw-add-note-btn:hover:not(:disabled) {
  border-color: var(--mrw-accent);
  color: var(--mrw-accent);
  background: var(--mrw-accent-soft);
}

@media (hover: none) {
  .mrw-insert-line,
  .mrw-insert-actions {
    opacity: 1;
  }
  .mrw-insert-actions {
    pointer-events: auto;
  }
}

.mrw-step-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  flex-wrap: wrap;
}

.mrw-step-left {
  display: flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
  flex: 1;
}

.mrw-step-formula {
  width: 100%;
  min-width: 0;
  overflow-x: auto;
  padding: 2px 0;
}

.mrw-step-num {
  font-size: 0.72rem;
  font-weight: 700;
  color: var(--mrw-muted);
  min-width: 20px;
  flex-shrink: 0;
}

.mrw-status-pill {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 1px 7px;
  border-radius: 999px;
  font-size: 0.68rem;
  font-weight: 700;
  flex-shrink: 0;
}

.mrw-status-pill.is-compact {
  padding: 1px 6px;
  font-size: 0.68rem;
}

.mrw-status-pill.is-goal {
  background: var(--mrw-success-bg);
  color: var(--mrw-success);
}

.mrw-status-pill.is-intermediate {
  background: var(--mrw-info-bg);
  color: var(--mrw-info);
}

.mrw-status-pill.is-error {
  background: var(--mrw-danger-bg);
  color: var(--mrw-danger);
}

.mrw-status-pill.is-warn {
  background: var(--mrw-warn-bg);
  color: var(--mrw-warn);
}

.mrw-step-actions {
  display: flex;
  align-items: center;
  gap: 4px;
  flex-shrink: 0;
}

.mrw-icon-btn {
  border: 1px solid var(--mrw-border);
  background: var(--mrw-surface-alt);
  color: var(--mrw-text-body);
  border-radius: 7px;
  padding: 4px 8px;
  font-size: 0.74rem;
  font-weight: 600;
  cursor: pointer;
  font-family: inherit;
}

.mrw-icon-btn:hover:not(:disabled) {
  border-color: var(--mrw-accent);
  color: var(--mrw-accent);
}

.mrw-icon-btn:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

.mrw-action-icon-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 22px;
  height: 22px;
  padding: 0;
  border: 1px solid transparent;
  background: transparent;
  color: var(--mrw-muted);
  border-radius: 6px;
  cursor: pointer;
  opacity: 0.65;
  transition: opacity 0.12s ease, border-color 0.15s ease, color 0.15s ease, background-color 0.15s ease;
}

.mrw-action-icon-btn:hover {
  opacity: 1;
  background: var(--mrw-surface-alt);
  border-color: var(--mrw-border);
  color: var(--mrw-accent);
}

.mrw-action-icon-btn.is-danger:hover {
  opacity: 1;
  border-color: var(--mrw-danger);
  color: var(--mrw-danger);
  background: var(--mrw-danger-bg);
}

.mrw-action-icon-btn svg {
  width: 13px;
  height: 13px;
  pointer-events: none;
}

.mrw-feedback {
  font-size: 0.76rem;
  line-height: 1.3;
  color: var(--mrw-text-body);
}

.mrw-feedback.is-error {
  color: var(--mrw-danger);
}

.mrw-feedback.is-success {
  color: var(--mrw-success);
}

.mrw-hints {
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin-top: 2px;
}

.mrw-hint-box {
  font-size: 0.8rem;
  padding: 6px 10px;
  border-radius: 8px;
  background: var(--mrw-warn-bg);
  color: var(--mrw-text);
  border: 1px solid color-mix(in srgb, var(--mrw-warn) 30%, transparent);
}

.mrw-editor-box {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding-top: 4px;
}

.mrw-symbol-bar-wrap {
  display: flex;
  align-items: center;
  gap: 3px;
  min-width: 0;
}

.mrw-symbol-nav {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 20px;
  height: 22px;
  padding: 0;
  border-radius: 6px;
  border: 1px solid var(--mrw-border);
  background: var(--mrw-surface-alt);
  color: var(--mrw-text-muted);
  font-size: 0.9rem;
  font-weight: 700;
  line-height: 1;
  cursor: pointer;
  flex-shrink: 0;
  transition: border-color 0.15s ease, color 0.15s ease, opacity 0.15s ease;
}

.mrw-symbol-nav:hover:not(:disabled) {
  border-color: var(--mrw-accent);
  color: var(--mrw-accent);
}

.mrw-symbol-nav:disabled {
  opacity: 0.3;
  cursor: default;
}

.mrw-symbol-nav[hidden] {
  display: none;
}

.mrw-symbol-bar {
  display: flex;
  align-items: center;
  gap: 4px;
  flex: 1 1 auto;
  min-width: 0;
  overflow-x: auto;
  padding: 1px 0;
  scrollbar-width: none;
  -ms-overflow-style: none;
}

.mrw-symbol-bar::-webkit-scrollbar {
  display: none;
}

.mrw-symbol-chip {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 22px;
  padding: 1px 6px;
  border-radius: 6px;
  border: 1px solid var(--mrw-border);
  background: var(--mrw-surface-alt);
  color: var(--mrw-text);
  font-size: 0.78rem;
  line-height: 1;
  user-select: none;
  cursor: pointer;
  flex-shrink: 0;
  transition: border-color 0.15s ease, background-color 0.15s ease;
}

.mrw-symbol-chip > *,
.mrw-symbol-chip .mrw-static-math {
  font-size: 0.82rem;
  pointer-events: none !important;
  cursor: pointer !important;
}

.mrw-chip-cover {
  position: absolute;
  inset: 0;
  z-index: 2;
  cursor: pointer;
}

.mrw-symbol-chip:hover {
  border-color: var(--mrw-accent);
  background: var(--mrw-accent-soft);
}

.mrw-editor-row {
  display: flex;
  align-items: stretch;
  gap: 8px;
  flex-wrap: wrap;
}

math-field.mrw-math-input {
  flex: 1;
  min-width: 200px;
  min-height: 44px;
  padding: 6px 10px;
  border-radius: 10px;
  border: 1px solid var(--mrw-border-strong);
  background: var(--mrw-bg);
  color: var(--mrw-text);
  font-size: 1.05rem;
  --caret-color: var(--mrw-accent);
  --selection-background-color: var(--mrw-accent-soft);
}

math-field.mrw-math-input:focus-within {
  outline: 2px solid color-mix(in srgb, var(--mrw-accent) 45%, transparent);
  border-color: var(--mrw-accent);
}

math-field.mrw-math-input.has-text-warning {
  border: 2px solid var(--mrw-warn);
  background: var(--mrw-warn-bg);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--mrw-warn) 22%, transparent);
}

.mrw-editor-warning {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 9px 12px;
  border-radius: 8px;
  border: 1px solid color-mix(in srgb, var(--mrw-warn) 45%, transparent);
  border-left: 4px solid var(--mrw-warn);
  background: var(--mrw-warn-bg);
  color: var(--mrw-text);
  font-size: 0.82rem;
  line-height: 1.45;
}

.mrw-editor-warning[hidden] {
  display: none;
}

.mrw-editor-warning-text {
  flex: 1;
  min-width: 200px;
}

.mrw-editor-warning-btn {
  padding: 5px 10px;
  border-radius: 7px;
  border: 1px solid var(--mrw-warn);
  background: var(--mrw-surface);
  color: var(--mrw-warn);
  font-size: 0.78rem;
  font-weight: 700;
  cursor: pointer;
  font-family: inherit;
  flex-shrink: 0;
}

.mrw-editor-warning-btn:hover {
  background: var(--mrw-warn);
  color: #ffffff;
}

math-field.mrw-inline-math,
math-field.mrw-static-math {
  display: inline-block;
  vertical-align: middle;
  background: transparent;
  border: none;
  padding: 0 2px;
  color: inherit;
  font-size: 1em;
  pointer-events: none;
}

.mrw-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  min-height: 40px;
  padding: 0 14px;
  border-radius: 10px;
  border: 1px solid var(--mrw-border-strong);
  background: var(--mrw-surface-alt);
  color: var(--mrw-text);
  font-size: 0.85rem;
  font-weight: 600;
  cursor: pointer;
  font-family: inherit;
}

.mrw-btn-sm {
  min-height: 32px;
  padding: 0 11px;
  border-radius: 8px;
  font-size: 0.78rem;
}

.mrw-btn:hover:not(:disabled) {
  border-color: var(--mrw-accent);
}

.mrw-btn-primary {
  background: var(--mrw-accent);
  border-color: var(--mrw-accent);
  color: #ffffff;
}

:host([theme="dark"]) .mrw-btn-primary {
  color: #0f172a;
}

.mrw-btn-primary:hover:not(:disabled) {
  filter: brightness(1.06);
}

.mrw-step-row.is-note {
  border-left-width: 4px;
  border-left-color: var(--mrw-accent);
  background: color-mix(in srgb, var(--mrw-accent) 7%, var(--mrw-surface));
  padding: 6px 10px;
}

.mrw-note-title {
  font-size: 0.88rem;
  font-weight: 700;
  color: var(--mrw-text);
  line-height: 1.35;
}

.mrw-mode-toggle {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  min-height: 40px;
  padding: 0;
  border-radius: 10px;
  border: 1px solid var(--mrw-border-strong);
  background: var(--mrw-surface-alt);
  color: var(--mrw-text-muted);
  font-size: 0.9rem;
  font-weight: 700;
  cursor: pointer;
  flex-shrink: 0;
  font-family: inherit;
  transition: border-color 0.15s ease, background-color 0.15s ease, color 0.15s ease;
}

.mrw-mode-toggle:hover {
  border-color: var(--mrw-accent);
  color: var(--mrw-accent);
}

.mrw-mode-toggle.is-active {
  background: var(--mrw-accent-soft);
  border-color: var(--mrw-accent);
  color: var(--mrw-accent);
}

.mrw-note-input {
  flex: 1 1 auto;
  min-width: 0;
  min-height: 40px;
  padding: 6px 12px;
  border-radius: 10px;
  border: 1px solid var(--mrw-border-strong);
  background: var(--mrw-surface);
  color: var(--mrw-text);
  font-size: 0.88rem;
  font-family: inherit;
}

.mrw-note-input:focus {
  outline: none;
  border-color: var(--mrw-accent);
}

.mrw-step-row.is-nested {
  margin-left: calc(var(--mrw-depth, 0) * 16px);
}

.mrw-action-icon-btn:disabled {
  opacity: 0.3;
  cursor: default;
  pointer-events: none;
}

.mrw-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.mrw-editor-error {
  font-size: 0.82rem;
  color: var(--mrw-danger);
  background: var(--mrw-danger-bg);
  padding: 7px 10px;
  border-radius: 8px;
}

.mrw-completion-banner {
  padding: 10px 14px;
  border-radius: 10px;
  background: var(--mrw-success-bg);
  border: 1px solid color-mix(in srgb, var(--mrw-success) 35%, transparent);
  color: var(--mrw-success);
  font-size: 0.88rem;
  font-weight: 700;
}

.mrw-sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

@media (prefers-reduced-motion: reduce) {
  .mrw-step-row {
    transition: none;
  }
}

@media (max-width: 600px) {
  .mrw-shell {
    padding: 12px;
  }
  .mrw-editor-row {
    flex-direction: column;
  }
  .mrw-btn {
    width: 100%;
  }
}
`;

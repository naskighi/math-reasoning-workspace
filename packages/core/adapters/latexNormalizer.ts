import {
  normalizeDecoratedSymbols,
  normalizeKnownOperators,
} from './symbolRegistry.js';

export interface PreValidationResult {
  valid: boolean;
  normalized: string;
  error?: string;
}

export interface ParsedDerivativeTarget {
  kind: 'lagrange' | 'leibniz' | 'gradient';
  fnName?: string;
  varName: string;
  vars?: string[];
  order?: number;
  evalAtLatex?: string;
  innerExprLatex?: string;
}

const MAX_LATEX_LENGTH = 2000;

const TEXT_CMD_RE = /\\(?:text|textrm|textsf|texttt|mbox)\s*\{/g;

/**
 * Detects non-math text segments (e.g. `\text{^2 + 3x}`, `\textasciicircum`, `\^{}`)
 * that MathLive can produce when the user types in text mode or via ABNT2 dead-keys.
 */
export function detectNonMathTextSegments(rawLatex: string): string[] {
  const s = (rawLatex ?? '').trim();
  if (!s) return [];

  const found: string[] = [];

  TEXT_CMD_RE.lastIndex = 0;
  let match: RegExpExecArray | null;
  while ((match = TEXT_CMD_RE.exec(s)) !== null) {
    const startContent = match.index + match[0].length;
    let depth = 1;
    let i = startContent;
    while (i < s.length && depth > 0) {
      if (s[i] === '{' && s[i - 1] !== '\\') depth++;
      else if (s[i] === '}' && s[i - 1] !== '\\') depth--;
      i++;
    }
    const content = s.slice(startContent, depth === 0 ? i - 1 : i).trim();
    if (content) found.push(content);
    TEXT_CMD_RE.lastIndex = i;
  }

  if (/\\textasciicircum\b/.test(s) || /\\\^\{\}/.test(s) || /\\\^(?:\s|$)/.test(s)) {
    if (!found.some((item) => item.includes('^') || item.includes('textasciicircum'))) {
      found.push('^ (acento literal)');
    }
  }

  return found;
}

/**
 * Converts accidental `\text{...}` and literal caret tokens back into math-mode LaTeX.
 */
export function convertNonMathTextToFormula(rawLatex: string): string {
  let s = (rawLatex ?? '').trim();
  if (!s) return '';

  // Convert Unicode superscripts (⁰¹²³⁴⁵⁶⁷⁸⁹) to LaTeX exponents ^{...}
  const supMap: Record<string, string> = {
    '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4',
    '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9',
  };
  s = s.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]+/g, (m) => `^{${m.split('').map((c) => supMap[c] ?? c).join('')}}`);

  // Unwrap \text{...}, \textrm{...}, \textsf{...}, \texttt{...}, \mbox{...}
  let changed = true;
  while (changed) {
    changed = false;
    s = s.replace(/\\(?:text|textrm|textsf|texttt|mbox)\s*\{([^{}]*)\}/g, (_m, inner: string) => {
      changed = true;
      return inner;
    });
  }

  // Replace literal caret forms with math power operator ^
  s = s.replace(/\\textasciicircum\s*/g, '^');
  s = s.replace(/\\\^\{\}\s*/g, '^');
  s = s.replace(/\\\^\s+/g, '^');

  return s.replace(/\s+/g, ' ').trim();
}

/**
 * Normalizes LaTeX from MathLive / authors into a consistent form before parsing.
 * Decimal comma replacement is intentionally conservative: only `\d+,\d+` without space
 * and only when `decimalSeparator === ','`.
 */
export function normalizeLatex(
  rawLatex: string,
  options?: { decimalSeparator?: '.' | ','; multiArgFunctions?: Set<string> }
): string {
  let s = (rawLatex ?? '').trim();
  if (!s) return '';

  // Convert Unicode superscripts (⁰¹²³⁴⁵⁶⁷⁸⁹) to LaTeX exponents ^{...}
  const supMap: Record<string, string> = {
    '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4',
    '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9',
  };
  s = s.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]+/g, (m) => `^{${m.split('').map((c) => supMap[c] ?? c).join('')}}`);

  // Normalize known ML/math operator names inside \text{...} before checking non-math text
  s = normalizeKnownOperators(s);

  // Normalize decorated symbols (\hat{y}, ŷ, \bar{x}, z^{(1)}, etc.)
  s = normalizeDecoratedSymbols(s);

  // Remove MathLive formatting wrappers that do not change math meaning
  s = s.replace(/\\left\s*([(\[{|])/g, '$1');
  s = s.replace(/\\right\s*([)\]}|])/g, '$1');
  s = s.replace(/\\left\s*\./g, '');
  s = s.replace(/\\right\s*\./g, '');
  s = s.replace(/(?<!\\)\\(?:,|;|:|!|quad|qquad| )+/g, ' ');

  // Normalize prime notations: f^{\prime}(x), f^\prime(x), f'(x)
  s = s.replace(/\^\{\\prime\}/g, "'");
  s = s.replace(/\^\\prime/g, "'");
  s = s.replace(/\\prime/g, "'");

  // Normalize multiplication operators and slash variants
  s = s.replace(/\\cdot/g, '\\cdot ');
  s = s.replace(/\\times/g, '\\cdot ');
  s = s.replace(/\\mathbin\{\/\}/g, '/');
  s = s.replace(/\\slash\b/g, '/');

  // Normalize common exponential notation \mathrm{e}^{...} -> e^{...}
  s = s.replace(/\\mathrm\{e\}/g, 'e');

  // O "d" de diferencial do MathLive (\differentialD) e o \mathrm{d} viram o "d" comum (dx, dy/dx)
  s = s.replace(/\\differentialD\s*/g, 'd');
  s = s.replace(/\\mathrm\{d\}\s*/g, 'd');

  // Conservative pt-BR decimal comma conversion: only when explicitly requested
  if (options?.decimalSeparator === ',') {
    // Convert digits like 1,5 or 0,25 (no whitespace after comma)
    // Avoid converting f(1, 2) or f(1,2) when f is a registered multivariable function
    s = convertSafeDecimalCommas(s, options.multiArgFunctions);
  }

  return s.replace(/\s+/g, ' ').trim();
}

function convertSafeDecimalCommas(input: string, multiArgFunctions?: Set<string>): string {
  let out = '';
  let i = 0;
  const parenStack: boolean[] = []; // true if inside a multi-arg function call

  while (i < input.length) {
    const ch = input[i];
    if (ch === '(') {
      const prev = input.slice(0, i).trimEnd();
      const fnMatch = prev.match(/([a-zA-Z]+)$/);
      const isMultiArgFn = Boolean(fnMatch && multiArgFunctions?.has(fnMatch[1]));
      parenStack.push(isMultiArgFn);
      out += ch;
      i += 1;
      continue;
    }
    if (ch === ')') {
      parenStack.pop();
      out += ch;
      i += 1;
      continue;
    }

    if (ch === ',') {
      const prevChar = i > 0 ? input[i - 1] : '';
      const nextChar = i + 1 < input.length ? input[i + 1] : '';
      const insideMultiArgFn = parenStack.some(Boolean);
      if (!insideMultiArgFn && /\d/.test(prevChar) && /\d/.test(nextChar)) {
        out += '.';
        i += 1;
        continue;
      }
    }

    out += ch;
    i += 1;
  }

  return out;
}

/**
 * Checks syntactic sanity before calling the symbolic engine.
 */
export function preValidateLatex(
  rawLatex: string,
  options?: { decimalSeparator?: '.' | ','; multiArgFunctions?: Set<string> }
): PreValidationResult {
  const trimmed = (rawLatex ?? '').trim();
  if (!trimmed) {
    return { valid: false, normalized: '', error: 'Digite uma expressão matemática antes de adicionar.' };
  }
  if (trimmed.length > MAX_LATEX_LENGTH) {
    return {
      valid: false,
      normalized: '',
      error: `A expressão excede o limite de ${MAX_LATEX_LENGTH} caracteres.`,
    };
  }

  // Allow whitelisted operators like \text{ReLU}, \text{sigmoid}, \text{det} before text-mode check
  const withKnownOps = normalizeKnownOperators(trimmed);
  const nonMathSegments = detectNonMathTextSegments(withKnownOps);
  if (nonMathSegments.length > 0) {
    const preview = nonMathSegments[0].slice(0, 40);
    return {
      valid: false,
      normalized: trimmed,
      error: `Parte da expressão ("${preview}") está em texto comum em vez de fórmula matemática (ex.: ^ literal em vez de expoente). Redigite em modo matemático ou use o teclado virtual (⌨).`,
    };
  }

  const normalized = normalizeLatex(withKnownOps, options);

  // Check balanced delimiters (), {}, []
  const stack: string[] = [];
  const pairs: Record<string, string> = { '(': ')', '{': '}', '[': ']' };
  const closers = new Set([')', '}', ']']);

  for (let i = 0; i < normalized.length; i++) {
    const ch = normalized[i];
    // Skip escaped braces \{ \}
    if (i > 0 && normalized[i - 1] === '\\' && (ch === '{' || ch === '}')) {
      continue;
    }
    if (pairs[ch]) {
      stack.push(pairs[ch]);
    } else if (closers.has(ch)) {
      const expected = stack.pop();
      if (expected !== ch) {
        return {
          valid: false,
          normalized,
          error: 'Parênteses ou chaves desbalanceados. Verifique a abertura e o fechamento.',
        };
      }
    }
  }
  if (stack.length > 0) {
    return {
      valid: false,
      normalized,
      error: 'Faltou fechar parênteses ou chaves na expressão.',
    };
  }

  // Check empty parens or braces
  if (/\(\s*\)/.test(normalized)) {
    return {
      valid: false,
      normalized,
      error: 'Há parênteses vazios na expressão.',
    };
  }

  // Check dangling binary operator or empty segment on any side of '=' (including chained equalities)
  const checkSide = normalized.includes('=')
    ? splitTopLevelEqualityChainRaw(normalized)
    : [normalized];
  for (const side of checkSide) {
    const s = side.trim();
    if (!s) {
      return {
        valid: false,
        normalized,
        error: 'Um dos lados da igualdade está vazio.',
      };
    }
    if (/(?:[+\-*/^]|\\cdot|\\frac\{\})\s*$/.test(s)) {
      return {
        valid: false,
        normalized,
        error: 'Operador incompleto ao final da expressão (ex.: "2x +").',
      };
    }
    if (/^(?:[+*/^]|\\cdot)/.test(s)) {
      return {
        valid: false,
        normalized,
        error: 'Operador inesperado no início da expressão.',
      };
    }
  }

  return { valid: true, normalized };
}

export function countTopLevelEquals(latex: string): number {
  let depth = 0;
  let count = 0;
  for (let i = 0; i < latex.length; i++) {
    const ch = latex[i];
    if (ch === '(' || ch === '{' || ch === '[') depth++;
    else if (ch === ')' || ch === '}' || ch === ']') depth = Math.max(0, depth - 1);
    else if (ch === '=' && depth === 0) count++;
  }
  return count;
}

export function splitTopLevelEquality(latex: string): { lhs: string; rhs: string } | null {
  let depth = 0;
  for (let i = 0; i < latex.length; i++) {
    const ch = latex[i];
    if (ch === '(' || ch === '{' || ch === '[') depth++;
    else if (ch === ')' || ch === '}' || ch === ']') depth = Math.max(0, depth - 1);
    else if (ch === '=' && depth === 0) {
      return {
        lhs: latex.slice(0, i).trim(),
        rhs: latex.slice(i + 1).trim(),
      };
    }
  }
  return null;
}

function splitTopLevelEqualityChainRaw(latex: string): string[] {
  const parts: string[] = [];
  let depth = 0;
  let start = 0;
  for (let i = 0; i < latex.length; i++) {
    const ch = latex[i];
    if (ch === '(' || ch === '{' || ch === '[') depth++;
    else if (ch === ')' || ch === '}' || ch === ']') depth = Math.max(0, depth - 1);
    else if (ch === '=' && depth === 0) {
      parts.push(latex.slice(start, i).trim());
      start = i + 1;
    }
  }
  parts.push(latex.slice(start).trim());
  return parts;
}

/**
 * Splits a chained equality like `y = 3x = 3\cdot 3 = 9` into top-level segments.
 */
export function splitTopLevelEqualityChain(latex: string): string[] {
  return splitTopLevelEqualityChainRaw(latex).filter((p) => p.length > 0);
}

/**
 * Splits top-level comma-separated statements like `x=3, y=9` only when
 * every segment contains a top-level equality (never splits pt-BR decimals like `0,10`).
 */
export function splitTopLevelCommaAssignments(latex: string): string[] | null {
  const parts = splitTopLevelComma(latex);
  if (parts.length <= 1) return null;
  if (parts.every((p) => splitTopLevelEquality(p) !== null)) {
    return parts;
  }
  return null;
}

/**
 * Splits a comma-separated argument list at top-level (ignoring nested parens/braces).
 */
export function splitTopLevelComma(input: string): string[] {
  const parts: string[] = [];
  let depth = 0;
  let start = 0;
  for (let i = 0; i < input.length; i++) {
    const ch = input[i];
    if (ch === '(' || ch === '{' || ch === '[') depth++;
    else if (ch === ')' || ch === '}' || ch === ']') depth = Math.max(0, depth - 1);
    else if (ch === ',' && depth === 0) {
      parts.push(input.slice(start, i).trim());
      start = i + 1;
    }
  }
  const last = input.slice(start).trim();
  if (last) parts.push(last);
  return parts;
}

/**
 * Parses LHS derivative notations:
 * - Gradient: \nabla f, \nabla f(x, y), \nabla f(1, 2)
 * - Lagrange: f'(x), f''(x), f'(1), h'(x)
 * - Leibniz 1st & 2nd order: \frac{d}{dx}(...), \frac{df}{dx}, \frac{\partial L}{\partial w},
 *   \frac{\partial^2 f}{\partial x^2}, \frac{\partial^2 f}{\partial x \partial y}, dL/dw, \partial f/\partial x
 */
export function parseDerivativeTarget(lhs: string): ParsedDerivativeTarget | null {
  const s = lhs.trim();

  // Gradient: \nabla f or \nabla f(x, y) or \nabla f(1, 2)
  const gradMatch = s.match(/^\\nabla\s*([a-zA-Z]+)(?:\s*\((.+)\))?$/);
  if (gradMatch) {
    const fnName = gradMatch[1];
    const arg = gradMatch[2]?.trim();
    const args = arg ? splitTopLevelComma(arg) : [];
    const allSimpleVars = args.length > 0 && args.every((a) => /^[a-zA-Z]$/.test(a));
    return {
      kind: 'gradient',
      fnName,
      varName: args[0] || 'x',
      vars: allSimpleVars ? args : undefined,
      evalAtLatex: arg && !allSimpleVars ? arg : undefined,
    };
  }

  // Lagrange 2nd order: f''(x) or f''(1)
  const lagrange2Match = s.match(/^([a-zA-Z]+)''\s*\((.+)\)$/);
  if (lagrange2Match) {
    const fnName = lagrange2Match[1];
    const arg = lagrange2Match[2].trim();
    const isSimpleVar = /^[a-zA-Z]$/.test(arg);
    const v = isSimpleVar ? arg : 'x';
    return {
      kind: 'lagrange',
      fnName,
      varName: v,
      vars: [v, v],
      order: 2,
      evalAtLatex: isSimpleVar ? undefined : arg,
    };
  }

  // Lagrange 1st order: f'(x) or f'(1) or f'(a+1)
  const lagrangeMatch = s.match(/^([a-zA-Z]+)'\s*\((.+)\)$/);
  if (lagrangeMatch) {
    const fnName = lagrangeMatch[1];
    const arg = lagrangeMatch[2].trim();
    const isSimpleVar = /^[a-zA-Z]$/.test(arg);
    return {
      kind: 'lagrange',
      fnName,
      varName: isSimpleVar ? arg : 'x',
      vars: [isSimpleVar ? arg : 'x'],
      order: 1,
      evalAtLatex: isSimpleVar ? undefined : arg,
    };
  }

  // Leibniz 2nd order mixed partial: \frac{\partial^2 f}{\partial x \partial y} (optional (args))
  const leibnizMixedMatch = s.match(
    /^\\frac\{\s*(?:d|\\partial)\s*\^\s*2\s*([a-zA-Z]+)\s*\}\{\s*(?:d|\\partial)\s*([a-zA-Z])\s*(?:d|\\partial)\s*([a-zA-Z])\s*\}(?:\s*\((.+)\))?$/
  );
  if (leibnizMixedMatch) {
    const fnName = leibnizMixedMatch[1];
    const v1 = leibnizMixedMatch[2];
    const v2 = leibnizMixedMatch[3];
    const arg = leibnizMixedMatch[4]?.trim();
    const args = arg ? splitTopLevelComma(arg) : [];
    const allSimpleVars = args.length > 0 && args.every((a) => /^[a-zA-Z]$/.test(a));
    return {
      kind: 'leibniz',
      fnName,
      varName: v1,
      vars: [v2, v1],
      order: 2,
      evalAtLatex: arg && !allSimpleVars ? arg : undefined,
    };
  }

  // Leibniz 2nd order same var: \frac{d^2 f}{dx^2} or \frac{\partial^2 f}{\partial x^2} (optional (args))
  const leibniz2Match = s.match(
    /^\\frac\{\s*(?:d|\\partial)\s*\^\s*2\s*([a-zA-Z]+)\s*\}\{\s*(?:d|\\partial)\s*([a-zA-Z])\s*\^\s*2\s*\}(?:\s*\((.+)\))?$/
  );
  if (leibniz2Match) {
    const fnName = leibniz2Match[1];
    const v = leibniz2Match[2];
    const arg = leibniz2Match[3]?.trim();
    const args = arg ? splitTopLevelComma(arg) : [];
    const allSimpleVars = args.length > 0 && args.every((a) => /^[a-zA-Z]$/.test(a));
    return {
      kind: 'leibniz',
      fnName,
      varName: v,
      vars: [v, v],
      order: 2,
      evalAtLatex: arg && !allSimpleVars ? arg : undefined,
    };
  }

  // Leibniz operator: \frac{d}{dx}(expr) or \frac{d}{dx} f(x) or \frac{\partial}{\partial w}(...)
  const leibnizOpMatch = s.match(
    /^\\frac\{\s*(?:d|\\partial)\s*\}\{\s*(?:d|\\partial)\s*([a-zA-Z])\s*\}\s*(?:\((.+)\)|([a-zA-Z]+\([^)]+\)))$/
  );
  if (leibnizOpMatch) {
    const varName = leibnizOpMatch[1];
    const inner = (leibnizOpMatch[2] || leibnizOpMatch[3] || '').trim();
    const fnCall = inner.match(/^([a-zA-Z]+)\(([^)]+)\)$/);
    return {
      kind: 'leibniz',
      varName,
      vars: [varName],
      order: 1,
      fnName: fnCall ? fnCall[1] : undefined,
      innerExprLatex: fnCall ? undefined : inner,
    };
  }

  // Leibniz named function: \frac{df}{dx} or \frac{\partial L}{\partial w} or \frac{\partial f}{\partial x}(1, 2)
  const leibnizFnMatch = s.match(
    /^\\frac\{\s*(?:d|\\partial)\s*([a-zA-Z]+)\s*\}\{\s*(?:d|\\partial)\s*([a-zA-Z])\s*\}(?:\s*\((.+)\))?$/
  );
  if (leibnizFnMatch) {
    const arg = leibnizFnMatch[3]?.trim();
    const args = arg ? splitTopLevelComma(arg) : [];
    const allSimpleVars = args.length > 0 && args.every((a) => /^[a-zA-Z]$/.test(a));
    return {
      kind: 'leibniz',
      fnName: leibnizFnMatch[1],
      varName: leibnizFnMatch[2],
      vars: [leibnizFnMatch[2]],
      order: 1,
      evalAtLatex: arg && !allSimpleVars ? arg : undefined,
    };
  }

  // Leibniz slash notation: dL/dw, df/dx, \partial L / \partial w (optional (args))
  const leibnizSlashFnMatch = s.match(
    /^(?:d|\\partial)\s*([a-zA-Z]+)\s*\/\s*(?:d|\\partial)\s*([a-zA-Z])(?:\s*\((.+)\))?$/
  );
  if (leibnizSlashFnMatch) {
    const arg = leibnizSlashFnMatch[3]?.trim();
    const args = arg ? splitTopLevelComma(arg) : [];
    const allSimpleVars = args.length > 0 && args.every((a) => /^[a-zA-Z]$/.test(a));
    return {
      kind: 'leibniz',
      fnName: leibnizSlashFnMatch[1],
      varName: leibnizSlashFnMatch[2],
      vars: [leibnizSlashFnMatch[2]],
      order: 1,
      evalAtLatex: arg && !allSimpleVars ? arg : undefined,
    };
  }

  // Leibniz slash operator: d/dx(expr) or d/dx f(x)
  const leibnizSlashOpMatch = s.match(
    /^(?:d|\\partial)\s*\/\s*(?:d|\\partial)\s*([a-zA-Z])\s*(?:\((.+)\)|([a-zA-Z]+\([^)]+\)))$/
  );
  if (leibnizSlashOpMatch) {
    const varName = leibnizSlashOpMatch[1];
    const inner = (leibnizSlashOpMatch[2] || leibnizSlashOpMatch[3] || '').trim();
    const fnCall = inner.match(/^([a-zA-Z]+)\(([^)]+)\)$/);
    return {
      kind: 'leibniz',
      varName,
      vars: [varName],
      order: 1,
      fnName: fnCall ? fnCall[1] : undefined,
      innerExprLatex: fnCall ? undefined : inner,
    };
  }

  return null;
}

/**
 * Parses a function call/definition head like `f(x)` or `f(x, y)` or `f(1, 2)`.
 */
export function parseFunctionCall(
  lhs: string
): { fnName: string; argLatex: string; argsLatex: string[] } | null {
  const s = lhs.trim();
  const m = s.match(/^([a-zA-Z]+)\s*\((.+)\)$/);
  if (!m) return null;
  const builtins = new Set(['sin', 'cos', 'tan', 'ln', 'log', 'exp', 'sqrt', 'abs', 'relu', 'sigmoid', 'max', 'min']);
  if (builtins.has(m[1].toLowerCase())) return null;
  const argsLatex = splitTopLevelComma(m[2]);
  return { fnName: m[1], argLatex: m[2].trim(), argsLatex };
}

const GREEK_VAR_CMD_RE =
  /^\\(alpha|beta|gamma|delta|epsilon|varepsilon|zeta|eta|theta|vartheta|iota|kappa|lambda|mu|nu|xi|rho|sigma|tau|upsilon|phi|varphi|chi|psi|omega|Gamma|Delta|Theta|Lambda|Xi|Sigma|Phi|Psi|Omega)(?:\s*_\s*(?:\{([a-zA-Z0-9])\}|([a-zA-Z0-9])))?$/;

/**
 * Recognizes an assignable variable LHS (single Latin letter, subscripted `w_0`,
 * Greek letter `\eta` / `\theta_0`, or normalized `mrw...`) and returns the
 * canonical symbol key used by Compute Engine (e.g. `"w_0"`, `"eta"`, `"mrwhaty"`).
 */
export function parseAssignableVariableLhs(normalizedLhs: string): string | null {
  const s = normalizedLhs.trim();

  // Normalized decorated / layered / compound-subscript symbol
  const mrwMatch = s.match(/^(?:\\mathrm\{(mrw[a-zA-Z0-9]+)\}|(mrw[a-zA-Z0-9]+))$/);
  if (mrwMatch) {
    return mrwMatch[1] || mrwMatch[2];
  }

  // Single Latin letter with optional 1-char subscript
  const latinMatch = s.match(/^([a-zA-Z])(?:\s*_\s*(?:\{([a-zA-Z0-9])\}|([a-zA-Z0-9])))?$/);
  if (latinMatch) {
    const base = latinMatch[1];
    const sub = latinMatch[2] || latinMatch[3];
    return sub ? `${base}_${sub}` : base;
  }

  // Greek command with optional 1-char subscript
  const greekMatch = s.match(GREEK_VAR_CMD_RE);
  if (greekMatch) {
    const base = greekMatch[1];
    const sub = greekMatch[2] || greekMatch[3];
    return sub ? `${base}_${sub}` : base;
  }

  return null;
}

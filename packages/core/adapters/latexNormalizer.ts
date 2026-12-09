export interface PreValidationResult {
  valid: boolean;
  normalized: string;
  error?: string;
}

export interface ParsedDerivativeTarget {
  kind: 'lagrange' | 'leibniz';
  fnName?: string;
  varName: string;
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
  options?: { decimalSeparator?: '.' | ',' }
): string {
  let s = (rawLatex ?? '').trim();
  if (!s) return '';

  // Remove MathLive formatting wrappers that do not change math meaning
  s = s.replace(/\\left\s*([(\[{|])/g, '$1');
  s = s.replace(/\\right\s*([)\]}|])/g, '$1');
  s = s.replace(/\\left\s*\./g, '');
  s = s.replace(/\\right\s*\./g, '');
  s = s.replace(/\\(?:,|;|:|!|quad|qquad| )+/g, ' ');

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

  // Conservative pt-BR decimal comma conversion: only when explicitly requested
  if (options?.decimalSeparator === ',') {
    // Convert digits like 1,5 or 0,25 (no whitespace after comma)
    // Avoid converting f(1, 2) or f(1,2) inside function call argument lists
    s = convertSafeDecimalCommas(s);
  }

  return s.replace(/\s+/g, ' ').trim();
}

function convertSafeDecimalCommas(input: string): string {
  // Replace \d+,\d+ only when NOT immediately inside a 2+ argument function call like f(1,2)
  // First, check if comma is inside parens preceded by an identifier (e.g. f(1,2))
  let out = '';
  let i = 0;
  const parenStack: boolean[] = []; // true if looks like function call f(...)

  while (i < input.length) {
    const ch = input[i];
    if (ch === '(') {
      const prev = input.slice(0, i).trimEnd();
      const isFnCall = /[a-zA-Z'\}]$/.test(prev);
      parenStack.push(isFnCall);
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
      const insideFnCall = parenStack.some(Boolean);
      if (!insideFnCall && /\d/.test(prevChar) && /\d/.test(nextChar)) {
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
  options?: { decimalSeparator?: '.' | ',' }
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

  const nonMathSegments = detectNonMathTextSegments(trimmed);
  if (nonMathSegments.length > 0) {
    const preview = nonMathSegments[0].slice(0, 40);
    return {
      valid: false,
      normalized: trimmed,
      error: `Parte da expressão ("${preview}") está em texto comum em vez de fórmula matemática (ex.: ^ literal em vez de expoente). Redigite em modo matemático ou use o teclado virtual (⌨).`,
    };
  }

  const normalized = normalizeLatex(trimmed, options);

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

  // Check multiple equalities on top level (e.g. a = b = c)
  const eqCount = countTopLevelEquals(normalized);
  if (eqCount > 1) {
    return {
      valid: false,
      normalized,
      error: 'Escreva apenas uma igualdade por etapa (ex.: separe em duas linhas).',
    };
  }

  // Check dangling binary operator at the end of either side of '='
  const sides = splitTopLevelEquality(normalized);
  const checkSide = sides ? [sides.lhs, sides.rhs] : [normalized];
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

/**
 * Parses LHS derivative notations:
 * - Lagrange: f'(x), f'(1), h'(x)
 * - Leibniz: \frac{d}{dx}(...), \frac{df}{dx}, \frac{\partial L}{\partial w}
 */
export function parseDerivativeTarget(lhs: string): ParsedDerivativeTarget | null {
  const s = lhs.trim();

  // Lagrange: f'(x) or f'(1) or f'(a+1)
  const lagrangeMatch = s.match(/^([a-zA-Z]+)'\s*\((.+)\)$/);
  if (lagrangeMatch) {
    const fnName = lagrangeMatch[1];
    const arg = lagrangeMatch[2].trim();
    const isSimpleVar = /^[a-zA-Z]$/.test(arg);
    return {
      kind: 'lagrange',
      fnName,
      varName: isSimpleVar ? arg : 'x',
      evalAtLatex: isSimpleVar ? undefined : arg,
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
      fnName: fnCall ? fnCall[1] : undefined,
      innerExprLatex: fnCall ? undefined : inner,
    };
  }

  // Leibniz named function: \frac{df}{dx} or \frac{\partial L}{\partial w}
  const leibnizFnMatch = s.match(
    /^\\frac\{\s*(?:d|\\partial)\s*([a-zA-Z]+)\s*\}\{\s*(?:d|\\partial)\s*([a-zA-Z])\s*\}$/
  );
  if (leibnizFnMatch) {
    return {
      kind: 'leibniz',
      fnName: leibnizFnMatch[1],
      varName: leibnizFnMatch[2],
    };
  }

  // Leibniz slash notation: dL/dw, df/dx, \partial L / \partial w
  const leibnizSlashFnMatch = s.match(
    /^(?:d|\\partial)\s*([a-zA-Z]+)\s*\/\s*(?:d|\\partial)\s*([a-zA-Z])$/
  );
  if (leibnizSlashFnMatch) {
    return {
      kind: 'leibniz',
      fnName: leibnizSlashFnMatch[1],
      varName: leibnizSlashFnMatch[2],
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
      fnName: fnCall ? fnCall[1] : undefined,
      innerExprLatex: fnCall ? undefined : inner,
    };
  }

  return null;
}

/**
 * Parses a function call/definition head like `f(x)` or `f(1)` or `f(2x+1)`.
 */
export function parseFunctionCall(lhs: string): { fnName: string; argLatex: string } | null {
  const s = lhs.trim();
  const m = s.match(/^([a-zA-Z]+)\s*\((.+)\)$/);
  if (!m) return null;
  // Ignore built-in math functions
  const builtins = new Set(['sin', 'cos', 'tan', 'ln', 'log', 'exp', 'sqrt', 'abs', 'relu', 'max', 'min']);
  if (builtins.has(m[1].toLowerCase())) return null;
  return { fnName: m[1], argLatex: m[2].trim() };
}

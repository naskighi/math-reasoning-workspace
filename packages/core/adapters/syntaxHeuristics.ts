/**
 * Distingue "erro de sintaxe do usuario" de "notacao que o motor simbolico nao entende".
 */

/** A mensagem generica do motor quando uma expressao vira no de erro. */
export function isUnrecognizedExpressionError(error: string | undefined): boolean {
  return Boolean(error && /reconhecida/i.test(error));
}

const TRAILING_OPERATOR_RE = /(?:[+\-*/^_=<>,]|\\cdot|\\times|\\div|\\pm|\\mp|\\left|\\right|\\frac|\\sqrt)\s*$/;
const LEADING_BINARY_RE = /^\s*(?:[*/^_=<>,]|\\cdot|\\times|\\div)/;

/**
 * Verificacao estrutural simples: delimitadores balanceados e sem operador pendente.
 * Se passa aqui e o motor ainda rejeita, o problema e suporte do motor, nao digitacao.
 */
export function looksStructurallyValid(latex: string): boolean {
  const s = (latex ?? '').trim();
  if (!s) return false;
  if (TRAILING_OPERATOR_RE.test(s) || LEADING_BINARY_RE.test(s)) return false;

  const stack: string[] = [];
  const pairs: Record<string, string> = { ')': '(', ']': '[', '}': '{' };
  for (let i = 0; i < s.length; i++) {
    const ch = s[i];
    if (ch === '\\') {
      // pula o proximo caractere (\{, \}, \\ ...) ou o comando inteiro
      const cmd = /^\\([a-zA-Z]+|.)/.exec(s.slice(i));
      if (cmd) i += cmd[0].length - 1;
      continue;
    }
    if (ch === '(' || ch === '[' || ch === '{') stack.push(ch);
    else if (ch === ')' || ch === ']' || ch === '}') {
      if (stack.pop() !== pairs[ch]) return false;
    }
  }
  if (stack.length > 0) return false;

  // \frac e \sqrt sem argumentos entre chaves
  if (/\\frac(?!\s*\{)/.test(s)) return false;
  if (/\{\s*\}/.test(s)) return false;
  return true;
}

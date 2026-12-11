/**
 * Funcoes abstratas (nao definidas pelo usuario), como \varphi(z), \sigma(z) ou f'(z).
 *
 * O motor simbolico nao sabe derivar funcoes desconhecidas: \varphi vira a constante "razao aurea"
 * e \varphi'(z) vira um no de erro. Para poder validar passos como a regra da cadeia
 * (da/dw = \varphi'(z) * x, com a = \varphi(z) e z = w x + b), cada funcao abstrata e trocada,
 * so para a validacao, por uma funcao concreta "generica" e pela derivada exata dela.
 * Se o passo vale para a funcao generica e a expressao nao depende dela, vale para qualquer funcao.
 */

const GREEK_FN = 'varphi|phi|psi|sigma|Phi|Psi';
const NAME_SRC = `(?:\\\\(?:${GREEK_FN})(?![a-zA-Z])|(?<![A-Za-z\\\\])[fgh](?![A-Za-z]))`;
const PRIME_SRC = `(?:('+)|\\^\\{((?:\\\\prime\\s*)+)\\}|\\^\\\\prime|((?:\\\\prime\\s*)+))?`;
const CALL_RE_SRC = `(${NAME_SRC})\\s*${PRIME_SRC}\\s*\\(`;
const PRIMED_NAME_RE = new RegExp(
  `(${NAME_SRC})\\s*(?:'|\\^\\{\\s*\\\\prime|\\^\\\\prime|\\\\prime)`,
  'g'
);
const HEAD_RE = new RegExp(`^\\s*(${NAME_SRC})\\s*\\((?:[^()]|\\([^()]*\\))*\\)\\s*=`);

type Body = (arg: string) => string;

/** Funcoes geradoras: f(t) e suas derivadas (ordem 0 a 3). */
const FAMILIES: Body[][] = [
  // t^3 + sin(2t)
  [
    (a) => `((${a})^{3}+\\sin(2(${a})))`,
    (a) => `(3(${a})^{2}+2\\cos(2(${a})))`,
    (a) => `(6(${a})-4\\sin(2(${a})))`,
    (a) => `(6-8\\cos(2(${a})))`,
  ],
  // t^2 + cos(3t)
  [
    (a) => `((${a})^{2}+\\cos(3(${a})))`,
    (a) => `(2(${a})-3\\sin(3(${a})))`,
    (a) => `(2-9\\cos(3(${a})))`,
    (a) => `(27\\sin(3(${a})))`,
  ],
  // t^4 + sin(t)
  [
    (a) => `((${a})^{4}+\\sin(${a}))`,
    (a) => `(4(${a})^{3}+\\cos(${a}))`,
    (a) => `(12(${a})^{2}-\\sin(${a}))`,
    (a) => `(24(${a})-\\cos(${a}))`,
  ],
];

function familyFor(name: string): Body[] {
  let sum = 0;
  for (const ch of name) sum += ch.charCodeAt(0);
  return FAMILIES[sum % FAMILIES.length];
}

function primeOrder(m: RegExpExecArray): number {
  // m[1] = nome; m[2] = apostrofos; m[3] = ^{\prime...}; m[4] = \prime...
  if (m[2]) return m[2].length;
  if (m[3]) return (m[3].match(/\\prime/g) ?? []).length;
  if (m[4]) return (m[4].match(/\\prime/g) ?? []).length;
  return /\^\s*\\prime/.test(m[0]) ? 1 : 0;
}

/** Nomes (ex.: "f", "\\varphi") que aparecem com derivada (') em alguma etapa. */
export function collectPrimedNames(latexes: string[]): Set<string> {
  const out = new Set<string>();
  for (const latex of latexes) {
    PRIMED_NAME_RE.lastIndex = 0;
    let m: RegExpExecArray | null;
    while ((m = PRIMED_NAME_RE.exec(latex)) !== null) out.add(m[1]);
  }
  return out;
}

/** Nomes que o usuario define explicitamente, como `f(x) = ...` ou `\varphi(z) = ...`. */
export function collectDefinedHeads(latexes: string[]): Set<string> {
  const out = new Set<string>();
  for (const latex of latexes) {
    const m = HEAD_RE.exec(latex);
    if (m) out.add(m[1]);
  }
  return out;
}

export interface AbstractFunctionContext {
  /** Nomes definidos como funcao no escopo (ex.: "f"). */
  isDefinedFunction: (latinName: string) => boolean;
  primedNames: Set<string>;
  definedHeads: Set<string>;
}

/**
 * Troca chamadas de funcoes abstratas por uma funcao concreta generica (e sua derivada).
 * Retorna o mesmo texto quando nao ha nada a trocar.
 */
export function rewriteAbstractFunctions(latex: string, ctx: AbstractFunctionContext): string {
  const re = new RegExp(CALL_RE_SRC, 'g');
  if (!re.test(latex)) return latex;
  re.lastIndex = 0;

  let out = '';
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(latex)) !== null) {
    const name = m[1];
    const order = primeOrder(m);
    const isLatin = !name.startsWith('\\');
    const openIdx = re.lastIndex - 1;

    const eligible =
      !ctx.definedHeads.has(name) &&
      !(isLatin && ctx.isDefinedFunction(name)) &&
      (!isLatin || order > 0 || ctx.primedNames.has(name)) &&
      order <= 3;
    if (!eligible) continue;

    let depth = 1;
    let i = openIdx + 1;
    while (i < latex.length && depth > 0) {
      if (latex[i] === '(') depth++;
      else if (latex[i] === ')') depth--;
      i++;
    }
    if (depth !== 0) continue;

    const rawArg = latex.slice(openIdx + 1, i - 1).trim();
    if (!rawArg) continue;
    const arg = rewriteAbstractFunctions(rawArg, ctx);
    out += latex.slice(last, m.index) + familyFor(name)[order](arg);
    last = i;
    re.lastIndex = i;
  }
  if (last === 0) return latex;
  return out + latex.slice(last);
}

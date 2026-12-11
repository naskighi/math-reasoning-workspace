/**
 * Reversible mapping for AI/Stats/Physics decorated symbols and layer indices
 * so CortexJS Compute Engine treats them as scalar `number` symbols instead of
 * throwing `incompatible-type` or collapsing `z^{(1)}` to `z^1`.
 */

const OPERATOR_WHITELIST: Array<[RegExp, string]> = [
  [/\\(?:text|operatorname)\s*\{\s*ReLU\s*\}/gi, '\\operatorname{ReLU}'],
  [/\\(?:text|operatorname)\s*\{\s*relu\s*\}/gi, '\\operatorname{ReLU}'],
  [/\\(?:text|operatorname)\s*\{\s*sigmoid\s*\}/gi, '\\operatorname{sigmoid}'],
  [/\\(?:text|operatorname)\s*\{\s*det\s*\}/gi, '\\det'],
  [/\\(?:text|operatorname)\s*\{\s*sen\s*\}/gi, '\\sin'],
  [/\\(?:text|operatorname)\s*\{\s*tg\s*\}/gi, '\\tan'],
  [/\\(?:text|operatorname)\s*\{\s*max\s*\}/gi, '\\max'],
  [/\\(?:text|operatorname)\s*\{\s*min\s*\}/gi, '\\min'],
];

/**
 * Normalizes known math/ML operator names written inside `\text{...}` or `\operatorname{...}`
 * BEFORE `detectNonMathTextSegments` runs, so `\text{ReLU}(x)` is allowed while `\text{^2 + 3x}` is blocked.
 */
export function normalizeKnownOperators(latex: string): string {
  let s = latex;
  for (const [re, replacement] of OPERATOR_WHITELIST) {
    s = s.replace(re, replacement);
  }
  return s;
}

/**
 * Expands `\operatorname{ReLU}(...)` -> `\max(0, ...)` and `\operatorname{sigmoid}(...)` -> `\frac{1}{1 + e^{-(...)}}`
 * for symbolic/numeric evaluation.
 */
export function expandActivationFunctions(latex: string): string {
  let s = expandFunctionCallMacro(latex, '\\operatorname{ReLU}', (arg) => `\\max(0, ${arg})`);
  s = expandFunctionCallMacro(
    s,
    '\\operatorname{sigmoid}',
    (arg) => `\\frac{1}{1 + e^{-(${arg})}}`
  );
  return s;
}

function expandFunctionCallMacro(
  input: string,
  macro: string,
  replacer: (arg: string) => string
): string {
  let out = '';
  let idx = 0;
  while (idx < input.length) {
    const pos = input.indexOf(macro, idx);
    if (pos === -1) {
      out += input.slice(idx);
      break;
    }
    out += input.slice(idx, pos);
    let after = pos + macro.length;
    while (after < input.length && /\s/.test(input[after])) after++;
    if (input[after] === '(') {
      let depth = 1;
      let j = after + 1;
      while (j < input.length && depth > 0) {
        if (input[j] === '(') depth++;
        else if (input[j] === ')') depth--;
        j++;
      }
      if (depth === 0) {
        const arg = input.slice(after + 1, j - 1);
        out += replacer(arg);
        idx = j;
        continue;
      }
    }
    out += macro;
    idx = pos + macro.length;
  }
  return out;
}

const UNICODE_GREEK_MAP: Record<string, string> = {
  α: '\\alpha',
  β: '\\beta',
  γ: '\\gamma',
  δ: '\\delta',
  ε: '\\epsilon',
  ζ: '\\zeta',
  η: '\\eta',
  θ: '\\theta',
  ι: '\\iota',
  κ: '\\kappa',
  λ: '\\lambda',
  μ: '\\mu',
  ν: '\\nu',
  ξ: '\\xi',
  ρ: '\\rho',
  σ: '\\sigma',
  τ: '\\tau',
  υ: '\\upsilon',
  φ: '\\phi',
  χ: '\\chi',
  ψ: '\\psi',
  ω: '\\omega',
  Δ: '\\Delta',
  Θ: '\\Theta',
  Λ: '\\Lambda',
  Σ: '\\Sigma',
  Ω: '\\Omega',
  π: '\\pi',
};

const UNICODE_GREEK_RE = new RegExp(`[${Object.keys(UNICODE_GREEK_MAP).join('')}]`, 'g');

export function normalizeUnicodeGreek(latex: string): string {
  return latex.replace(UNICODE_GREEK_RE, (ch) => `${UNICODE_GREEK_MAP[ch]} `);
}

/**
 * Normalizes Unicode accented math letters (`ŷ`, `x̄`, `ỹ`) and decorated/layered symbols
 * into `\mathrm{mrw...}` identifiers safe for Compute Engine.
 */
export function normalizeDecoratedSymbols(latex: string): string {
  let s = normalizeUnicodeGreek(latex);

  // Unicode precomposed / combining math characters
  s = s.replace(/ŷ/g, '\\hat{y}');
  s = s.replace(/x̄/g, '\\bar{x}');
  s = s.replace(/ȳ/g, '\\bar{y}');
  s = s.replace(/ỹ/g, '\\tilde{y}');
  s = s.replace(/([a-zA-Z])\u0302/g, '\\hat{$1}');
  s = s.replace(/([a-zA-Z])\u0304/g, '\\bar{$1}');
  s = s.replace(/([a-zA-Z])\u0303/g, '\\tilde{$1}');

  // Decorators: \hat{id}, \bar{id}, \tilde{id}, \vec{id}
  s = s.replace(/\\(?:hat|widehat)\s*\{\s*([a-zA-Z][a-zA-Z0-9]*)\s*\}/g, '\\mathrm{mrwhat$1}');
  s = s.replace(/\\(?:bar|overline)\s*\{\s*([a-zA-Z][a-zA-Z0-9]*)\s*\}/g, '\\mathrm{mrwbar$1}');
  s = s.replace(/\\(?:tilde|widetilde)\s*\{\s*([a-zA-Z][a-zA-Z0-9]*)\s*\}/g, '\\mathrm{mrwtilde$1}');
  s = s.replace(/\\(?:vec|overrightarrow)\s*\{\s*([a-zA-Z][a-zA-Z0-9]*)\s*\}/g, '\\mathrm{mrwvec$1}');

  // Starred symbols: y^*, y^{\ast}
  s = s.replace(/\b([a-zA-Z])\s*\^\s*(?:\*|\\ast|\{\s*(?:\*|\\ast)\s*\})/g, '\\mathrm{mrwstar$1}');

  // Layer indices: z^{(1)}, a^{[2]}, W^{(l)}
  s = s.replace(
    /\b([a-zA-Z])\s*\^\s*\{\s*\(\s*([a-zA-Z0-9]+)\s*\)\s*\}/g,
    '\\mathrm{mrwlayer$1L$2}'
  );
  s = s.replace(
    /\b([a-zA-Z])\s*\^\s*\{\s*\[\s*([a-zA-Z0-9]+)\s*\]\s*\}/g,
    '\\mathrm{mrwlayer$1B$2}'
  );

  // Compound subscripts: y_{hat}, w_{1,2}, x_{max}
  s = s.replace(
    /\b([a-zA-Z])\s*_\s*\{\s*([a-zA-Z0-9,\s]{2,})\s*\}/g,
    (_m, id: string, sub: string) => {
      const cleanSub = sub.replace(/\s+/g, '').replace(/,/g, 'C');
      return `\\mathrm{mrwsub${id}S${cleanSub}}`;
    }
  );

  return s;
}

/**
 * Extracts all internal `mrw...` symbol names from normalized LaTeX so ComputeEngine
 * can declare them as `number`.
 */
export function extractMrwSymbols(normalizedLatex: string): string[] {
  const matches = normalizedLatex.match(/\bmrw(?:what|bar|tilde|vec|star|layer|sub)[a-zA-Z0-9]+\b/g);
  return matches ? Array.from(new Set(matches)) : [];
}

/**
 * Converts an internal `mrw...` symbol name back to readable LaTeX for feedback.
 */
export function denormalizeSymbolToLatex(sym: string): string {
  if (sym.startsWith('mrwhat')) return `\\hat{${sym.slice(6)}}`;
  if (sym.startsWith('mrwbar')) return `\\bar{${sym.slice(6)}}`;
  if (sym.startsWith('mrwtilde')) return `\\tilde{${sym.slice(8)}}`;
  if (sym.startsWith('mrwvec')) return `\\vec{${sym.slice(6)}}`;
  if (sym.startsWith('mrwstar')) return `${sym.slice(7)}^*`;
  const layerL = sym.match(/^mrwlayer([a-zA-Z])L([a-zA-Z0-9]+)$/);
  if (layerL) return `${layerL[1]}^{(${layerL[2]})}`;
  const layerB = sym.match(/^mrwlayer([a-zA-Z])B([a-zA-Z0-9]+)$/);
  if (layerB) return `${layerB[1]}^{[${layerB[2]}]}`;
  const sub = sym.match(/^mrwsub([a-zA-Z])S([a-zA-Z0-9]+)$/);
  if (sub) return `${sub[1]}_{${sub[2].replace(/C/g, ',')}}`;
  return sym;
}

/**
 * Replaces any internal `\mathrm{mrw...}` or `mrw...` tokens in a LaTeX string
 * back into user-facing LaTeX (e.g. `\hat{y}`, `\bar{x}`, `z^{(1)}`).
 */
export function denormalizeLatexString(latex: string): string {
  return latex
    .replace(/\\exponentialE\b/g, 'e')
    .replace(/\\mathrm\{(mrw(?:what|bar|tilde|vec|star|layer|sub)[a-zA-Z0-9]+)\}/g, (_m, sym: string) =>
      denormalizeSymbolToLatex(sym)
    )
    .replace(/\b(mrw(?:what|bar|tilde|vec|star|layer|sub)[a-zA-Z0-9]+)\b/g, (sym: string) =>
      denormalizeSymbolToLatex(sym)
    );
}

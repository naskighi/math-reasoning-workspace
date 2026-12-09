import type { CortexEngineAdapter } from '../adapters/CortexEngineAdapter.js';
import { extractSymbols } from '../adapters/mathJsonEval.js';
import type { ScopeManager } from '../scope/ScopeManager.js';
import type { MathJsonExpression } from '../types/index.js';

export interface MatrixValue {
  kind: 'matrix';
  rows: string[][]; // LaTeX per cell
  numRows: number;
  numCols: number;
}

export interface ScalarValue {
  kind: 'scalar';
  latex: string;
}

export type LinearValue = MatrixValue | ScalarValue;

export interface MatrixEvalResult {
  ok: boolean;
  value?: LinearValue;
  error?: string;
}

const MATRIX_ENV_RE = /^\\begin\{([bpv]matrix)\}([\s\S]*?)\\end\{\1\}$/;

export function containsMatrixSyntax(latex: string): boolean {
  return (
    /\\begin\{[bpv]matrix\}/.test(latex) ||
    /\\det\b/.test(latex) ||
    /\^\s*(?:T|\\top|\\mathsf\{T\}|\{\s*(?:T|\\top|\\mathsf\{T\})\s*\})/.test(latex)
  );
}

export function parseMatrixLiteral(latex: string): MatrixValue | null {
  const m = latex.trim().match(MATRIX_ENV_RE);
  if (!m || m[1] === 'vmatrix') return null;
  return parseMatrixBody(m[2]);
}

function parseMatrixBody(body: string): MatrixValue | null {
  const rawRows = body
    .split(/\\\\|\\cr\b/)
    .map((r) => r.trim())
    .filter((r) => r.length > 0);
  if (rawRows.length === 0) return null;

  const rows = rawRows.map((row) => row.split('&').map((c) => c.trim()));
  const numCols = rows[0].length;
  if (numCols === 0 || rows.some((r) => r.length !== numCols || r.some((c) => c.length === 0))) {
    return null;
  }
  return {
    kind: 'matrix',
    rows,
    numRows: rows.length,
    numCols,
  };
}

/**
 * Evaluates a LaTeX expression that may contain matrices, vectors, transposes,
 * determinants, scalar-matrix products, matrix-matrix products, and matrix sums.
 */
export function evaluateLinearExpression(
  rawLatex: string,
  scope: ScopeManager
): MatrixEvalResult {
  const tokens = tokenizeLinear(rawLatex.trim());
  if (!tokens) {
    return { ok: false, error: 'Expressão matricial inválida.' };
  }

  let pos = 0;

  function peek(): LinearToken | undefined {
    return tokens![pos];
  }
  function next(): LinearToken | undefined {
    return tokens![pos++];
  }

  function parseAddSub(): MatrixEvalResult {
    let left = parseMul();
    if (!left.ok || !left.value) return left;

    while (peek()?.type === 'op' && (peek()!.value === '+' || peek()!.value === '-')) {
      const op = next()!.value;
      const right = parseMul();
      if (!right.ok || !right.value) return right;

      const lv: LinearValue = left.value!;
      const rv: LinearValue = right.value!;

      if (lv.kind === 'matrix' && rv.kind === 'matrix') {
        if (lv.numRows !== rv.numRows || lv.numCols !== rv.numCols) {
          return {
            ok: false,
            error: `Dimensões incompatíveis para ${op === '+' ? 'soma' : 'subtração'}: ${lv.numRows}×${lv.numCols} e ${rv.numRows}×${rv.numCols}.`,
          };
        }
        const rows = lv.rows.map((r, i) =>
          r.map((cell, j) => `(${cell}) ${op} (${rv.rows[i][j]})`)
        );
        left = {
          ok: true,
          value: { kind: 'matrix', rows, numRows: lv.numRows, numCols: lv.numCols },
        };
      } else if (lv.kind === 'scalar' && rv.kind === 'scalar') {
        left = {
          ok: true,
          value: { kind: 'scalar', latex: `(${lv.latex}) ${op} (${rv.latex})` },
        };
      } else {
        return {
          ok: false,
          error: 'Não é possível somar ou subtrair um escalar diretamente com uma matriz.',
        };
      }
    }
    return left;
  }

  function parseMul(): MatrixEvalResult {
    let left = parseUnary();
    if (!left.ok || !left.value) return left;

    while (true) {
      const tk = peek();
      const isExplicitMul = tk?.type === 'op' && tk.value === '*';
      const isImplicitMul =
        tk &&
        (tk.type === 'matrix' || tk.type === 'vmatrix' || tk.type === 'det' || tk.type === 'lparen' || tk.type === 'atom');

      if (!isExplicitMul && !isImplicitMul) break;
      if (isExplicitMul) next();

      const right = parseUnary();
      if (!right.ok || !right.value) return right;

      const l: LinearValue = left.value!;
      const r: LinearValue = right.value!;

      if (l.kind === 'scalar' && r.kind === 'scalar') {
        left = { ok: true, value: { kind: 'scalar', latex: `(${l.latex}) \\cdot (${r.latex})` } };
      } else if (l.kind === 'scalar' && r.kind === 'matrix') {
        left = { ok: true, value: scaleMatrix(r, l.latex) };
      } else if (l.kind === 'matrix' && r.kind === 'scalar') {
        left = { ok: true, value: scaleMatrix(l, r.latex) };
      } else if (l.kind === 'matrix' && r.kind === 'matrix') {
        if (l.numCols !== r.numRows) {
          return {
            ok: false,
            error: `Dimensões incompatíveis para multiplicação matricial: (${l.numRows}×${l.numCols}) · (${r.numRows}×${r.numCols}).`,
          };
        }
        const rows: string[][] = [];
        for (let i = 0; i < l.numRows; i++) {
          const row: string[] = [];
          for (let j = 0; j < r.numCols; j++) {
            const terms: string[] = [];
            for (let k = 0; k < l.numCols; k++) {
              terms.push(`(${l.rows[i][k]}) \\cdot (${r.rows[k][j]})`);
            }
            row.push(terms.join(' + '));
          }
          rows.push(row);
        }
        left = {
          ok: true,
          value: { kind: 'matrix', rows, numRows: l.numRows, numCols: r.numCols },
        };
      }
    }
    return left;
  }

  function parseUnary(): MatrixEvalResult {
    if (peek()?.type === 'op' && peek()!.value === '-') {
      next();
      const inner = parsePostfix();
      if (!inner.ok || !inner.value) return inner;
      if (inner.value.kind === 'matrix') {
        return { ok: true, value: scaleMatrix(inner.value, '-1') };
      }
      return { ok: true, value: { kind: 'scalar', latex: `-(${inner.value.latex})` } };
    }
    return parsePostfix();
  }

  function parsePostfix(): MatrixEvalResult {
    let base = parsePrimary();
    if (!base.ok || !base.value) return base;

    while (peek()?.type === 'transpose') {
      next();
      const cur: LinearValue = base.value!;
      if (cur.kind !== 'matrix') {
        return { ok: false, error: 'Transposta (^T) só pode ser aplicada a matrizes ou vetores.' };
      }
      base = { ok: true, value: transposeMatrix(cur) };
    }
    return base;
  }

  function parsePrimary(): MatrixEvalResult {
    const tk = next();
    if (!tk) return { ok: false, error: 'Expressão matricial incompleta.' };

    if (tk.type === 'matrix') {
      const mat = parseMatrixBody(tk.value);
      return mat ? { ok: true, value: mat } : { ok: false, error: 'Matriz malformada.' };
    }

    if (tk.type === 'vmatrix') {
      const mat = parseMatrixBody(tk.value);
      if (!mat) return { ok: false, error: 'Determinante malformado.' };
      return computeDeterminant(mat);
    }

    if (tk.type === 'det') {
      const arg = parsePostfix();
      if (!arg.ok || !arg.value) return arg;
      if (arg.value.kind !== 'matrix') {
        return { ok: false, error: 'det() exige uma matriz quadrada.' };
      }
      return computeDeterminant(arg.value);
    }

    if (tk.type === 'lparen') {
      const inner = parseAddSub();
      if (!inner.ok) return inner;
      if (peek()?.type !== 'rparen') {
        return { ok: false, error: 'Parêntese não fechado na expressão matricial.' };
      }
      next();
      return inner;
    }

    if (tk.type === 'atom') {
      // Check if this atom is a matrix variable registered in ScopeManager
      const v = scope.getVariable(tk.value);
      if (v) {
        const mat = parseMatrixLiteral(v.rhsLatex);
        if (mat) return { ok: true, value: mat };
      }
      return { ok: true, value: { kind: 'scalar', latex: tk.value } };
    }

    return { ok: false, error: `Token inesperado: "${tk.value}".` };
  }

  const res = parseAddSub();
  if (res.ok && pos < tokens.length) {
    return { ok: false, error: `Trecho inesperado após expressão: "${tokens[pos].value}".` };
  }
  return res;
}

function scaleMatrix(mat: MatrixValue, scalarLatex: string): MatrixValue {
  return {
    kind: 'matrix',
    numRows: mat.numRows,
    numCols: mat.numCols,
    rows: mat.rows.map((r) => r.map((c) => `(${scalarLatex}) \\cdot (${c})`)),
  };
}

function transposeMatrix(mat: MatrixValue): MatrixValue {
  const rows: string[][] = [];
  for (let j = 0; j < mat.numCols; j++) {
    const row: string[] = [];
    for (let i = 0; i < mat.numRows; i++) {
      row.push(mat.rows[i][j]);
    }
    rows.push(row);
  }
  return {
    kind: 'matrix',
    rows,
    numRows: mat.numCols,
    numCols: mat.numRows,
  };
}

function computeDeterminant(mat: MatrixValue): MatrixEvalResult {
  if (mat.numRows !== mat.numCols) {
    return {
      ok: false,
      error: `Determinante exige matriz quadrada (recebido ${mat.numRows}×${mat.numCols}).`,
    };
  }
  if (mat.numRows > 4) {
    return {
      ok: false,
      error: 'Determinante simbólico nativo suporta matrizes de até 4×4.',
    };
  }
  return {
    ok: true,
    value: { kind: 'scalar', latex: detLatex(mat.rows) },
  };
}

function detLatex(rows: string[][]): string {
  const n = rows.length;
  if (n === 1) return `(${rows[0][0]})`;
  if (n === 2) {
    return `((${rows[0][0]}) \\cdot (${rows[1][1]}) - (${rows[0][1]}) \\cdot (${rows[1][0]}))`;
  }
  const terms: string[] = [];
  for (let col = 0; col < n; col++) {
    const sub = rows
      .slice(1)
      .map((r) => r.filter((_v, idx) => idx !== col));
    const sign = col % 2 === 0 ? '+' : '-';
    terms.push(`${sign} (${rows[0][col]}) \\cdot (${detLatex(sub)})`);
  }
  return `(${terms.join(' ').replace(/^\+\s*/, '')})`;
}

export async function checkMatrixEquivalence(
  a: MatrixValue,
  b: MatrixValue,
  adapter: CortexEngineAdapter,
  signal?: AbortSignal
): Promise<{ equivalent: boolean; method: string; message?: string }> {
  if (a.numRows !== b.numRows || a.numCols !== b.numCols) {
    return {
      equivalent: false,
      method: 'symbolic',
      message: `Dimensões diferentes: esperado ${a.numRows}×${a.numCols}, informado ${b.numRows}×${b.numCols}.`,
    };
  }

  for (let i = 0; i < a.numRows; i++) {
    for (let j = 0; j < a.numCols; j++) {
      const pa = await adapter.parse(a.rows[i][j]);
      const pb = await adapter.parse(b.rows[i][j]);
      if (!pa.valid || !pb.valid || pa.canonicalJson === undefined || pb.canonicalJson === undefined) {
        return {
          equivalent: false,
          method: 'symbolic',
          message: `Entrada inválida na posição (${i + 1}, ${j + 1}).`,
        };
      }
      const eq = await adapter.checkEquivalence(pa.canonicalJson, pb.canonicalJson, undefined, signal);
      if (eq.equivalent !== true) {
        return {
          equivalent: false,
          method: eq.method,
          message: `Valor incorreto na posição (${i + 1}, ${j + 1}) da matriz.`,
        };
      }
    }
  }

  return { equivalent: true, method: 'symbolic' };
}

export async function isMatrixSimplified(
  mat: MatrixValue,
  adapter: CortexEngineAdapter
): Promise<boolean> {
  for (const row of mat.rows) {
    for (const cell of row) {
      const parsed = await adapter.parse(cell);
      if (!parsed.valid || parsed.rawJson === undefined || parsed.canonicalJson === undefined) {
        return false;
      }
      const hasVar = extractSymbols(parsed.canonicalJson).size > 0;
      if (!adapter.isSimplified(parsed.rawJson, hasVar)) {
        return false;
      }
    }
  }
  return true;
}

export function matrixToJson(mat: MatrixValue): MathJsonExpression {
  return ['Matrix', ['List', ...mat.rows.map((r) => ['List', ...r])]];
}

interface LinearToken {
  type: 'matrix' | 'vmatrix' | 'det' | 'op' | 'transpose' | 'lparen' | 'rparen' | 'atom';
  value: string;
}

function tokenizeLinear(input: string): LinearToken[] | null {
  const tokens: LinearToken[] = [];
  let i = 0;

  while (i < input.length) {
    if (/\s/.test(input[i])) {
      i++;
      continue;
    }

    // \begin{bmatrix}...\end{bmatrix}
    if (input.startsWith('\\begin{', i)) {
      const m = input.slice(i).match(/^\\begin\{([bpv]matrix)\}([\s\S]*?)\\end\{\1\}/);
      if (!m) return null;
      tokens.push({
        type: m[1] === 'vmatrix' ? 'vmatrix' : 'matrix',
        value: m[2],
      });
      i += m[0].length;
      continue;
    }

    // \det
    if (input.startsWith('\\det', i) && !/[a-zA-Z]/.test(input[i + 4] || '')) {
      tokens.push({ type: 'det', value: '\\det' });
      i += 4;
      continue;
    }

    // Transpose: ^T, ^{\top}, ^{\mathsf{T}}
    const tMatch = input.slice(i).match(/^\^\s*(?:T|\\top|\\mathsf\{T\}|\{\s*(?:T|\\top|\\mathsf\{T\})\s*\})/);
    if (tMatch) {
      tokens.push({ type: 'transpose', value: '^T' });
      i += tMatch[0].length;
      continue;
    }

    // \cdot or *
    if (input.startsWith('\\cdot', i)) {
      tokens.push({ type: 'op', value: '*' });
      i += 5;
      continue;
    }
    if (input[i] === '*' || input[i] === '+' || input[i] === '-') {
      tokens.push({ type: 'op', value: input[i] });
      i++;
      continue;
    }

    if (input[i] === '(') {
      tokens.push({ type: 'lparen', value: '(' });
      i++;
      continue;
    }
    if (input[i] === ')') {
      tokens.push({ type: 'rparen', value: ')' });
      i++;
      continue;
    }

    // Atom: number or scalar/matrix identifier or simple fraction/power until next delimiter/op or ^T
    const atomMatch = input.slice(i).match(/^(?:\\frac\{[^}]+\}\{[^}]+\}|[a-zA-Z0-9_.\\{}]+(?:\^(?!\s*(?:T|\\top|\\mathsf\{T\}|\{\s*(?:T|\\top|\\mathsf\{T\})\s*\}))[a-zA-Z0-9_.\\{}]+)?)/);
    if (atomMatch) {
      tokens.push({ type: 'atom', value: atomMatch[0] });
      i += atomMatch[0].length;
      continue;
    }

    return null;
  }

  return tokens;
}

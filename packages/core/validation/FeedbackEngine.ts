import type { AssertionFeedback, MathExpectedResult } from '../types/index.js';

export type ErrorCategory =
  | 'arithmetic_or_eval'
  | 'derivative_error'
  | 'scope_override'
  | 'contradiction'
  | 'unknown_function'
  | 'equality_false'
  | 'unsimplified';

export function buildErrorFeedback(
  category: ErrorCategory,
  context?: {
    fnName?: string;
    contradictsSequence?: number;
    contradictsLatex?: string;
    matchedGoal?: MathExpectedResult;
    allowRevealReference?: boolean;
  }
): AssertionFeedback {
  const authorHints = context?.matchedGoal?.hints?.filter(Boolean) ?? [];

  if (category === 'scope_override') {
    const fn = context?.fnName ?? 'f';
    return {
      message: `A definição de ${fn} pertence ao enunciado e não é equivalente ao que você escreveu.`,
      detail: 'Você não pode redefinir uma função do enunciado; verifique os termos originais.',
      severity: 'error',
      hints:
        authorHints.length > 0
          ? authorHints
          : [
              `Confira a expressão original de ${fn} nas definições do exercício.`,
              `Se quiser testar valores específicos, use um ponto numérico como ${fn}(1) = ...`,
            ],
    };
  }

  if (category === 'contradiction') {
    const seq = context?.contradictsSequence ?? 1;
    const prev = context?.contradictsLatex ?? '';
    return {
      message: `Esta afirmação contradiz a etapa #${seq} (${prev}).`,
      detail: 'Duas etapas válidas sobre o mesmo alvo não podem resultar em valores diferentes.',
      severity: 'error',
      hints: [
        `Compare o resultado desta linha com a etapa #${seq}.`,
        'Se a etapa anterior estiver errada, edite ou remova-a para revalidar a sequência.',
      ],
    };
  }

  if (category === 'unknown_function') {
    const fn = context?.fnName ?? 'função';
    return {
      message: `A função "${fn}" não foi definida no enunciado nem em etapas anteriores.`,
      severity: 'error',
      hints: [
        'Use apenas funções definidas no enunciado ou declare uma função auxiliar antes.',
      ],
    };
  }

  if (category === 'derivative_error') {
    const autoHints = [
      'Há um erro na aplicação das regras de derivação.',
      'Revise cada termo: regra da potência, constantes (derivada = 0) ou Regra da Cadeia se for função composta.',
    ];
    if (context?.allowRevealReference && context?.matchedGoal?.latex) {
      autoHints.push(`Forma de referência esperada: ${context.matchedGoal.latex}`);
    }
    return {
      message: 'A derivada informada não equivale à derivada esperada para esta função.',
      severity: 'error',
      hints: authorHints.length > 0 ? authorHints : autoHints,
    };
  }

  if (category === 'arithmetic_or_eval') {
    const autoHints = [
      'O valor calculado não corresponde à substituição correta na expressão.',
      'Substitua a variável passo a passo e faça cada operação aritmética separadamente.',
    ];
    if (context?.allowRevealReference && context?.matchedGoal?.latex) {
      autoHints.push(`Forma de referência esperada: ${context.matchedGoal.latex}`);
    }
    return {
      message: 'O resultado da avaliação não está correto.',
      severity: 'error',
      hints: authorHints.length > 0 ? authorHints : autoHints,
    };
  }

  if (category === 'unsimplified') {
    return {
      message: 'Passo intermediário válido! Agora simplifique a expressão para concluir a meta.',
      severity: 'info',
      hints: ['Execute as operações numéricas ou agrupe termos semelhantes até a forma final.'],
    };
  }

  return {
    message: 'Os dois lados da igualdade não são equivalentes.',
    severity: 'error',
    hints:
      authorHints.length > 0
        ? authorHints
        : [
            'Verifique sinais, expoentes e distribuições nos dois lados da igualdade.',
          ],
  };
}

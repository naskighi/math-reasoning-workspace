# Estratégia de Validação — `packages/core`

## Pipeline de Validação

1. **Pré-validação sintática (`preValidateLatex`)**:
   - Verifica delimitadores balanceados (`()`, `{}`, `[]`), operadores pendentes ao final (`2x +`), igualdades múltiplas (`a = b = c`) e tamanho máximo.
   - Normaliza `\prime` / `^{\prime}`, `\left` / `\right`, `\cdot` / `\times` e `\mathrm{e}`.
   - Vírgula decimal `pt-BR`: convertida apenas quando `decimalSeparator: ","` está ativo e fora de listas de argumentos de função (preservando `f(1, 2)`).
   - Em caso de `invalid_syntax`, a etapa **não é adicionada** ao histórico e o texto permanece no editor.

2. **Classificação de Intenção (`IntentClassifier`)**:
   - `evaluation`: `f(1) = ...`, `f(1, 2) = ...`
   - `derivative`: `f'(x) = ...`, `f''(x) = ...`, `f'(1) = ...`, `\frac{\partial f}{\partial x} = ...`, `\frac{\partial^2 f}{\partial x \partial y} = ...`, `dL/dw = ...`, `\nabla f(1, 2) = ...`
   - `auxiliary_definition`: `a = 1`, `u = 3x + 2`, `\hat{y} = w \cdot x`, `g(x, y) = ...`, `A = \begin{bmatrix}...\end{bmatrix}`
   - `equality`: igualdades algébricas, integrais (`\int`, `\int_a^b`), limites (`\lim_{x\to a}`) e operações matriciais (`A \cdot v`, `A^T`, `\det(A)`)
   - `expression`: expressão sem `=`

3. **Notações de IA, Escopo Encadeado e Ativações**:
   - Decoradores (`\hat{y}`, `ŷ`, `\bar{x}`, `\tilde{y}`, `\vec{v}`, `y^*`) e índices de camada (`z^{(1)}`, `a^{[2]}`) são mapeados de forma reversível para símbolos escalares seguros.
   - Variáveis auxiliares declaradas pelo aluno são substituídas recursivamente (até 10 níveis) nas etapas seguintes.
   - Funções de ativação (`\text{ReLU}`, `\text{sigmoid}`, `\max`, `\min`) são suportadas nativamente sem liberar `\text{...}` arbitrário.
   - Definições do exercício são travadas (`locked: true`). Tentar escrever `f(x) = 16` quando `f(x) = x^2 + 12x + 2` é avaliado como afirmação falsa, nunca sobrescrevendo `f`.
   - Na variante `scratchpad`, todas as definições do aluno são livres (`locked: false`).

4. **Equivalência em 2 Camadas (Zero `eval` / `new Function`)**:
   - **Camada 1 (Simbólica):** `lhs - rhs` simplificado/expandido pelo `CortexEngineAdapter`.
   - **Camada 2 (Refutação numérica segura via AST):** avaliador puro `evaluateMathJson` sobre a árvore MathJSON com orçamento de nós (`maxNodes`). Em modo `strict`, coincidência numérica isolada não substitui prova simbólica.

5. **Passo Intermediário vs. Meta Concluída (`isSimplified`)**:
   - Estrito para expressões numéricas puras (`1^2 + 12 + 2` -> `intermediate`, `15` -> `goal_match`).
   - Pragmático para expressões algébricas (aceita tanto `4(2x + 1)` quanto `8x + 4`).

6. **Coerência e Cascata de Revalidação**:
   - Contradições sobre o mesmo alvo são marcadas com `stepKind: "contradiction"` referenciando a etapa anterior.
   - Edição ou remoção de uma etapa $k$ cancela validações em andamento via `AbortController` e revalida todas as etapas em ordem sequencial.

# API Pública — `<math-reasoning-workspace>`

## Propriedades e Atributos

| Propriedade | Atributo | Tipo | Padrão | Descrição |
|---|---|---|---|---|
| `exercise` | — | `MathExercise` | `{ id: 'scratchpad', ... }` | Configuração do exercício. Também pode ser passada via `<script type="application/json">` filho. |
| `mode` | `mode` | `'guided' \| 'strict' \| 'exploratory'` | `'guided'` | Modo de validação ativo. |
| `variant` | `variant` | `'exercise' \| 'scratchpad'` | `'exercise'` | Variante estruturada (`exercise`) ou rascunho livre (`scratchpad`). |
| `engineAdapter` | — | `MathEngineAdapter` | `CortexEngineAdapter` | Permite injetar um motor simbólico customizado. |
| `readonly` | `readonly` | `boolean` | `false` | Bloqueia adição, edição e remoção. |
| `locale` | `locale` | `string` | `'pt-BR'` | Idioma da interface. |
| `theme` | `theme` | `'light' \| 'dark' \| Record<string, string>` | `'light'` | Tema visual ou mapa de CSS Custom Properties (`--mrw-*`). |
| `fontsDirectory` | `fonts-directory` | `string \| null` | `null` | Caminho local para as fontes do MathLive (evita dependência de CDN). |

## Métodos Públicos

- `setExercise(exercise: MathExercise): Promise<void>`
- `addAssertion(latex: string): Promise<MathAssertion>`
- `updateAssertion(id: string, latex: string): Promise<MathAssertion>`
- `removeAssertion(id: string): Promise<void>`
- `getAssertions(): MathAssertion[]`
- `getResult(): MathExerciseResult`
- `restoreResult(snapshot: MathExerciseResult): Promise<void>`
- `reset(): void`
- `focusEditor(): void`

## Eventos DOM (`bubbles: true, composed: true`)

- `math-workspace-ready` — `{ exerciseId, variant, mode }`
- `assertion-validation-started` — `{ latex, id? }`
- `assertion-added` — `{ assertion }`
- `assertion-changed` — `{ assertion }`
- `assertion-removed` — `{ id }`
- `assertion-validated` — `{ assertion }`
- `exercise-completed` — `{ result }`
- `workspace-error` — `{ message, error? }`

# MathReasoningWorkspace

Componente web independente e agnóstico a framework (`<math-reasoning-workspace>`) para construção e validação simbólica passo a passo de raciocínio matemático em aulas online.

Construído com **MathLive** (edição e renderização matemática unificada, sem KaTeX) e **CortexJS Compute Engine** (motor simbólico padrão isolado via adaptador plugável).

## Instalação

```bash
npm install math-reasoning-workspace
```

Ou via GitHub:

```bash
npm install github:naskighi/math-reasoning-workspace#v0.1.0
```

## Uso rápido (HTML puro)

```html
<math-reasoning-workspace fonts-directory="../dist/fonts">
  <script type="application/json">
    {
      "id": "ex-1",
      "title": "Função e Derivada",
      "statement": "Considere $f(x) = x^2 + 12x + 2$. Determine $f(1)$ e $f'(x)$.",
      "definitions": [
        { "id": "d1", "name": "f", "expression": "f(x) = x^2 + 12x + 2" }
      ],
      "validation": { "mode": "guided" },
      "expectedResults": [
        { "id": "g1", "latex": "f(1) = 15", "requireSimplified": true },
        { "id": "g2", "latex": "f'(x) = 2x + 12", "requireSimplified": true }
      ]
    }
  </script>
</math-reasoning-workspace>

<script src="../dist/math-reasoning-workspace.iife.js"></script>
```

## Modo Rascunho Livre (`scratchpad`)

```html
<math-reasoning-workspace
  variant="scratchpad"
  fonts-directory="../dist/fonts"
></math-reasoning-workspace>
```

No modo `scratchpad`, o aluno pode declarar suas próprias funções (`f(x) = ...`), derivar, testar igualdades e simplificar expressões livremente sem enunciado ou metas travadas.

## Scripts

- `npm run typecheck` — verificação TypeScript
- `npm test` — testes unitários (`core`) e integração (`web-component`)
- `npm run build` — gera `dist/math-reasoning-workspace.es.js`, `dist/math-reasoning-workspace.iife.js`, `dist/core.es.js`, `.d.ts` e `dist/fonts/`

## Documentação

- [API do Web Component e Contratos](./docs/API.md)
- [Estratégia de Validação Simbólica](./docs/VALIDATION.md)
- [Exemplo Standalone](./examples/standalone.html)

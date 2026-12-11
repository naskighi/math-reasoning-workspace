/**
 * Funcoes abstratas (nao definidas pelo usuario), como \varphi(z), \sigma(z) ou f'(z).
 *
 * O motor simbolico nao sabe derivar funcoes desconhecidas: \varphi vira a constante "razao aurea"
 * e \varphi'(z) vira um no de erro. Para poder validar passos como a regra da cadeia
 * (da/dw = \varphi'(z) * x, com a = \varphi(z) e z = w x + b), cada funcao abstrata e trocada,
 * so para a validacao, por uma funcao concreta "generica" e pela derivada exata dela.
 * Se o passo vale para a funcao generica e a expressao nao depende dela, vale para qualquer funcao.
 */
/** Nomes (ex.: "f", "\\varphi") que aparecem com derivada (') em alguma etapa. */
export declare function collectPrimedNames(latexes: string[]): Set<string>;
/** Nomes que o usuario define explicitamente, como `f(x) = ...` ou `\varphi(z) = ...`. */
export declare function collectDefinedHeads(latexes: string[]): Set<string>;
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
export declare function rewriteAbstractFunctions(latex: string, ctx: AbstractFunctionContext): string;

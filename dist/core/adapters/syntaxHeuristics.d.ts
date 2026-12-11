/**
 * Distingue "erro de sintaxe do usuario" de "notacao que o motor simbolico nao entende".
 */
/** A mensagem generica do motor quando uma expressao vira no de erro. */
export declare function isUnrecognizedExpressionError(error: string | undefined): boolean;
/**
 * Verificacao estrutural simples: delimitadores balanceados e sem operador pendente.
 * Se passa aqui e o motor ainda rejeita, o problema e suporte do motor, nao digitacao.
 */
export declare function looksStructurallyValid(latex: string): boolean;

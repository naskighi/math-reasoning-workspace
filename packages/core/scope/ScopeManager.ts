import type { MathDefinition, MathJsonExpression } from '../types/index.js';

export interface RegisteredFunction {
  name: string;
  paramName: string;
  paramNames: string[];
  rhsLatex: string;
  canonicalRhs?: MathJsonExpression;
  locked: boolean;
  sourceId?: string;
}

export interface RegisteredVariable {
  name: string;
  rhsLatex: string;
  canonicalRhs?: MathJsonExpression;
  locked: boolean;
  sequence?: number;
}

/**
 * Manages locked exercise definitions and student-declared auxiliary definitions.
 * Supports single and multivariable functions (`f(x)`, `f(x, y)`), chained auxiliary
 * variables (`u = 3x + 2`, `\hat{y} = w x`), and matrices stored by variable name.
 */
export class ScopeManager {
  private functions = new Map<string, RegisteredFunction>();
  private variables = new Map<string, RegisteredVariable>();

  clear(): void {
    this.functions.clear();
    this.variables.clear();
  }

  clearUnlocked(): void {
    for (const [k, v] of this.functions.entries()) {
      if (!v.locked) this.functions.delete(k);
    }
    for (const [k, v] of this.variables.entries()) {
      if (!v.locked) this.variables.delete(k);
    }
  }

  registerLockedDefinition(
    def: MathDefinition,
    parsed: {
      kind: 'function' | 'variable';
      name: string;
      paramName?: string;
      paramNames?: string[];
      rhsLatex: string;
      canonicalRhs?: MathJsonExpression;
    }
  ): void {
    if (parsed.kind === 'function') {
      const params =
        parsed.paramNames && parsed.paramNames.length > 0
          ? parsed.paramNames
          : [parsed.paramName || 'x'];
      this.functions.set(parsed.name, {
        name: parsed.name,
        paramName: params[0],
        paramNames: params,
        rhsLatex: parsed.rhsLatex,
        canonicalRhs: parsed.canonicalRhs,
        locked: true,
        sourceId: def.id,
      });
    } else {
      this.variables.set(parsed.name, {
        name: parsed.name,
        rhsLatex: parsed.rhsLatex,
        canonicalRhs: parsed.canonicalRhs,
        locked: true,
      });
    }
  }

  registerAuxiliaryFunction(
    name: string,
    paramNameOrList: string | string[],
    rhsLatex: string,
    canonicalRhs?: MathJsonExpression
  ): boolean {
    const existing = this.functions.get(name);
    if (existing?.locked) return false;
    const params = Array.isArray(paramNameOrList)
      ? paramNameOrList
      : [paramNameOrList || 'x'];
    this.functions.set(name, {
      name,
      paramName: params[0],
      paramNames: params,
      rhsLatex,
      canonicalRhs,
      locked: false,
    });
    return true;
  }

  registerAuxiliaryVariable(
    name: string,
    rhsLatex: string,
    canonicalRhs?: MathJsonExpression,
    sequence?: number
  ): boolean {
    const existing = this.variables.get(name);
    if (existing?.locked) return false;
    this.variables.set(name, {
      name,
      rhsLatex,
      canonicalRhs,
      locked: false,
      sequence,
    });
    return true;
  }

  getFunction(name: string): RegisteredFunction | undefined {
    return this.functions.get(name);
  }

  getVariable(name: string): RegisteredVariable | undefined {
    return this.variables.get(name);
  }

  isLockedFunction(name: string): boolean {
    return Boolean(this.functions.get(name)?.locked);
  }

  isLockedVariable(name: string): boolean {
    return Boolean(this.variables.get(name)?.locked);
  }

  listFunctions(): RegisteredFunction[] {
    return Array.from(this.functions.values());
  }

  listVariables(): RegisteredVariable[] {
    return Array.from(this.variables.values());
  }

  getVariableSubstitutions(): Record<string, MathJsonExpression> {
    const out: Record<string, MathJsonExpression> = {};
    for (const [k, v] of this.variables.entries()) {
      if (v.canonicalRhs !== undefined) {
        out[k] = v.canonicalRhs;
      }
    }
    return out;
  }
}

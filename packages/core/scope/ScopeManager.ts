import type { MathDefinition, MathJsonExpression } from '../types/index.js';

export interface RegisteredFunction {
  name: string;
  paramName: string;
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
 * In `exercise` variant, exercise definitions are immutable: student attempts to
 * write `f(x) = ...` never overwrite `f`.
 * In `scratchpad` variant, students can freely declare and update functions/variables.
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
      rhsLatex: string;
      canonicalRhs?: MathJsonExpression;
    }
  ): void {
    if (parsed.kind === 'function') {
      this.functions.set(parsed.name, {
        name: parsed.name,
        paramName: parsed.paramName || 'x',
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
    paramName: string,
    rhsLatex: string,
    canonicalRhs?: MathJsonExpression
  ): boolean {
    const existing = this.functions.get(name);
    if (existing?.locked) return false;
    this.functions.set(name, {
      name,
      paramName,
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
}

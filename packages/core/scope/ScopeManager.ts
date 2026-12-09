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
  kind?: 'binding' | 'equation';
}

export class ScopeNode {
  readonly parent: ScopeNode | null;
  readonly depth: number;
  readonly functions = new Map<string, RegisteredFunction>();
  readonly variables = new Map<string, RegisteredVariable>();
  readonly assertionIds = new Set<string>();

  constructor(parent: ScopeNode | null = null, depth = 0) {
    this.parent = parent;
    this.depth = depth;
  }

  resolveFunction(name: string): RegisteredFunction | undefined {
    let cur: ScopeNode | null = this;
    while (cur) {
      const found = cur.functions.get(name);
      if (found) return found;
      cur = cur.parent;
    }
    return undefined;
  }

  resolveVariable(name: string): RegisteredVariable | undefined {
    let cur: ScopeNode | null = this;
    while (cur) {
      const found = cur.variables.get(name);
      if (found) return found;
      cur = cur.parent;
    }
    return undefined;
  }

  listFunctions(): RegisteredFunction[] {
    const merged = new Map<string, RegisteredFunction>();
    const chain: ScopeNode[] = [];
    let cur: ScopeNode | null = this;
    while (cur) {
      chain.unshift(cur);
      cur = cur.parent;
    }
    for (const node of chain) {
      for (const [k, v] of node.functions.entries()) {
        merged.set(k, v);
      }
    }
    return Array.from(merged.values());
  }

  listVariables(): RegisteredVariable[] {
    const merged = new Map<string, RegisteredVariable>();
    const chain: ScopeNode[] = [];
    let cur: ScopeNode | null = this;
    while (cur) {
      chain.unshift(cur);
      cur = cur.parent;
    }
    for (const node of chain) {
      for (const [k, v] of node.variables.entries()) {
        merged.set(k, v);
      }
    }
    return Array.from(merged.values());
  }
}

/**
 * Manages locked exercise definitions and student-declared auxiliary definitions
 * across nested lexical scopes (`ScopeNode`).
 * Supports single and multivariable functions (`f(x)`, `f(x, y)`), chained auxiliary
 * variables (`u = 3x + 2`, `\hat{y} = w x`), shadowing in child blocks, and conflict checks.
 */
export class ScopeManager {
  private root = new ScopeNode(null, 0);
  private stack: ScopeNode[] = [this.root];

  private get active(): ScopeNode {
    return this.stack[this.stack.length - 1];
  }

  getActiveDepth(): number {
    return this.active.depth;
  }

  recordAssertion(id: string): void {
    this.active.assertionIds.add(id);
  }

  isAssertionInActiveChain(id: string): boolean {
    let cur: ScopeNode | null = this.active;
    while (cur) {
      if (cur.assertionIds.has(id)) return true;
      cur = cur.parent;
    }
    return false;
  }

  enterScopeAtDepth(targetDepth: number): ScopeNode {
    const clamped = Math.max(0, Math.min(4, targetDepth));
    if (clamped === 0) {
      // Returning to root level preserves root definitions unless cleared,
      // or pops any child subblocks.
      this.stack = [this.root];
      return this.root;
    }
    while (this.stack.length > 1 && this.stack[this.stack.length - 1].depth >= clamped) {
      this.stack.pop();
    }
    const parent = this.stack[this.stack.length - 1];
    const node = new ScopeNode(parent, clamped);
    this.stack.push(node);
    return node;
  }

  clear(): void {
    this.root = new ScopeNode(null, 0);
    this.stack = [this.root];
  }

  clearUnlocked(): void {
    for (const [k, v] of this.root.functions.entries()) {
      if (!v.locked) this.root.functions.delete(k);
    }
    for (const [k, v] of this.root.variables.entries()) {
      if (!v.locked) this.root.variables.delete(k);
    }
    this.stack = [this.root];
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
      this.root.functions.set(parsed.name, {
        name: parsed.name,
        paramName: params[0],
        paramNames: params,
        rhsLatex: parsed.rhsLatex,
        canonicalRhs: parsed.canonicalRhs,
        locked: true,
        sourceId: def.id,
      });
    } else {
      this.root.variables.set(parsed.name, {
        name: parsed.name,
        rhsLatex: parsed.rhsLatex,
        canonicalRhs: parsed.canonicalRhs,
        locked: true,
        kind: 'equation',
      });
    }
  }

  registerAuxiliaryFunction(
    name: string,
    paramNameOrList: string | string[],
    rhsLatex: string,
    canonicalRhs?: MathJsonExpression
  ): boolean {
    const existing = this.active.resolveFunction(name);
    if (existing?.locked) return false;
    const params = Array.isArray(paramNameOrList)
      ? paramNameOrList
      : [paramNameOrList || 'x'];
    this.active.functions.set(name, {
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
    sequence?: number,
    kind: 'binding' | 'equation' = 'equation'
  ): boolean {
    const existing = this.active.resolveVariable(name);
    if (existing?.locked) return false;
    this.active.variables.set(name, {
      name,
      rhsLatex,
      canonicalRhs,
      locked: false,
      sequence,
      kind,
    });
    return true;
  }

  getLocalVariable(name: string): RegisteredVariable | undefined {
    return this.active.variables.get(name);
  }

  getFunction(name: string): RegisteredFunction | undefined {
    return this.active.resolveFunction(name);
  }

  getVariable(name: string): RegisteredVariable | undefined {
    return this.active.resolveVariable(name);
  }

  isLockedFunction(name: string): boolean {
    return Boolean(this.active.resolveFunction(name)?.locked);
  }

  isLockedVariable(name: string): boolean {
    return Boolean(this.active.resolveVariable(name)?.locked);
  }

  listFunctions(): RegisteredFunction[] {
    return this.active.listFunctions();
  }

  listVariables(): RegisteredVariable[] {
    return this.active.listVariables();
  }

  getVariableSubstitutions(): Record<string, MathJsonExpression> {
    const out: Record<string, MathJsonExpression> = {};
    for (const v of this.active.listVariables()) {
      if (v.canonicalRhs !== undefined) {
        out[v.name] = v.canonicalRhs;
      }
    }
    return out;
  }
}

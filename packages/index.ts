import { registerMathReasoningWorkspace } from './web-component/index.js';

export * from '@mrw/core';
export {
  MathReasoningWorkspaceElement,
  registerMathReasoningWorkspace,
} from './web-component/index.js';

// Auto-register <math-reasoning-workspace> when loaded in a browser environment
if (typeof window !== 'undefined' && typeof customElements !== 'undefined') {
  registerMathReasoningWorkspace();
}

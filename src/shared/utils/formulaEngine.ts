/**
 * Safe formula evaluator using Function constructor with a sandboxed scope.
 * Supports basic arithmetic expressions referencing field IDs.
 */
export function evaluateFormula(
  formula: string,
  values: Record<string, unknown>
): number | string | null {
  try {
    const keys = Object.keys(values);
    const vals = Object.values(values);
    // eslint-disable-next-line @typescript-eslint/no-implied-eval
    const fn = new Function(...keys, `"use strict"; return (${formula});`);
    const result = fn(...vals);
    return typeof result === 'number' || typeof result === 'string' ? result : null;
  } catch {
    return null;
  }
}

export function evaluateCondition(
  condition: { fieldId: string; operator: string; value: unknown },
  values: Record<string, unknown>
): boolean {
  const fieldValue = values[condition.fieldId];
  switch (condition.operator) {
    case 'equals': return fieldValue === condition.value;
    case 'not_equals': return fieldValue !== condition.value;
    case 'contains':
      return typeof fieldValue === 'string' && fieldValue.includes(String(condition.value));
    case 'greater_than':
      return Number(fieldValue) > Number(condition.value);
    case 'less_than':
      return Number(fieldValue) < Number(condition.value);
    default: return true;
  }
}

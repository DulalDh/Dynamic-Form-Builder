export type FieldType =
  | 'text'
  | 'number'
  | 'email'
  | 'select'
  | 'checkbox'
  | 'radio'
  | 'date'
  | 'file';

export interface FieldOption {
  label: string;
  value: string;
}

export interface ConditionSchema {
  fieldId: string;
  operator: 'equals' | 'not_equals' | 'contains' | 'greater_than' | 'less_than';
  value: string | number | boolean;
}

export interface ValidationSchema {
  minLength?: number;
  maxLength?: number;
  min?: number;
  max?: number;
  pattern?: string;
  patternMessage?: string;
}

export interface FieldSchema {
  id: string;
  type: FieldType;
  label: string;
  placeholder?: string;
  required?: boolean;
  disabled?: boolean;
  grid?: number;
  options?: FieldOption[];
  condition?: ConditionSchema;
  validation?: ValidationSchema;
  formula?: string;
  defaultValue?: string | number | boolean;
}

export interface FormSchema {
  id: string;
  name: string;
  description?: string;
  version: number;
  fields: FieldSchema[];
  createdAt: string;
  updatedAt: string;
}

export interface FormSubmission {
  id: string;
  formId: string;
  data: Record<string, unknown>;
  submittedAt: string;
}

export interface PaginationState {
  page: number;
  limit: number;
  total: number;
}

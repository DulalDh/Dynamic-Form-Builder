import type { FieldType } from '../types';

export const API_BASE_URL = 'http://localhost:3001';

export const FIELD_TYPES: { type: FieldType; label: string; icon: string }[] = [
  { type: 'text', label: 'Text Input', icon: '📝' },
  { type: 'number', label: 'Number Input', icon: '🔢' },
  { type: 'email', label: 'Email Input', icon: '📧' },
  { type: 'select', label: 'Select Dropdown', icon: '📋' },
  { type: 'checkbox', label: 'Checkbox', icon: '☑️' },
  { type: 'radio', label: 'Radio Group', icon: '🔘' },
  { type: 'date', label: 'Date Picker', icon: '📅' },
  { type: 'file', label: 'File Upload', icon: '📎' },
];

export const GRID_COLUMNS = [
  { label: 'Full Width (12)', value: 12 },
  { label: 'Half (6)', value: 6 },
  { label: 'One Third (4)', value: 4 },
  { label: 'Two Thirds (8)', value: 8 },
  { label: 'Quarter (3)', value: 3 },
];

export const DEFAULT_FIELD_GRID = 12;

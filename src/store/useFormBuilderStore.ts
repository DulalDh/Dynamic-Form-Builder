import { create } from 'zustand';
import type { FieldSchema, FormSchema } from '../shared/types';
import { v4 as uuidv4 } from 'uuid';
import { DEFAULT_FIELD_GRID } from '../shared/constants';

interface FormBuilderState {
  form: FormSchema | null;
  selectedFieldId: string | null;
  isDirty: boolean;
  history: FormSchema[];
  historyIndex: number;
  // Actions
  setForm: (form: FormSchema) => void;
  setSelectedFieldId: (id: string | null) => void;
  addField: (type: FieldSchema['type']) => void;
  updateField: (id: string, updates: Partial<FieldSchema>) => void;
  removeField: (id: string) => void;
  reorderFields: (fields: FieldSchema[]) => void;
  updateFormMeta: (meta: Partial<Pick<FormSchema, 'name' | 'description'>>) => void;
  resetForm: () => void;
  markClean: () => void;
  undo: () => void;
  redo: () => void;
  canUndo: () => boolean;
  canRedo: () => boolean;
}

function pushHistory(state: FormBuilderState, newForm: FormSchema): Partial<FormBuilderState> {
  const newHistory = state.history.slice(0, state.historyIndex + 1);
  newHistory.push(newForm);
  const trimmed = newHistory.slice(-50);
  return {
    history: trimmed,
    historyIndex: trimmed.length - 1,
  };
}

export const useFormBuilderStore = create<FormBuilderState>()((set, get) => ({
  form: null,
  selectedFieldId: null,
  isDirty: false,
  history: [],
  historyIndex: -1,

  setForm: (form) =>
    set({ form, isDirty: false, selectedFieldId: null, history: [form], historyIndex: 0 }),

  setSelectedFieldId: (id) => set({ selectedFieldId: id }),

  addField: (type) =>
    set((state) => {
      if (!state.form) return state;
      const newField: FieldSchema = {
        id: uuidv4(),
        type,
        label: `New ${type.charAt(0).toUpperCase() + type.slice(1)} Field`,
        required: false,
        grid: DEFAULT_FIELD_GRID,
        options: ['select', 'radio'].includes(type)
          ? [
              { label: 'Option 1', value: 'option_1' },
              { label: 'Option 2', value: 'option_2' },
            ]
          : undefined,
      };
      const newForm = { ...state.form, fields: [...state.form.fields, newField] };
      return {
        form: newForm,
        selectedFieldId: newField.id,
        isDirty: true,
        ...pushHistory(state, newForm),
      };
    }),

  updateField: (id, updates) =>
    set((state) => {
      if (!state.form) return state;
      const newForm = {
        ...state.form,
        fields: state.form.fields.map((f) => (f.id === id ? { ...f, ...updates } : f)),
      };
      return { form: newForm, isDirty: true, ...pushHistory(state, newForm) };
    }),

  removeField: (id) =>
    set((state) => {
      if (!state.form) return state;
      const newForm = { ...state.form, fields: state.form.fields.filter((f) => f.id !== id) };
      return {
        form: newForm,
        selectedFieldId: state.selectedFieldId === id ? null : state.selectedFieldId,
        isDirty: true,
        ...pushHistory(state, newForm),
      };
    }),

  reorderFields: (fields) =>
    set((state) => {
      if (!state.form) return state;
      const newForm = { ...state.form, fields };
      return { form: newForm, isDirty: true, ...pushHistory(state, newForm) };
    }),

  updateFormMeta: (meta) =>
    set((state) => {
      if (!state.form) return state;
      const newForm = { ...state.form, ...meta };
      return { form: newForm, isDirty: true, ...pushHistory(state, newForm) };
    }),

  resetForm: () =>
    set({ form: null, selectedFieldId: null, isDirty: false, history: [], historyIndex: -1 }),

  markClean: () => set({ isDirty: false }),

  undo: () =>
    set((state) => {
      if (state.historyIndex <= 0) return state;
      const newIndex = state.historyIndex - 1;
      return { form: state.history[newIndex], historyIndex: newIndex, isDirty: true };
    }),

  redo: () =>
    set((state) => {
      if (state.historyIndex >= state.history.length - 1) return state;
      const newIndex = state.historyIndex + 1;
      return { form: state.history[newIndex], historyIndex: newIndex, isDirty: true };
    }),

  canUndo: () => get().historyIndex > 0,
  canRedo: () => get().historyIndex < get().history.length - 1,
}));

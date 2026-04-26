import { create } from 'zustand';

interface FormDataState {
  values: Record<string, unknown>;
  setValue: (fieldId: string, value: unknown) => void;
  setValues: (values: Record<string, unknown>) => void;
  resetValues: () => void;
}

export const useFormDataStore = create<FormDataState>()((set) => ({
  values: {},
  setValue: (fieldId, value) =>
    set((state) => ({ values: { ...state.values, [fieldId]: value } })),
  setValues: (values) => set({ values }),
  resetValues: () => set({ values: {} }),
}));

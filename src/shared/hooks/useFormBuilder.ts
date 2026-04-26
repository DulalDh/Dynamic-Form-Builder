import { useCallback } from 'react';
import { api } from '../../services/api';
import { useFormBuilderStore } from '../../store/useFormBuilderStore';
import { useUIStore } from '../../store/useUIStore';
import type { FormSchema } from '../types';

export function useFormBuilder() {
  const store = useFormBuilderStore();
  const { addToast, setActiveView } = useUIStore();

  const loadForm = useCallback(
    async (id: string) => {
      try {
        const form = await api.getForm(id);
        store.setForm(form);
        setActiveView('builder');
      } catch {
        addToast('Failed to load form', 'error');
      }
    },
    [store, addToast, setActiveView]
  );

  const createNewForm = useCallback(() => {
    const newForm: FormSchema = {
      id: '',
      name: 'Untitled Form',
      description: '',
      version: 1,
      fields: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    store.setForm(newForm);
    setActiveView('builder');
  }, [store, setActiveView]);

  const saveForm = useCallback(async () => {
    if (!store.form) return;
    try {
      let saved: FormSchema;
      if (store.form.id) {
        saved = await api.updateForm(store.form.id, store.form);
      } else {
        saved = await api.createForm(store.form);
      }
      store.setForm(saved);
      store.markClean();
      addToast('Form saved successfully', 'success');
    } catch {
      addToast('Failed to save form', 'error');
    }
  }, [store, addToast]);

  const exportJSON = useCallback(() => {
    if (!store.form) return;
    const blob = new Blob([JSON.stringify(store.form, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${store.form.name.replace(/\s+/g, '_')}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }, [store]);

  const importJSON = useCallback(
    (file: File) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const json = JSON.parse(e.target?.result as string) as FormSchema;
          store.setForm({ ...json, id: '' });
          addToast('Form imported successfully', 'success');
        } catch {
          addToast('Invalid JSON file', 'error');
        }
      };
      reader.readAsText(file);
    },
    [store, addToast]
  );

  return { loadForm, createNewForm, saveForm, exportJSON, importJSON };
}

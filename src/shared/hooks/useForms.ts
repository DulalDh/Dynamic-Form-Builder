import { useState, useEffect, useCallback } from 'react';
import { api } from '../../services/api';
import type { FormSchema } from '../types';
import { useUIStore } from '../../store/useUIStore';

export function useForms() {
  const [forms, setForms] = useState<FormSchema[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const addToast = useUIStore((s) => s.addToast);

  const loadForms = useCallback(async () => {
    setIsLoading(true);
    try {
      const data = await api.getForms();
      setForms(data);
    } catch {
      addToast('Failed to load forms', 'error');
    } finally {
      setIsLoading(false);
    }
  }, [addToast]);

  const deleteForm = useCallback(
    async (id: string) => {
      try {
        await api.deleteForm(id);
        setForms((prev) => prev.filter((f) => f.id !== id));
        addToast('Form deleted successfully', 'success');
      } catch {
        addToast('Failed to delete form', 'error');
      }
    },
    [addToast]
  );

  useEffect(() => {
    loadForms();
  }, [loadForms]);

  return { forms, isLoading, loadForms, deleteForm };
}

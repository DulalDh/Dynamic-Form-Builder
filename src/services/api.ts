import { API_BASE_URL } from '../shared/constants';
import type { FormSchema, FormSubmission } from '../shared/types';
import { v4 as uuidv4 } from 'uuid';

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE_URL}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  if (!res.ok) throw new Error(`API error: ${res.status} ${res.statusText}`);
  return res.json() as Promise<T>;
}

export const api = {
  getForms: () => request<FormSchema[]>('/forms'),
  getForm: (id: string) => request<FormSchema>(`/forms/${id}`),
  createForm: (form: Omit<FormSchema, 'id' | 'createdAt' | 'updatedAt'>) =>
    request<FormSchema>('/forms', {
      method: 'POST',
      body: JSON.stringify({
        ...form,
        id: uuidv4(),
        version: 1,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      }),
    }),
  updateForm: (id: string, form: Partial<FormSchema>) =>
    request<FormSchema>(`/forms/${id}`, {
      method: 'PATCH',
      body: JSON.stringify({ ...form, updatedAt: new Date().toISOString() }),
    }),
  deleteForm: (id: string) =>
    request<void>(`/forms/${id}`, { method: 'DELETE' }),

  getSubmissions: (formId: string) =>
    request<FormSubmission[]>(`/submissions?formId=${formId}`),
  createSubmission: (formId: string, data: Record<string, unknown>) =>
    request<FormSubmission>('/submissions', {
      method: 'POST',
      body: JSON.stringify({
        id: uuidv4(),
        formId,
        data,
        submittedAt: new Date().toISOString(),
      }),
    }),
};

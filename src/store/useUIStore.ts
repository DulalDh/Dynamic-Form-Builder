import { create } from 'zustand';

type ActiveView = 'list' | 'builder' | 'preview';
type ToastType = 'success' | 'error' | 'info';

interface Toast {
  id: string;
  message: string;
  type: ToastType;
}

interface UIState {
  activeView: ActiveView;
  isLoading: boolean;
  toasts: Toast[];
  setActiveView: (view: ActiveView) => void;
  setLoading: (loading: boolean) => void;
  addToast: (message: string, type?: ToastType) => void;
  removeToast: (id: string) => void;
}

export const useUIStore = create<UIState>()((set) => ({
  activeView: 'list',
  isLoading: false,
  toasts: [],

  setActiveView: (view) => set({ activeView: view }),
  setLoading: (loading) => set({ isLoading: loading }),

  addToast: (message, type = 'info') =>
    set((state) => {
      const id = Date.now().toString();
      setTimeout(() => {
        set((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) }));
      }, 3500);
      return { toasts: [...state.toasts, { id, message, type }] };
    }),

  removeToast: (id) => set((state) => ({ toasts: state.toasts.filter((t) => t.id !== id) })),
}));

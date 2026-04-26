import { useRef } from 'react';
import { useFormBuilderStore } from '../../store/useFormBuilderStore';
import { useFormBuilder } from '../../shared/hooks/useFormBuilder';
import { useUIStore } from '../../store/useUIStore';

export function BuilderToolbar() {
  const { form, isDirty, updateFormMeta, undo, redo, canUndo, canRedo } = useFormBuilderStore();
  const { saveForm, exportJSON, importJSON } = useFormBuilder();
  const setActiveView = useUIStore((s) => s.setActiveView);
  const fileRef = useRef<HTMLInputElement>(null);

  if (!form) return null;

  return (
    <header className="h-14 bg-white border-b border-gray-200 flex items-center px-4 gap-3 shrink-0">
      <button
        onClick={() => setActiveView('list')}
        className="text-gray-500 hover:text-gray-800 text-sm flex items-center gap-1"
      >
        ← Back
      </button>

      <div className="w-px h-6 bg-gray-200" />

      <input
        className="text-sm font-semibold text-gray-900 bg-transparent border-none focus:outline-none focus:ring-0 min-w-0 flex-shrink"
        value={form.name}
        onChange={(e) => updateFormMeta({ name: e.target.value })}
        placeholder="Form name"
      />
      {isDirty && (
        <span className="text-xs text-yellow-600 bg-yellow-50 px-2 py-0.5 rounded">Unsaved</span>
      )}

      <div className="flex items-center gap-1 ml-auto">
        <button
          onClick={undo}
          disabled={!canUndo()}
          title="Undo"
          className="p-2 rounded hover:bg-gray-100 disabled:opacity-30 text-gray-600 text-sm transition"
        >
          ↩
        </button>
        <button
          onClick={redo}
          disabled={!canRedo()}
          title="Redo"
          className="p-2 rounded hover:bg-gray-100 disabled:opacity-30 text-gray-600 text-sm transition"
        >
          ↪
        </button>

        <div className="w-px h-6 bg-gray-200 mx-1" />

        <button
          onClick={() => fileRef.current?.click()}
          className="px-3 py-1.5 text-xs text-gray-700 bg-gray-100 rounded hover:bg-gray-200 transition"
        >
          Import
        </button>
        <input
          ref={fileRef}
          type="file"
          accept=".json"
          className="hidden"
          onChange={(e) => {
            if (e.target.files?.[0]) {
              importJSON(e.target.files[0]);
              e.target.value = '';
            }
          }}
        />
        <button
          onClick={exportJSON}
          className="px-3 py-1.5 text-xs text-gray-700 bg-gray-100 rounded hover:bg-gray-200 transition"
        >
          Export
        </button>

        <button
          onClick={() => setActiveView('preview')}
          className="px-3 py-1.5 text-xs text-green-700 bg-green-50 rounded hover:bg-green-100 transition"
        >
          Preview
        </button>
        <button
          onClick={saveForm}
          className="px-4 py-1.5 text-xs text-white bg-blue-600 rounded hover:bg-blue-700 font-medium transition"
        >
          Save
        </button>
      </div>
    </header>
  );
}

import { useFormBuilderStore } from '../../store/useFormBuilderStore';
import { GRID_COLUMNS } from '../../shared/constants';
import type { FieldSchema, FieldOption, ConditionSchema } from '../../shared/types';
import { v4 as uuidv4 } from 'uuid';

function OptionsEditor({ field }: { field: FieldSchema }) {
  const updateField = useFormBuilderStore((s) => s.updateField);
  const options = field.options ?? [];

  const addOption = () => {
    updateField(field.id, {
      options: [
        ...options,
        { label: `Option ${options.length + 1}`, value: `option_${uuidv4().slice(0, 6)}` },
      ],
    });
  };

  const updateOption = (idx: number, updates: Partial<FieldOption>) => {
    const next = options.map((o, i) => (i === idx ? { ...o, ...updates } : o));
    updateField(field.id, { options: next });
  };

  const removeOption = (idx: number) => {
    updateField(field.id, { options: options.filter((_, i) => i !== idx) });
  };

  return (
    <div className="space-y-2">
      <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider">Options</label>
      {options.map((opt, idx) => (
        <div key={idx} className="flex gap-2 items-center">
          <input
            className="flex-1 px-2 py-1 text-xs border border-gray-300 rounded"
            value={opt.label}
            onChange={(e) => updateOption(idx, { label: e.target.value })}
            placeholder="Label"
          />
          <input
            className="flex-1 px-2 py-1 text-xs border border-gray-300 rounded"
            value={opt.value}
            onChange={(e) => updateOption(idx, { value: e.target.value })}
            placeholder="Value"
          />
          <button onClick={() => removeOption(idx)} className="text-red-400 hover:text-red-600 text-sm">
            ×
          </button>
        </div>
      ))}
      <button
        onClick={addOption}
        className="w-full text-xs text-blue-600 border border-dashed border-blue-300 rounded py-1 hover:bg-blue-50 transition"
      >
        + Add Option
      </button>
    </div>
  );
}

function ConditionEditor({ field, allFields }: { field: FieldSchema; allFields: FieldSchema[] }) {
  const updateField = useFormBuilderStore((s) => s.updateField);
  const condition = field.condition;
  const otherFields = allFields.filter((f) => f.id !== field.id);

  const toggleCondition = () => {
    if (condition) {
      updateField(field.id, { condition: undefined });
    } else {
      updateField(field.id, {
        condition: {
          fieldId: otherFields[0]?.id ?? '',
          operator: 'equals',
          value: '',
        } as ConditionSchema,
      });
    }
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
          Conditional Logic
        </label>
        <button
          onClick={toggleCondition}
          className={[
            'text-xs px-2 py-0.5 rounded font-medium',
            condition ? 'bg-yellow-100 text-yellow-700' : 'bg-gray-100 text-gray-500',
          ].join(' ')}
        >
          {condition ? 'On' : 'Off'}
        </button>
      </div>
      {condition && (
        <div className="bg-yellow-50 p-3 rounded-lg space-y-2 border border-yellow-200">
          <div>
            <label className="block text-xs text-gray-500 mb-1">Show when field</label>
            <select
              value={condition.fieldId}
              onChange={(e) =>
                updateField(field.id, { condition: { ...condition, fieldId: e.target.value } })
              }
              className="w-full text-xs border border-gray-300 rounded px-2 py-1"
            >
              {otherFields.map((f) => (
                <option key={f.id} value={f.id}>
                  {f.label}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs text-gray-500 mb-1">Operator</label>
            <select
              value={condition.operator}
              onChange={(e) =>
                updateField(field.id, {
                  condition: {
                    ...condition,
                    operator: e.target.value as ConditionSchema['operator'],
                  },
                })
              }
              className="w-full text-xs border border-gray-300 rounded px-2 py-1"
            >
              {(['equals', 'not_equals', 'contains', 'greater_than', 'less_than'] as const).map((op) => (
                <option key={op} value={op}>
                  {op.replace('_', ' ')}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs text-gray-500 mb-1">Value</label>
            <input
              value={String(condition.value)}
              onChange={(e) =>
                updateField(field.id, { condition: { ...condition, value: e.target.value } })
              }
              className="w-full text-xs border border-gray-300 rounded px-2 py-1"
              placeholder="condition value"
            />
          </div>
        </div>
      )}
    </div>
  );
}

export function FieldConfigPanel() {
  const { form, selectedFieldId, updateField } = useFormBuilderStore();
  const field = form?.fields.find((f) => f.id === selectedFieldId);

  if (!field) {
    return (
      <aside className="w-72 bg-gray-50 border-l border-gray-200 flex items-center justify-center">
        <div className="text-center text-gray-400 p-6">
          <div className="text-3xl mb-2">⚙️</div>
          <p className="text-sm">Select a field to configure</p>
        </div>
      </aside>
    );
  }

  return (
    <aside className="w-72 bg-white border-l border-gray-200 flex flex-col h-full overflow-y-auto">
      <div className="p-4 border-b border-gray-200 bg-gray-50">
        <h2 className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Field Settings</h2>
        <p className="text-sm font-medium text-gray-800 mt-1 truncate">{field.label}</p>
      </div>

      <div className="p-4 space-y-5 flex-1">
        {/* Label */}
        <div>
          <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">
            Label
          </label>
          <input
            className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none"
            value={field.label}
            onChange={(e) => updateField(field.id, { label: e.target.value })}
          />
        </div>

        {/* Placeholder */}
        <div>
          <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">
            Placeholder
          </label>
          <input
            className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none"
            value={field.placeholder ?? ''}
            onChange={(e) => updateField(field.id, { placeholder: e.target.value })}
          />
        </div>

        {/* Grid width */}
        <div>
          <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">
            Width
          </label>
          <select
            className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none"
            value={field.grid ?? 12}
            onChange={(e) => updateField(field.id, { grid: Number(e.target.value) })}
          >
            {GRID_COLUMNS.map((col) => (
              <option key={col.value} value={col.value}>
                {col.label}
              </option>
            ))}
          </select>
        </div>

        {/* Required & Disabled */}
        <div className="flex gap-4">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={field.required ?? false}
              onChange={(e) => updateField(field.id, { required: e.target.checked })}
              className="w-4 h-4 rounded border-gray-300 text-blue-600"
            />
            <span className="text-sm text-gray-700">Required</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={field.disabled ?? false}
              onChange={(e) => updateField(field.id, { disabled: e.target.checked })}
              className="w-4 h-4 rounded border-gray-300 text-blue-600"
            />
            <span className="text-sm text-gray-700">Disabled</span>
          </label>
        </div>

        {/* Text/Email Validation */}
        {['text', 'email'].includes(field.type) && (
          <div className="space-y-2">
            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider">
              Validation
            </label>
            <div className="flex gap-2">
              <div className="flex-1">
                <label className="text-xs text-gray-400">Min length</label>
                <input
                  type="number"
                  className="w-full px-2 py-1 text-xs border border-gray-300 rounded"
                  value={field.validation?.minLength ?? ''}
                  onChange={(e) =>
                    updateField(field.id, {
                      validation: {
                        ...field.validation,
                        minLength: e.target.value ? Number(e.target.value) : undefined,
                      },
                    })
                  }
                />
              </div>
              <div className="flex-1">
                <label className="text-xs text-gray-400">Max length</label>
                <input
                  type="number"
                  className="w-full px-2 py-1 text-xs border border-gray-300 rounded"
                  value={field.validation?.maxLength ?? ''}
                  onChange={(e) =>
                    updateField(field.id, {
                      validation: {
                        ...field.validation,
                        maxLength: e.target.value ? Number(e.target.value) : undefined,
                      },
                    })
                  }
                />
              </div>
            </div>
          </div>
        )}

        {/* Number Validation */}
        {field.type === 'number' && (
          <div className="space-y-2">
            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider">
              Validation
            </label>
            <div className="flex gap-2">
              <div className="flex-1">
                <label className="text-xs text-gray-400">Min</label>
                <input
                  type="number"
                  className="w-full px-2 py-1 text-xs border border-gray-300 rounded"
                  value={field.validation?.min ?? ''}
                  onChange={(e) =>
                    updateField(field.id, {
                      validation: {
                        ...field.validation,
                        min: e.target.value ? Number(e.target.value) : undefined,
                      },
                    })
                  }
                />
              </div>
              <div className="flex-1">
                <label className="text-xs text-gray-400">Max</label>
                <input
                  type="number"
                  className="w-full px-2 py-1 text-xs border border-gray-300 rounded"
                  value={field.validation?.max ?? ''}
                  onChange={(e) =>
                    updateField(field.id, {
                      validation: {
                        ...field.validation,
                        max: e.target.value ? Number(e.target.value) : undefined,
                      },
                    })
                  }
                />
              </div>
            </div>
          </div>
        )}

        {/* Formula */}
        {field.type === 'number' && (
          <div>
            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">
              Formula (optional)
            </label>
            <input
              className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md font-mono focus:ring-2 focus:ring-blue-500 focus:outline-none"
              value={field.formula ?? ''}
              onChange={(e) => updateField(field.id, { formula: e.target.value || undefined })}
              placeholder="e.g. price * quantity"
            />
            <p className="text-xs text-gray-400 mt-1">Use field IDs as variables</p>
          </div>
        )}

        {/* Options for select/radio */}
        {['select', 'radio'].includes(field.type) && <OptionsEditor field={field} />}

        {/* Condition */}
        {form && form.fields.length > 1 && (
          <ConditionEditor field={field} allFields={form.fields} />
        )}
      </div>
    </aside>
  );
}

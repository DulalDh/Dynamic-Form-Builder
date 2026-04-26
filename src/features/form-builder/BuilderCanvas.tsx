import { useDroppable } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy, useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import type { FieldSchema } from '../../shared/types';
import { useFormBuilderStore } from '../../store/useFormBuilderStore';
import { FIELD_TYPES } from '../../shared/constants';

const colSpanMap: Record<number, string> = {
  1: 'col-span-1', 2: 'col-span-2', 3: 'col-span-3', 4: 'col-span-4',
  5: 'col-span-5', 6: 'col-span-6', 7: 'col-span-7', 8: 'col-span-8',
  9: 'col-span-9', 10: 'col-span-10', 11: 'col-span-11', 12: 'col-span-12',
};

function SortableFieldCard({ field }: { field: FieldSchema }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: field.id,
  });
  const { selectedFieldId, setSelectedFieldId, removeField } = useFormBuilderStore();
  const isSelected = selectedFieldId === field.id;
  const fieldMeta = FIELD_TYPES.find((ft) => ft.type === field.type);

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.4 : 1,
  };

  const colSpan = colSpanMap[field.grid ?? 12] ?? 'col-span-12';

  return (
    <div
      ref={setNodeRef}
      style={style}
      onClick={() => setSelectedFieldId(field.id)}
      className={[
        colSpan,
        'group relative bg-white border-2 rounded-lg p-3 cursor-pointer transition',
        isSelected ? 'border-blue-500 shadow-md' : 'border-gray-200 hover:border-blue-300',
      ].join(' ')}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span
            {...attributes}
            {...listeners}
            className="cursor-grab text-gray-400 hover:text-gray-600 px-1 text-lg"
            onClick={(e) => e.stopPropagation()}
          >
            ⠿
          </span>
          <span className="text-sm">{fieldMeta?.icon}</span>
          <div>
            <p className="text-sm font-medium text-gray-800">{field.label}</p>
            <p className="text-xs text-gray-400">
              {fieldMeta?.label} · {field.grid || 12} col{field.required ? ' · required' : ''}
            </p>
          </div>
        </div>
        <button
          onClick={(e) => {
            e.stopPropagation();
            removeField(field.id);
          }}
          className="opacity-0 group-hover:opacity-100 w-6 h-6 flex items-center justify-center text-red-400 hover:text-red-600 rounded transition"
          aria-label="Remove field"
        >
          ×
        </button>
      </div>
    </div>
  );
}

export function BuilderCanvas() {
  const form = useFormBuilderStore((s) => s.form);
  const { setNodeRef, isOver } = useDroppable({ id: 'canvas' });

  const fields = form?.fields ?? [];

  return (
    <main className="flex-1 flex flex-col h-full overflow-hidden">
      <div
        ref={setNodeRef}
        className={['flex-1 overflow-y-auto p-6 transition', isOver ? 'bg-blue-50' : 'bg-gray-100'].join(' ')}
      >
        {fields.length === 0 ? (
          <div
            className={[
              'h-full min-h-64 border-2 border-dashed rounded-xl flex flex-col items-center justify-center text-center transition',
              isOver ? 'border-blue-400 bg-blue-50' : 'border-gray-300 bg-white',
            ].join(' ')}
          >
            <div className="text-4xl mb-3">🎨</div>
            <h3 className="text-lg font-semibold text-gray-600">Drop fields here</h3>
            <p className="text-gray-400 text-sm mt-1">Drag fields from the palette to build your form</p>
          </div>
        ) : (
          <SortableContext items={fields.map((f) => f.id)} strategy={verticalListSortingStrategy}>
            <div className="grid grid-cols-12 gap-4">
              {fields.map((field) => (
                <SortableFieldCard key={field.id} field={field} />
              ))}
            </div>
          </SortableContext>
        )}
      </div>
    </main>
  );
}

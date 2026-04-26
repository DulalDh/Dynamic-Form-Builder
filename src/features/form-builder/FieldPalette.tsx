import { useDraggable } from '@dnd-kit/core';
import { FIELD_TYPES } from '../../shared/constants';
import type { FieldType } from '../../shared/types';

function DraggablePaletteItem({ type, label, icon }: { type: FieldType; label: string; icon: string }) {
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
    id: `palette-${type}`,
    data: { type, fromPalette: true },
  });

  return (
    <div
      ref={setNodeRef}
      {...listeners}
      {...attributes}
      className={[
        'flex items-center gap-3 p-3 bg-white border border-gray-200 rounded-lg cursor-grab hover:border-blue-400 hover:shadow-sm transition select-none',
        isDragging ? 'opacity-50 border-blue-400' : '',
      ].join(' ')}
    >
      <span className="text-lg">{icon}</span>
      <span className="text-sm font-medium text-gray-700">{label}</span>
    </div>
  );
}

export function FieldPalette() {
  return (
    <aside className="w-56 bg-gray-50 border-r border-gray-200 flex flex-col h-full">
      <div className="p-4 border-b border-gray-200">
        <h2 className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Field Types</h2>
        <p className="text-xs text-gray-400 mt-1">Drag to canvas</p>
      </div>
      <div className="flex-1 overflow-y-auto p-3 space-y-2">
        {FIELD_TYPES.map(({ type, label, icon }) => (
          <DraggablePaletteItem key={type} type={type} label={label} icon={icon} />
        ))}
      </div>
    </aside>
  );
}

import { useCallback } from 'react';
import {
  DndContext,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from '@dnd-kit/core';
import { arrayMove } from '@dnd-kit/sortable';
import { useFormBuilderStore } from '../../store/useFormBuilderStore';
import { FieldPalette } from './FieldPalette';
import { BuilderCanvas } from './BuilderCanvas';
import { FieldConfigPanel } from './FieldConfigPanel';
import { BuilderToolbar } from './BuilderToolbar';
import type { FieldType } from '../../shared/types';

export function FormBuilder() {
  const { form, addField, reorderFields } = useFormBuilderStore();

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } })
  );

  const handleDragEnd = useCallback(
    (event: DragEndEvent) => {
      const { active, over } = event;
      if (!form) return;

      // Drop from palette
      if (String(active.id).startsWith('palette-')) {
        const type = (active.data.current?.type as FieldType) ?? 'text';
        addField(type);
        return;
      }

      // Reorder existing fields
      if (over && active.id !== over.id) {
        const oldIdx = form.fields.findIndex((f) => f.id === active.id);
        const newIdx = form.fields.findIndex((f) => f.id === over.id);
        if (oldIdx !== -1 && newIdx !== -1) {
          reorderFields(arrayMove(form.fields, oldIdx, newIdx));
        }
      }
    },
    [form, addField, reorderFields]
  );

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-gray-100">
      <BuilderToolbar />
      <div className="flex flex-1 overflow-hidden">
        <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
          <FieldPalette />
          <BuilderCanvas />
        </DndContext>
        <FieldConfigPanel />
      </div>
    </div>
  );
}

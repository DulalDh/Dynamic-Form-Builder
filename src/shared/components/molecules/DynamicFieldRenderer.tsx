import { Controller, type Control, type FieldValues } from 'react-hook-form';
import type { FieldSchema } from '../../types';
import { TextInput } from '../atoms/TextInput';
import { NumberInput } from '../atoms/NumberInput';
import { SelectInput } from '../atoms/SelectInput';
import { Checkbox } from '../atoms/Checkbox';
import { RadioGroup } from '../atoms/RadioGroup';
import { DatePicker } from '../atoms/DatePicker';
import { FileUpload } from '../atoms/FileUpload';

interface DynamicFieldRendererProps {
  field: FieldSchema;
  control: Control<FieldValues>;
  error?: string;
  isVisible?: boolean;
  computedValue?: string | number | null;
}

export function DynamicFieldRenderer({
  field,
  control,
  error,
  isVisible = true,
  computedValue,
}: DynamicFieldRendererProps) {
  if (!isVisible) return null;

  const isComputed = computedValue !== undefined && computedValue !== null;

  const commonProps = {
    label: field.label,
    name: field.id,
    required: field.required,
    disabled: field.disabled || isComputed,
    placeholder: field.placeholder,
    error,
  };

  return (
    <Controller
      name={field.id}
      control={control}
      render={({ field: rhfField }) => {
        switch (field.type) {
          case 'number':
            return (
              <NumberInput
                {...commonProps}
                {...rhfField}
                value={isComputed ? computedValue : (rhfField.value ?? '')}
                min={field.validation?.min}
                max={field.validation?.max}
              />
            );
          case 'select':
            return (
              <SelectInput
                {...commonProps}
                {...rhfField}
                value={rhfField.value ?? ''}
                options={field.options}
                placeholder="Select an option"
              />
            );
          case 'checkbox':
            return (
              <Checkbox
                {...commonProps}
                {...rhfField}
                checked={rhfField.value ?? false}
                onChange={(e) => rhfField.onChange(e.target.checked)}
              />
            );
          case 'radio':
            return (
              <RadioGroup
                {...commonProps}
                {...rhfField}
                value={rhfField.value ?? ''}
                options={field.options}
              />
            );
          case 'date':
            return (
              <DatePicker
                {...commonProps}
                {...rhfField}
                value={rhfField.value ?? ''}
              />
            );
          case 'file':
            return (
              <FileUpload
                {...commonProps}
                {...rhfField}
                onChange={(e) => rhfField.onChange(e.target.files)}
              />
            );
          default:
            return (
              <TextInput
                {...commonProps}
                {...rhfField}
                value={rhfField.value ?? ''}
                type={field.type === 'email' ? 'email' : 'text'}
              />
            );
        }
      }}
    />
  );
}

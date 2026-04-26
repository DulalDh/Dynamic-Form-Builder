import React from 'react';
import type { FieldOption } from '../../types';

interface RadioGroupProps {
  label?: string;
  name: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onBlur?: (e: React.FocusEvent<HTMLInputElement>) => void;
  error?: string;
  required?: boolean;
  disabled?: boolean;
  options?: FieldOption[];
}

export const RadioGroup = React.forwardRef<HTMLInputElement, RadioGroupProps>(
  ({ label, name, value, onChange, onBlur, error, required, disabled, options = [] }, ref) => (
    <div className="w-full">
      {label && (
        <legend className="block text-sm font-medium text-gray-700 mb-2">
          {label} {required && <span className="text-red-500">*</span>}
        </legend>
      )}
      <div className="space-y-2">
        {options.map((opt, idx) => (
          <label key={opt.value} className="flex items-center gap-2 cursor-pointer">
            <input
              ref={idx === 0 ? ref : undefined}
              type="radio"
              name={name}
              value={opt.value}
              checked={value === opt.value}
              onChange={onChange}
              onBlur={onBlur}
              disabled={disabled}
              className="w-4 h-4 border-gray-300 text-blue-600 focus:ring-blue-500"
            />
            <span className="text-sm text-gray-700">{opt.label}</span>
          </label>
        ))}
      </div>
      {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
    </div>
  )
);
RadioGroup.displayName = 'RadioGroup';

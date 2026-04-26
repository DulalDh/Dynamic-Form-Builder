import React from 'react';

interface FileUploadProps {
  label?: string;
  name: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onBlur?: (e: React.FocusEvent<HTMLInputElement>) => void;
  error?: string;
  required?: boolean;
  disabled?: boolean;
}

export const FileUpload = React.forwardRef<HTMLInputElement, FileUploadProps>(
  ({ label, name, onChange, onBlur, error, required, disabled }, ref) => (
    <div className="w-full">
      {label && (
        <label htmlFor={name} className="block text-sm font-medium text-gray-700 mb-1">
          {label} {required && <span className="text-red-500">*</span>}
        </label>
      )}
      <div
        className={[
          'border-2 border-dashed rounded-md p-4 text-center transition',
          error ? 'border-red-400' : 'border-gray-300',
          disabled ? 'bg-gray-100 cursor-not-allowed' : 'bg-white hover:border-blue-400',
        ].join(' ')}
      >
        <input
          ref={ref}
          id={name}
          name={name}
          type="file"
          onChange={onChange}
          onBlur={onBlur}
          disabled={disabled}
          className="hidden"
        />
        <label
          htmlFor={name}
          className={['cursor-pointer text-sm text-gray-500', disabled ? 'cursor-not-allowed' : ''].join(' ')}
        >
          <span className="text-blue-600 font-medium">Click to upload</span> or drag &amp; drop
        </label>
      </div>
      {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
    </div>
  )
);
FileUpload.displayName = 'FileUpload';

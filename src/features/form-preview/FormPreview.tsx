import { useMemo } from 'react';
import { useForm, type FieldValues } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useFormBuilderStore } from '../../store/useFormBuilderStore';
import { useUIStore } from '../../store/useUIStore';
import { generateZodSchema } from '../../shared/utils/zodSchemaGenerator';
import { evaluateCondition, evaluateFormula } from '../../shared/utils/formulaEngine';
import { DynamicFieldRenderer } from '../../shared/components/molecules/DynamicFieldRenderer';
import { FieldWrapper } from '../../shared/components/molecules/FieldWrapper';
import { FormRow } from '../../shared/components/molecules/FormRow';
import { api } from '../../services/api';

export function FormPreview() {
  const form = useFormBuilderStore((s) => s.form);
  const setActiveView = useUIStore((s) => s.setActiveView);
  const addToast = useUIStore((s) => s.addToast);

  const zodSchema = useMemo(
    () => (form ? generateZodSchema(form.fields) : null),
    [form]
  );

  const {
    control,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting, isSubmitSuccessful },
  } = useForm<FieldValues>({
    resolver: zodSchema ? zodResolver(zodSchema) : undefined,
    mode: 'onBlur',
  });

  const watchedValues = watch();

  if (!form) return null;

  const getFieldVisibility = (fieldId: string): boolean => {
    const field = form.fields.find((f) => f.id === fieldId);
    if (!field?.condition) return true;
    return evaluateCondition(field.condition, watchedValues);
  };

  const getComputedValue = (formula?: string): number | string | null | undefined => {
    if (!formula) return undefined;
    return evaluateFormula(formula, watchedValues);
  };

  const onSubmit = async (data: FieldValues) => {
    try {
      if (form.id) {
        await api.createSubmission(form.id, data);
      }
      addToast('Form submitted successfully!', 'success');
    } catch {
      addToast('Failed to submit form', 'error');
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 py-8 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={() => setActiveView('builder')}
            className="text-sm text-blue-600 hover:text-blue-800 flex items-center gap-1"
          >
            ← Back to Builder
          </button>
          <span className="text-xs text-gray-400 bg-white px-3 py-1 rounded-full border border-gray-200">
            Preview Mode
          </span>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
          <div className="mb-6 pb-6 border-b border-gray-100">
            <h1 className="text-2xl font-bold text-gray-900">{form.name}</h1>
            {form.description && <p className="text-gray-500 mt-1">{form.description}</p>}
          </div>

          {isSubmitSuccessful ? (
            <div className="text-center py-12">
              <div className="text-5xl mb-4">✅</div>
              <h3 className="text-xl font-semibold text-gray-900">Submitted!</h3>
              <p className="text-gray-500 mt-2">Your form has been submitted successfully.</p>
              <button
                onClick={() => window.location.reload()}
                className="mt-6 px-4 py-2 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                Submit Another
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} noValidate>
              <FormRow className="mb-4">
                {form.fields.map((field) => (
                  <FieldWrapper key={field.id} grid={field.grid ?? 12}>
                    <DynamicFieldRenderer
                      field={field}
                      control={control}
                      error={errors[field.id]?.message as string | undefined}
                      isVisible={getFieldVisibility(field.id)}
                      computedValue={field.formula ? getComputedValue(field.formula) : undefined}
                    />
                  </FieldWrapper>
                ))}
              </FormRow>

              <div className="mt-6 flex justify-end">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-6 py-2.5 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 disabled:opacity-50 transition shadow-sm"
                >
                  {isSubmitting ? 'Submitting...' : 'Submit'}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

import { z } from 'zod';
import type { FieldSchema } from '../types';

export function generateZodSchema(fields: FieldSchema[]): z.ZodObject<z.ZodRawShape> {
  const shape: Record<string, z.ZodTypeAny> = {};

  for (const field of fields) {
    let schema: z.ZodTypeAny;
    const v = field.validation;

    switch (field.type) {
      case 'number': {
        let num = z.coerce.number();
        if (v?.min !== undefined) num = num.min(v.min, `Minimum value is ${v.min}`);
        if (v?.max !== undefined) num = num.max(v.max, `Maximum value is ${v.max}`);
        schema = field.required ? num : num.optional();
        break;
      }
      case 'email': {
        let email = z.string().email('Invalid email address');
        if (field.required) email = email.min(1, `${field.label} is required`);
        schema = field.required ? email : email.optional();
        break;
      }
      case 'checkbox': {
        schema = field.required
          ? z.boolean().refine((val) => val === true, `${field.label} must be checked`)
          : z.boolean().optional();
        break;
      }
      case 'file': {
        // FileList not available server-side; use unknown for compatibility
        schema = field.required
          ? z.unknown().refine((val) => val != null, `${field.label} is required`)
          : z.unknown().optional();
        break;
      }
      default: {
        let str = z.string();
        if (field.required) str = str.min(1, `${field.label} is required`);
        if (v?.minLength) str = str.min(v.minLength, `Minimum ${v.minLength} characters`);
        if (v?.maxLength) str = str.max(v.maxLength, `Maximum ${v.maxLength} characters`);
        if (v?.pattern) {
          str = str.regex(new RegExp(v.pattern), v.patternMessage || 'Invalid format');
        }
        schema = field.required ? str : str.optional();
        break;
      }
    }

    shape[field.id] = schema;
  }

  return z.object(shape);
}

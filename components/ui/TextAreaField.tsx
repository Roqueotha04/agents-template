import type { TextareaHTMLAttributes } from "react";
import { Field } from "./Field";
import { inputClasses } from "./field-styles";

interface TextAreaFieldProps extends Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, "id" | "name"> {
  name: string;
  label: string;
  hint?: string;
  errors?: string[];
  className?: string;
}

export function TextAreaField({ name, label, hint, errors, className, ...textareaProps }: TextAreaFieldProps) {
  return (
    <Field id={name} label={label} hint={hint} errors={errors} className={className}>
      <textarea
        id={name}
        name={name}
        rows={3}
        aria-invalid={Boolean(errors?.length) || undefined}
        className={inputClasses}
        {...textareaProps}
      />
    </Field>
  );
}

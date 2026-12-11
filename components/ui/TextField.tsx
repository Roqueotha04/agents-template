import type { InputHTMLAttributes } from "react";
import { Field } from "./Field";
import { inputClasses } from "./field-styles";

interface TextFieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "id" | "name"> {
  name: string;
  label: string;
  hint?: string;
  errors?: string[];
  className?: string;
}

export function TextField({ name, label, hint, errors, className, ...inputProps }: TextFieldProps) {
  const hasErrors = Boolean(errors?.length);
  return (
    <Field id={name} label={label} hint={hint} errors={errors} className={className}>
      <input
        id={name}
        name={name}
        aria-invalid={hasErrors || undefined}
        aria-describedby={hasErrors ? `${name}-error` : undefined}
        className={inputClasses}
        {...inputProps}
      />
    </Field>
  );
}

import type { SelectHTMLAttributes } from "react";
import { Field } from "./Field";
import { inputClasses } from "./field-styles";

export interface SelectOption {
  value: string;
  label: string;
}

interface SelectFieldProps extends Omit<SelectHTMLAttributes<HTMLSelectElement>, "id" | "name"> {
  name: string;
  label: string;
  options: readonly SelectOption[];
  placeholder?: string;
  hint?: string;
  errors?: string[];
  className?: string;
}

export function SelectField({
  name,
  label,
  options,
  placeholder,
  hint,
  errors,
  className,
  ...selectProps
}: SelectFieldProps) {
  return (
    <Field id={name} label={label} hint={hint} errors={errors} className={className}>
      <select
        id={name}
        name={name}
        aria-invalid={Boolean(errors?.length) || undefined}
        className={inputClasses}
        {...selectProps}
      >
        {placeholder && <option value="">{placeholder}</option>}
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </Field>
  );
}

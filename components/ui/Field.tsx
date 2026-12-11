import type { ReactNode } from "react";

interface FieldProps {
  id: string;
  label: string;
  hint?: string;
  errors?: string[];
  className?: string;
  children: ReactNode;
}

export function Field({ id, label, hint, errors, className = "", children }: FieldProps) {
  const errorMessage = errors?.[0];
  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      <label htmlFor={id} className="text-sm font-medium text-ink">
        {label}
      </label>
      {children}
      {errorMessage ? (
        <p id={`${id}-error`} className="text-sm text-coral-deep">
          {errorMessage}
        </p>
      ) : (
        hint && <p className="text-xs text-ink-faint">{hint}</p>
      )}
    </div>
  );
}

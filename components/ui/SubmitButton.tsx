"use client";

import type { ReactNode } from "react";
import { useFormStatus } from "react-dom";
import { buttonClasses, type ButtonVariant } from "./button-styles";

interface SubmitButtonProps {
  variant?: ButtonVariant;
  pendingLabel: string;
  name?: string;
  value?: string;
  className?: string;
  children: ReactNode;
}

export function SubmitButton({
  variant = "primary",
  pendingLabel,
  name,
  value,
  className,
  children,
}: SubmitButtonProps) {
  const { pending, data } = useFormStatus();
  const isThisButtonPending = pending && (!name || data?.get(name) === value);

  return (
    <button
      type="submit"
      name={name}
      value={value}
      disabled={pending}
      className={buttonClasses(variant, className)}
    >
      {isThisButtonPending ? pendingLabel : children}
    </button>
  );
}

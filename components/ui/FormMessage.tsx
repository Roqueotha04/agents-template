interface FormMessageProps {
  message?: string;
}

export function FormMessage({ message }: FormMessageProps) {
  if (!message) return null;
  return (
    <p role="alert" className="rounded-control border border-brand/20 bg-brand/6 px-4 py-3 text-sm font-medium text-brand-deep">
      {message}
    </p>
  );
}

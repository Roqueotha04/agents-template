export type ButtonVariant = "primary" | "secondary" | "danger" | "ghost";

const baseClasses =
  "inline-flex h-10 items-center justify-center gap-2 rounded-control px-4 text-sm font-semibold whitespace-nowrap transition-[background-color,border-color,color,box-shadow] disabled:cursor-not-allowed disabled:opacity-60 [&_svg]:size-4 [&_svg]:shrink-0";

const variantClasses: Record<ButtonVariant, string> = {
  primary: "bg-ink text-paper shadow-control hover:bg-ink/90 active:bg-ink",
  secondary: "border border-line-strong bg-paper text-ink shadow-control hover:bg-muted",
  danger: "border border-brand/30 bg-paper text-brand-deep shadow-control hover:border-brand/50 hover:bg-brand/6",
  ghost: "text-ink-soft hover:bg-muted hover:text-ink",
};

export function buttonClasses(variant: ButtonVariant = "primary", className = ""): string {
  return `${baseClasses} ${variantClasses[variant]} ${className}`;
}

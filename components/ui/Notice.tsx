import type { ReactNode } from "react";

export type NoticeTone = "info" | "warning" | "danger" | "success";

const toneClasses: Record<NoticeTone, string> = {
  info: "border-sky/20 bg-sky/6 text-ink",
  warning: "border-sun/40 bg-sun/12 text-ink",
  danger: "border-coral/20 bg-coral/6 text-coral-deep",
  success: "border-leaf/20 bg-leaf/8 text-ink",
};

interface NoticeProps {
  tone?: NoticeTone;
  className?: string;
  children: ReactNode;
}

export function Notice({ tone = "info", className = "", children }: NoticeProps) {
  return (
    <div className={`rounded-control border px-4 py-3 text-sm ${toneClasses[tone]} ${className}`}>
      {children}
    </div>
  );
}

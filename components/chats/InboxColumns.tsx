import type { ReactNode } from "react";

interface InboxColumnsProps {
  list: ReactNode;
  detail: ReactNode;
  mobileFocus: "list" | "detail";
}

export function InboxColumns({ list, detail, mobileFocus }: InboxColumnsProps) {
  return (
    <div className="lg:grid lg:grid-cols-[22rem_minmax(0,1fr)] lg:items-start lg:gap-6">
      <div
        className={`${mobileFocus === "detail" ? "hidden lg:block" : ""} lg:sticky lg:top-6 lg:max-h-[calc(100dvh-3rem)] lg:overflow-y-auto`}
      >
        {list}
      </div>
      <div className={mobileFocus === "list" ? "hidden lg:block" : ""}>{detail}</div>
    </div>
  );
}

import type { MessageAuthor } from "@/lib/db/schema";

const ROW_BASE = "flex max-w-[82%] flex-col rounded-xl px-3 py-2 text-sm text-ink shadow-control";

export function simulatorMessageRowClasses(author: MessageAuthor): string {
  return author === "customer"
    ? `${ROW_BASE} self-end rounded-tr-sm bg-[#d9fdd3]`
    : `${ROW_BASE} self-start rounded-tl-sm bg-paper`;
}

export const SIMULATOR_TYPING_ROW_CLASSES = "flex self-start rounded-xl rounded-tl-sm bg-paper px-3.5 py-3 shadow-control";

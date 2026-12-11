"use client";

import { useState } from "react";
import type { EditableOrderLine } from "./order-form-types";

function createEmptyLine(): EditableOrderLine {
  return { key: crypto.randomUUID(), productId: "", quantity: 1 };
}

export function useOrderLines(initialLines: readonly Omit<EditableOrderLine, "key">[]) {
  const [lines, setLines] = useState<EditableOrderLine[]>(() =>
    initialLines.length > 0
      ? initialLines.map((line) => ({ ...line, key: crypto.randomUUID() }))
      : [createEmptyLine()],
  );

  function addLine() {
    setLines((current) => [...current, createEmptyLine()]);
  }

  function removeLine(key: string) {
    setLines((current) => current.filter((line) => line.key !== key));
  }

  function updateLine(key: string, changes: Partial<Omit<EditableOrderLine, "key">>) {
    setLines((current) => current.map((line) => (line.key === key ? { ...line, ...changes } : line)));
  }

  const serializedLines = JSON.stringify(
    lines.map(({ productId, quantity }) => ({ productId, quantity })),
  );

  return { lines, addLine, removeLine, updateLine, serializedLines };
}

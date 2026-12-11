import type { FaqCategory } from "@/lib/db/schema";

export const FAQ_CATEGORY_LABELS: Record<FaqCategory, string> = {
  envios: "Envíos",
  pagos: "Pagos",
  producto: "Producto",
  mayoristas: "Compras y mayoristas",
  general: "General",
};

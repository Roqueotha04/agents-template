import { z } from "zod";
import type { StockRequestLine } from "@/lib/products/stock";
import { listActiveCatalog } from "./agent-queries";
import { findProductByReference } from "./product-matching";

export const requestedLinesSchema = z
  .array(
    z.object({
      producto: z.string().describe("Slug o nombre del producto tal como aparece en ver_catalogo"),
      cantidad: z.number().describe("Cantidad de unidades, número entero mayor a 0"),
    }),
  )
  .describe("Productos y cantidades que pide el cliente");

export type RequestedLines = z.infer<typeof requestedLinesSchema>;

export interface ResolvedLines {
  lines: StockRequestLine[];
  problems: string[];
}

function isValidQuantity(quantity: number): boolean {
  return Number.isInteger(quantity) && quantity > 0;
}

function addQuantity(lines: StockRequestLine[], productId: string, quantity: number): StockRequestLine[] {
  const existing = lines.find((line) => line.productId === productId);
  if (!existing) return [...lines, { productId, quantity }];
  return lines.map((line) => (line === existing ? { productId, quantity: line.quantity + quantity } : line));
}

export async function resolveRequestedLines(requested: RequestedLines): Promise<ResolvedLines> {
  if (requested.length === 0) return { lines: [], problems: ["Indicá al menos un producto"] };
  const catalog = await listActiveCatalog();

  return requested.reduce<ResolvedLines>(
    (resolved, line) => {
      const product = findProductByReference(catalog, line.producto);
      if (!product) {
        return { ...resolved, problems: [...resolved.problems, `No encontré "${line.producto}" en el catálogo`] };
      }
      if (!isValidQuantity(line.cantidad)) {
        return {
          ...resolved,
          problems: [...resolved.problems, `La cantidad de ${product.name} tiene que ser un entero mayor a 0`],
        };
      }
      return { ...resolved, lines: addQuantity(resolved.lines, product.id, line.cantidad) };
    },
    { lines: [], problems: [] },
  );
}

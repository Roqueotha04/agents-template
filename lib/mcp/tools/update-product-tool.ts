import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { pesosToCents } from "@/lib/format";
import { toProductDetails } from "@/lib/products/product-details";
import { updateProduct } from "@/lib/products/product-mutations";
import { findProductById } from "@/lib/products/product-queries";
import type { ProductDetailsInput } from "@/lib/products/product-schema";
import { toProductView } from "../product-view";
import { revalidateProductPages } from "../revalidate-product-pages";
import { toolProblem, toolResult } from "../tool-results";
import { optionalWholeNumberInput, pesosInput, productIdInput } from "./tool-inputs";

const productChangesSchema = {
  nombre: z.string().trim().min(1).optional(),
  descripcion: z.string().trim().nullable().optional().describe("null para borrarla"),
  precio_minorista: pesosInput.optional(),
  precio_mayorista: pesosInput.nullable().optional().describe("Precio mayorista en pesos; null para quitarlo"),
  activo: z.boolean().optional().describe("false pausa el producto: deja de ofrecerse"),
  cafeina_mg: optionalWholeNumberInput.nullable().optional(),
  volumen_ml: optionalWholeNumberInput.nullable().optional(),
};

type ProductChanges = z.infer<z.ZodObject<typeof productChangesSchema>>;

function changedOr<Value>(change: Value | undefined, current: Value): Value {
  return change === undefined ? current : change;
}

function optionalPesosToCents(pesos: number | null): number | null {
  return pesos === null ? null : pesosToCents(pesos);
}

function applyProductChanges(current: ProductDetailsInput, changes: ProductChanges): ProductDetailsInput {
  return {
    ...current,
    name: changedOr(changes.nombre, current.name),
    description: changedOr(changes.descripcion, current.description),
    retailPriceCents:
      changes.precio_minorista === undefined ? current.retailPriceCents : pesosToCents(changes.precio_minorista),
    wholesalePriceCents:
      changes.precio_mayorista === undefined
        ? current.wholesalePriceCents
        : optionalPesosToCents(changes.precio_mayorista),
    isActive: changedOr(changes.activo, current.isActive),
    caffeineMg: changedOr(changes.cafeina_mg, current.caffeineMg),
    volumeMl: changedOr(changes.volumen_ml, current.volumeMl),
  };
}

export function registerUpdateProductTool(server: McpServer) {
  server.registerTool(
    "actualizar_producto",
    {
      title: "Actualizar producto",
      description:
        "Cambia datos de un producto. Mandá solo los campos que cambian; el resto queda igual. El stock se cambia con ajustar_stock.",
      inputSchema: { producto_id: productIdInput, ...productChangesSchema },
      annotations: { readOnlyHint: false, destructiveHint: false, idempotentHint: true },
    },
    async ({ producto_id, ...changes }) => {
      if (Object.values(changes).every((value) => value === undefined)) {
        return toolProblem("No mandaste ningún cambio.");
      }
      const product = await findProductById(producto_id);
      if (!product) return toolProblem("No existe un producto con ese id.");

      await updateProduct(producto_id, applyProductChanges(toProductDetails(product), changes));
      revalidateProductPages();
      const updatedProduct = await findProductById(producto_id);
      return toolResult({ producto: updatedProduct && toProductView(updatedProduct) });
    },
  );
}

import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { isCheckViolation } from "@/lib/db/errors";
import type { Actor } from "@/lib/orders/actor";
import { adjustProductStock } from "@/lib/products/product-mutations";
import type { StockAdjustment } from "@/lib/products/product-schema";
import { revalidateProductPages } from "../revalidate-product-pages";
import { toolProblem, toolResult } from "../tool-results";
import { productIdInput } from "./tool-inputs";

const ADJUSTMENT_DIRECTIONS: Record<"reponer" | "descontar", StockAdjustment["direction"]> = {
  reponer: "restock",
  descontar: "withdraw",
};

export function registerAdjustStockTool(server: McpServer, actor: Actor) {
  server.registerTool(
    "ajustar_stock",
    {
      title: "Ajustar stock",
      description:
        "Suma (reponer) o resta (descontar) unidades al stock de un producto y deja registrado el motivo. No usar para pedidos: el stock de los pedidos se mueve solo al confirmarlos o cancelarlos.",
      inputSchema: {
        producto_id: productIdInput,
        operacion: z.enum(["reponer", "descontar"]),
        unidades: z.number().int().positive(),
        motivo: z.string().trim().min(3).describe("Por qué se ajusta, ej.: llegó producción, rotura, conteo físico"),
      },
      annotations: { readOnlyHint: false, destructiveHint: false, idempotentHint: false },
    },
    async ({ producto_id, operacion, unidades, motivo }) => {
      const adjustment = { units: unidades, direction: ADJUSTMENT_DIRECTIONS[operacion] };
      try {
        const product = await adjustProductStock(producto_id, adjustment, actor, motivo);
        if (!product) return toolProblem("No existe un producto con ese id.");
        revalidateProductPages();
        return toolResult({ stock_unidades: product.stockUnits });
      } catch (error) {
        if (isCheckViolation(error)) return toolProblem("No hay tantas unidades para descontar.");
        throw error;
      }
    },
  );
}

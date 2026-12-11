import { z } from "zod";
import { isCheckViolation } from "@/lib/db/errors";
import { adjustProductStock } from "@/lib/products/product-mutations";
import type { StockAdjustment } from "@/lib/products/product-schema";
import { defineCatalogTool, failed, succeeded } from "./catalog-tool";
import { revalidateProductPages } from "./revalidate-product-pages";
import { productIdInput } from "./tool-inputs";

const ADJUSTMENT_DIRECTIONS: Record<"reponer" | "descontar", StockAdjustment["direction"]> = {
  reponer: "restock",
  descontar: "withdraw",
};

export const adjustStockTool = defineCatalogTool({
  name: "ajustar_stock",
  title: "Ajustar stock",
  description:
    "Suma (reponer) o resta (descontar) unidades al stock de un producto y deja registrado el motivo. No usar para pedidos: el stock de los pedidos se mueve solo al confirmarlos o cancelarlos.",
  access: "write",
  inputShape: {
    producto_id: productIdInput,
    operacion: z.enum(["reponer", "descontar"]),
    unidades: z.number().int().positive(),
    motivo: z.string().trim().min(3).describe("Por qué se ajusta, ej.: llegó producción, rotura, conteo físico"),
  },
  async run({ producto_id, operacion, unidades, motivo }, actor) {
    const adjustment = { units: unidades, direction: ADJUSTMENT_DIRECTIONS[operacion] };
    try {
      const product = await adjustProductStock(producto_id, adjustment, actor, motivo);
      if (!product) return failed("No existe un producto con ese id.");
      revalidateProductPages();
      return succeeded({ stock_unidades: product.stockUnits });
    } catch (error) {
      if (isCheckViolation(error)) return failed("No hay tantas unidades para descontar.");
      throw error;
    }
  },
});

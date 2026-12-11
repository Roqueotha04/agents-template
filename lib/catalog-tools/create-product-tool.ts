import { z } from "zod";
import { isUniqueViolation } from "@/lib/db/errors";
import { pesosToCents } from "@/lib/format";
import { createProduct } from "@/lib/products/product-mutations";
import { defineCatalogTool, failed, succeeded } from "./catalog-tool";
import { revalidateProductPages } from "./revalidate-product-pages";
import { optionalWholeNumberInput, pesosInput } from "./tool-inputs";

export const createProductTool = defineCatalogTool({
  name: "crear_producto",
  title: "Crear producto",
  description: "Da de alta un producto nuevo en el catálogo.",
  access: "write",
  inputShape: {
    nombre: z.string().trim().min(1),
    precio_minorista: pesosInput,
    precio_mayorista: pesosInput.optional(),
    stock_inicial: optionalWholeNumberInput.describe("Unidades disponibles al crearlo"),
    descripcion: z.string().trim().min(1).optional(),
    cafeina_mg: optionalWholeNumberInput.optional(),
    volumen_ml: optionalWholeNumberInput.optional(),
    activo: z.boolean().default(true),
  },
  async run(input) {
    try {
      const product = await createProduct({
        name: input.nombre,
        slug: null,
        description: input.descripcion ?? null,
        caffeineMg: input.cafeina_mg ?? null,
        volumeMl: input.volumen_ml ?? null,
        retailPriceCents: pesosToCents(input.precio_minorista),
        wholesalePriceCents: input.precio_mayorista === undefined ? null : pesosToCents(input.precio_mayorista),
        imageUrl: null,
        isActive: input.activo,
        stockUnits: input.stock_inicial,
      });
      revalidateProductPages();
      return succeeded({ producto_id: product.id });
    } catch (error) {
      if (isUniqueViolation(error)) return failed("Ya existe un producto con ese nombre.");
      throw error;
    }
  },
});

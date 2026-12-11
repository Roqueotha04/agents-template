import { z } from "zod";

export const productIdInput = z.uuid().describe("id del producto, tal como lo devuelve listar_productos");

export const pesosInput = z.number().positive().describe("Precio en pesos argentinos, sin centavos");

export const optionalWholeNumberInput = z.number().int().nonnegative();

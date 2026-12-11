import type { z } from "zod";
import type { Actor } from "@/lib/orders/actor";

export type CatalogToolAccess = "read" | "write";

export type CatalogToolOutcome = { ok: true; payload: object } | { ok: false; problem: string };

export interface CatalogTool<Shape extends z.ZodRawShape = z.ZodRawShape> {
  name: string;
  title: string;
  description: string;
  access: CatalogToolAccess;
  inputShape: Shape;
  run(input: z.output<z.ZodObject<Shape>>, actor: Actor): Promise<CatalogToolOutcome>;
}

export function defineCatalogTool<Shape extends z.ZodRawShape>(tool: CatalogTool<Shape>): CatalogTool<Shape> {
  return tool;
}

export function succeeded(payload: object): CatalogToolOutcome {
  return { ok: true, payload };
}

export function failed(problem: string): CatalogToolOutcome {
  return { ok: false, problem };
}

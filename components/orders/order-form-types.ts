import type { Customer, Product } from "@/lib/db/schema";

export type CatalogProduct = Pick<Product, "id" | "name" | "retailPriceCents" | "wholesalePriceCents">;

export type CustomerOption = Pick<Customer, "id" | "name" | "segment" | "address">;

export interface EditableOrderLine {
  key: string;
  productId: string;
  quantity: number;
}

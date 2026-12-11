import type { Metadata } from "next";
import { ProductCard } from "@/components/products/ProductCard";
import { EmptyState } from "@/components/ui/EmptyState";
import { LinkButton } from "@/components/ui/LinkButton";
import { PageHeader } from "@/components/ui/PageHeader";
import { listProducts } from "@/lib/products/product-queries";

export const metadata: Metadata = { title: "Productos" };

export default async function ProductsPage() {
  const products = await listProducts();

  return (
    <>
      <PageHeader
        eyebrow="Catálogo"
        title="Productos"
        description="Precios por unidad. Los pedidos nuevos toman el precio vigente al momento de cargarse."
        actions={<LinkButton href="/productos/nuevo">Nuevo producto</LinkButton>}
      />
      {products.length > 0 ? (
        <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {products.map((product) => (
            <li key={product.id}>
              <ProductCard product={product} />
            </li>
          ))}
        </ul>
      ) : (
        <EmptyState
          title="El catálogo está vacío"
          description="Cargá los sabores a mano o importalos desde la tienda con pnpm db:import-products."
          action={<LinkButton href="/productos/nuevo">Nuevo producto</LinkButton>}
        />
      )}
    </>
  );
}

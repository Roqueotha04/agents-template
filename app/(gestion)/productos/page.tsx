import type { Metadata } from "next";
import { ProductTable } from "@/components/products/ProductTable";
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
        description="Precios por unidad y stock disponible. Los pedidos nuevos toman el precio vigente al momento de cargarse."
        actions={<LinkButton href="/productos/nuevo">Nuevo producto</LinkButton>}
      />
      {products.length > 0 ? (
        <ProductTable products={products} />
      ) : (
        <EmptyState
          title="El catálogo está vacío"
          description="Cargá el primer producto con su stock inicial para que el bot pueda venderlo."
          action={<LinkButton href="/productos/nuevo">Nuevo producto</LinkButton>}
        />
      )}
    </>
  );
}

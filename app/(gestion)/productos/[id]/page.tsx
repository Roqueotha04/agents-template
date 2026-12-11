import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductForm } from "@/components/products/ProductForm";
import { ProductStockPanel } from "@/components/products/ProductStockPanel";
import { PageHeader } from "@/components/ui/PageHeader";
import { Panel } from "@/components/ui/Panel";
import { findProductById } from "@/lib/products/product-queries";
import { isUuid } from "@/lib/uuid";

export const metadata: Metadata = { title: "Editar producto" };

export default async function EditProductPage({ params }: PageProps<"/productos/[id]">) {
  const { id } = await params;
  const product = isUuid(id) ? await findProductById(id) : null;
  if (!product) notFound();

  return (
    <>
      <PageHeader eyebrow="Productos" title={product.name} description={`Slug: ${product.slug}`} />
      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_20rem] lg:items-start">
        <ProductStockPanel productId={product.id} stockUnits={product.stockUnits} className="lg:order-last" />
        <Panel title="Datos del producto">
          <ProductForm product={product} />
        </Panel>
      </div>
    </>
  );
}

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductForm } from "@/components/products/ProductForm";
import { StockBadge } from "@/components/products/StockBadge";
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
      <PageHeader
        eyebrow="Productos"
        title={product.name}
        actions={<StockBadge stockUnits={product.stockUnits} />}
      />
      <Panel>
        <ProductForm product={product} />
      </Panel>
    </>
  );
}

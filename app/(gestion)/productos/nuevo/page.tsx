import type { Metadata } from "next";
import { ProductForm } from "@/components/products/ProductForm";
import { PageHeader } from "@/components/ui/PageHeader";
import { Panel } from "@/components/ui/Panel";

export const metadata: Metadata = { title: "Nuevo producto" };

export default function NewProductPage() {
  return (
    <>
      <PageHeader eyebrow="Productos" title="Nuevo producto" />
      <Panel>
        <ProductForm />
      </Panel>
    </>
  );
}

import type { Metadata } from "next";
import { OrderForm } from "@/components/orders/OrderForm";
import { EmptyState } from "@/components/ui/EmptyState";
import { LinkButton } from "@/components/ui/LinkButton";
import { PageHeader } from "@/components/ui/PageHeader";
import { Panel } from "@/components/ui/Panel";
import { listCustomerOptions } from "@/lib/customers/customer-queries";
import { listActiveProducts } from "@/lib/products/product-queries";

export const metadata: Metadata = { title: "Nuevo pedido" };

export default async function NewOrderPage({ searchParams }: PageProps<"/pedidos/nuevo">) {
  const { cliente } = await searchParams;
  const [customers, products] = await Promise.all([listCustomerOptions(), listActiveProducts()]);

  const missingSetup = customers.length === 0 || products.length === 0;

  return (
    <>
      <PageHeader
        eyebrow="Pedidos"
        title="Nuevo pedido"
        description="El precio de cada unidad se toma del catálogo según el tipo de pedido."
        actions={
          <LinkButton href="/clientes/nuevo" variant="secondary">
            Nuevo cliente
          </LinkButton>
        }
      />
      {missingSetup ? (
        <EmptyState
          title={customers.length === 0 ? "Primero cargá un cliente" : "Primero cargá un producto"}
          description="Un pedido necesita al menos un cliente y un producto activo."
          action={
            <LinkButton href={customers.length === 0 ? "/clientes/nuevo" : "/productos/nuevo"}>
              {customers.length === 0 ? "Cargar cliente" : "Cargar producto"}
            </LinkButton>
          }
        />
      ) : (
        <Panel>
          <OrderForm
            customers={customers}
            products={products}
            preselectedCustomerId={typeof cliente === "string" ? cliente : undefined}
          />
        </Panel>
      )}
    </>
  );
}

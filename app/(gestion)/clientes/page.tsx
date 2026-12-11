import type { Metadata } from "next";
import { CustomerList } from "@/components/customers/CustomerList";
import { CustomerSearchForm } from "@/components/customers/CustomerSearchForm";
import { EmptyState } from "@/components/ui/EmptyState";
import { LinkButton } from "@/components/ui/LinkButton";
import { PageHeader } from "@/components/ui/PageHeader";
import { Panel } from "@/components/ui/Panel";
import { listCustomers } from "@/lib/customers/customer-queries";

export const metadata: Metadata = { title: "Clientes" };

export default async function CustomersPage({ searchParams }: PageProps<"/clientes">) {
  const { q } = await searchParams;
  const searchTerm = typeof q === "string" && q.trim() !== "" ? q.trim() : undefined;
  const customers = await listCustomers(searchTerm);

  return (
    <>
      <PageHeader
        eyebrow="Catálogo"
        title="Clientes"
        description="Cafeterías, kioscos, distribuidores y compradores directos."
        actions={<LinkButton href="/clientes/nuevo">Nuevo cliente</LinkButton>}
      />
      <CustomerSearchForm searchTerm={searchTerm} />
      {customers.length > 0 ? (
        <Panel flush>
          <CustomerList customers={customers} />
        </Panel>
      ) : (
        <EmptyState
          title={searchTerm ? `No encontramos “${searchTerm}”` : "Todavía no hay clientes"}
          description={
            searchTerm ? "Probá con el teléfono o el Instagram." : "Cargá el primero para poder armarle pedidos."
          }
          action={<LinkButton href="/clientes/nuevo">Nuevo cliente</LinkButton>}
        />
      )}
    </>
  );
}

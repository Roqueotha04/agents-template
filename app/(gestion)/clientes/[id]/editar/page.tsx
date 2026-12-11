import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CustomerForm } from "@/components/customers/CustomerForm";
import { PageHeader } from "@/components/ui/PageHeader";
import { Panel } from "@/components/ui/Panel";
import { findCustomerById } from "@/lib/customers/customer-queries";
import { isUuid } from "@/lib/uuid";

export const metadata: Metadata = { title: "Editar cliente" };

export default async function EditCustomerPage({ params }: PageProps<"/clientes/[id]/editar">) {
  const { id } = await params;
  const customer = isUuid(id) ? await findCustomerById(id) : null;
  if (!customer) notFound();

  return (
    <>
      <PageHeader eyebrow="Clientes" title={`Editar ${customer.name}`} />
      <Panel>
        <CustomerForm customer={customer} />
      </Panel>
    </>
  );
}

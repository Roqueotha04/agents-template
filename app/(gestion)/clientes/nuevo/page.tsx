import type { Metadata } from "next";
import { CustomerForm } from "@/components/customers/CustomerForm";
import { PageHeader } from "@/components/ui/PageHeader";
import { Panel } from "@/components/ui/Panel";

export const metadata: Metadata = { title: "Nuevo cliente" };

export default function NewCustomerPage() {
  return (
    <>
      <PageHeader eyebrow="Clientes" title="Nuevo cliente" />
      <Panel>
        <CustomerForm />
      </Panel>
    </>
  );
}

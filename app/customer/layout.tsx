import { AppShell } from "@/components/app-shell";
import { CustomerProvider } from "@/components/customer-provider";
import { CustomerSidebar } from "@/components/customer-sidebar";

export default function CustomerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AppShell title="Customer" links={<CustomerSidebar />}>
      <CustomerProvider>{children}</CustomerProvider>
    </AppShell>
  );
}

import { Logo } from "@/components/logo";
import { RoleSwitcher } from "@/components/role-switcher";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";

type Props = {
  title: string;
  links: React.ReactNode;
  children: React.ReactNode;
};

// Sidebar layout used by the admin side and the customer side
export function AppShell({ title, links, children }: Props) {
  return (
    <SidebarProvider>
      <div className="print:hidden">
        <Sidebar>
          <SidebarHeader className="px-4 py-5">
            <Logo />
          </SidebarHeader>
          <SidebarContent>{links}</SidebarContent>
          <SidebarFooter className="border-t border-sidebar-border p-4">
            <RoleSwitcher />
          </SidebarFooter>
        </Sidebar>
      </div>

      <SidebarInset className="min-w-0">
        <header className="sticky top-0 z-10 flex h-14 items-center gap-3 border-b bg-background px-4 print:hidden">
          <SidebarTrigger />
          <span className="text-sm font-medium">{title}</span>
        </header>
        <div className="mx-auto w-full max-w-6xl space-y-6 p-4 md:p-8">
          {children}
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}

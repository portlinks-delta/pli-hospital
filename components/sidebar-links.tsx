"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { LucideIcon } from "lucide-react";
import {
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";

export type SidebarLink = {
  title: string;
  url: string;
  icon: LucideIcon;
  count?: number;
  exact?: boolean; // active only on this page, not on the pages below it
};

type Props = {
  label: string;
  links: SidebarLink[];
};

export function SidebarLinks({ label, links }: Props) {
  const pathname = usePathname();
  const { setOpenMobile } = useSidebar();

  function isActive(link: SidebarLink) {
    if (pathname === link.url) return true;
    return !link.exact && pathname.startsWith(link.url + "/");
  }

  return (
    <SidebarGroup>
      <SidebarGroupLabel className="text-sidebar-foreground/70">
        {label}
      </SidebarGroupLabel>
      <SidebarMenu>
        {links.map((link) => (
          <SidebarMenuItem key={link.url}>
            <SidebarMenuButton asChild isActive={isActive(link)}>
              <Link href={link.url} onClick={() => setOpenMobile(false)}>
                <link.icon />
                <span>{link.title}</span>
              </Link>
            </SidebarMenuButton>
            {!!link.count && <SidebarMenuBadge>{link.count}</SidebarMenuBadge>}
          </SidebarMenuItem>
        ))}
      </SidebarMenu>
    </SidebarGroup>
  );
}

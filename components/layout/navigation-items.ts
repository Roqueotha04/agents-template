import {
  BookOpenText,
  Bot,
  Briefcase,
  Headset,
  Inbox,
  LayoutDashboard,
  ListTodo,
  Package,
  ReceiptText,
  Smartphone,
  Users,
  type LucideIcon,
} from "lucide-react";

export type WorkspaceId = "gestion" | "atencion";

export interface NavigationItem {
  href: string;
  label: string;
  bottomBarLabel?: string;
  icon: LucideIcon;
}

export interface NavigationSection {
  title: string;
  items: readonly NavigationItem[];
}

export interface Workspace {
  id: WorkspaceId;
  label: string;
  description: string;
  icon: LucideIcon;
  homeHref: string;
  sections: readonly NavigationSection[];
}

export type NavigationBadgeCounts = Partial<Record<string, number>>;

export const WORKSPACES: Record<WorkspaceId, Workspace> = {
  gestion: {
    id: "gestion",
    label: "Gestión",
    description: "Pedidos, tareas, clientes, catálogo y la configuración del bot de ventas.",
    icon: Briefcase,
    homeHref: "/",
    sections: [
      {
        title: "Operación",
        items: [
          { href: "/", label: "Resumen", icon: LayoutDashboard },
          { href: "/pedidos", label: "Pedidos", icon: ReceiptText },
          { href: "/tareas", label: "Tareas", icon: ListTodo },
        ],
      },
      {
        title: "Catálogo",
        items: [
          { href: "/clientes", label: "Clientes", icon: Users },
          { href: "/productos", label: "Productos", icon: Package },
        ],
      },
      {
        title: "Agente IA",
        items: [
          { href: "/agente", label: "Bot de ventas", bottomBarLabel: "Bot", icon: Bot },
          { href: "/agente/faq", label: "Preguntas frecuentes", icon: BookOpenText },
        ],
      },
    ],
  },
  atencion: {
    id: "atencion",
    label: "Atención",
    description: "Inbox de WhatsApp para seguir y tomar conversaciones, y el simulador para probar al bot.",
    icon: Headset,
    homeHref: "/chats",
    sections: [
      {
        title: "Conversaciones",
        items: [
          { href: "/chats", label: "Inbox", icon: Inbox },
          { href: "/simulador", label: "Simulador", icon: Smartphone },
        ],
      },
    ],
  },
};

export const WORKSPACE_ORDER: readonly WorkspaceId[] = ["gestion", "atencion"];

const ITEMS_HIDDEN_FROM_BOTTOM_BAR = new Set(["/agente/faq"]);

export function listWorkspaceItems(workspaceId: WorkspaceId): NavigationItem[] {
  return WORKSPACES[workspaceId].sections.flatMap((section) => section.items);
}

export function listBottomBarItems(workspaceId: WorkspaceId): NavigationItem[] {
  return listWorkspaceItems(workspaceId).filter((item) => !ITEMS_HIDDEN_FROM_BOTTOM_BAR.has(item.href));
}

function matchesPathname(itemHref: string, pathname: string): boolean {
  if (itemHref === "/") return pathname === "/";
  return pathname === itemHref || pathname.startsWith(`${itemHref}/`);
}

export function findActiveItemHref(items: readonly NavigationItem[], pathname: string): string | undefined {
  return items
    .filter((item) => matchesPathname(item.href, pathname))
    .sort((first, second) => second.href.length - first.href.length)[0]?.href;
}

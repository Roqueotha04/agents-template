import { AppShell } from "@/components/layout/AppShell";
import { requireAdmin } from "@/lib/auth/dal";
import { countConversationsNeedingHuman } from "@/lib/conversations/conversation-queries";

export default async function AtencionLayout({ children }: { children: React.ReactNode }) {
  const [admin, chatsNeedingHuman] = await Promise.all([requireAdmin(), countConversationsNeedingHuman()]);
  return (
    <AppShell
      workspaceId="atencion"
      adminName={admin.name}
      chatsNeedingHuman={chatsNeedingHuman}
      badgeCounts={{ "/chats": chatsNeedingHuman }}
    >
      {children}
    </AppShell>
  );
}

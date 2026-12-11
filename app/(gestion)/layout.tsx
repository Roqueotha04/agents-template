import { AssistantLauncher } from "@/components/assistant/AssistantLauncher";
import { AppShell } from "@/components/layout/AppShell";
import { requireAdmin } from "@/lib/auth/dal";
import { countConversationsNeedingHuman } from "@/lib/conversations/conversation-queries";
import { countOpenTasks } from "@/lib/tasks/task-queries";

export default async function GestionLayout({ children }: { children: React.ReactNode }) {
  const [admin, chatsNeedingHuman, openTasks] = await Promise.all([
    requireAdmin(),
    countConversationsNeedingHuman(),
    countOpenTasks(),
  ]);
  return (
    <AppShell
      workspaceId="gestion"
      adminName={admin.name}
      chatsNeedingHuman={chatsNeedingHuman}
      badgeCounts={{ "/tareas": openTasks }}
      floatingAction={<AssistantLauncher />}
    >
      {children}
    </AppShell>
  );
}

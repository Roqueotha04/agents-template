import { LogOut } from "lucide-react";
import { logout } from "@/actions/auth";

export function LogoutButton({ className = "" }: { className?: string }) {
  return (
    <form action={logout}>
      <button
        type="submit"
        aria-label="Cerrar sesión"
        title="Cerrar sesión"
        className={`grid size-9 place-items-center rounded-control text-ink-faint transition-colors hover:bg-muted hover:text-ink ${className}`}
      >
        <LogOut aria-hidden className="size-4" />
      </button>
    </form>
  );
}

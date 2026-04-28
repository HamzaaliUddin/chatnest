import { Avatar } from "@/components/ui/avatar";
import { IconButton } from "@/components/ui/icon-button";
import { MoreIcon, PlusIcon } from "@/components/ui/icons";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import type { User } from "@/types/chat";

interface SidebarHeaderProps {
  currentUser: User;
}

export function SidebarHeader({ currentUser }: SidebarHeaderProps) {
  return (
    <header className="flex items-center justify-between gap-3 px-4 pt-5 pb-3">
      <div className="flex items-center gap-3 min-w-0">
        <Avatar user={currentUser} size="md" status={currentUser.status} />
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-fg">
            {currentUser.name}
          </p>
          <p className="truncate text-xs text-fg-muted">
            {currentUser.lastSeenLabel}
          </p>
        </div>
      </div>
      <div className="flex items-center gap-1">
        <ThemeToggle />
        <IconButton variant="ghost" size="md" label="New chat">
          <PlusIcon />
        </IconButton>
        <IconButton variant="ghost" size="md" label="More options">
          <MoreIcon />
        </IconButton>
      </div>
    </header>
  );
}

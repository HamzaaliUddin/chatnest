import { Avatar } from "@/components/ui/avatar";
import type { User } from "@/types/chat";

interface TypingIndicatorProps {
  user: User;
}

export function TypingIndicator({ user }: TypingIndicatorProps) {
  return (
    <div className="flex items-end gap-2" aria-live="polite">
      <Avatar user={user} size="sm" />
      <div className="rounded-2xl rounded-bl-md border border-border bg-surface px-4 py-3 shadow-sm">
        <div className="flex items-center gap-1">
          <Dot delay="0ms" />
          <Dot delay="160ms" />
          <Dot delay="320ms" />
        </div>
        <span className="sr-only">{user.name} is typing</span>
      </div>
    </div>
  );
}

function Dot({ delay }: { delay: string }) {
  return (
    <span
      className="block h-2 w-2 rounded-full bg-fg-muted/70 animate-typing-dot"
      style={{ animationDelay: delay }}
    />
  );
}

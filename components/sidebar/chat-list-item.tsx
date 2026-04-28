"use client";

import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/cn";
import type { ChatListItemView } from "@/types/chat";

interface ChatListItemProps {
  view: ChatListItemView;
  isActive: boolean;
  onSelect: (chatId: string) => void;
}

export function ChatListItem({ view, isActive, onSelect }: ChatListItemProps) {
  const { chat, participant, preview } = view;
  const hasUnread = chat.unreadCount > 0;

  return (
    <button
      type="button"
      onClick={() => onSelect(chat.id)}
      className={cn(
        "flex w-full items-center gap-3 px-4 py-3 text-left transition-colors",
        "hover:bg-surface-hover focus-visible:bg-surface-hover focus-visible:outline-none",
        isActive && "bg-accent-soft/60 hover:bg-accent-soft/70",
      )}
    >
      <Avatar
        user={participant}
        size="md"
        status={participant.status}
      />
      <div className="min-w-0 flex-1">
        <div className="flex items-baseline justify-between gap-2">
          <p
            className={cn(
              "truncate text-sm",
              hasUnread ? "font-semibold text-fg" : "font-medium text-fg",
            )}
          >
            {participant.name}
          </p>
          <span
            className={cn(
              "shrink-0 text-xs",
              hasUnread ? "font-semibold text-accent" : "text-fg-muted",
            )}
          >
            {chat.lastActivityLabel}
          </span>
        </div>
        <div className="mt-0.5 flex items-center justify-between gap-2">
          <p
            className={cn(
              "truncate text-xs",
              chat.isTyping
                ? "italic text-accent"
                : hasUnread
                  ? "text-fg"
                  : "text-fg-muted",
            )}
          >
            {chat.isTyping ? "typing…" : preview}
          </p>
          {hasUnread ? <Badge>{chat.unreadCount}</Badge> : null}
        </div>
      </div>
    </button>
  );
}

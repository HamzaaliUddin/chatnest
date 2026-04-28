"use client";

import { Avatar } from "@/components/ui/avatar";
import { IconButton } from "@/components/ui/icon-button";
import {
  BackIcon,
  MoreIcon,
  PhoneIcon,
  VideoIcon,
} from "@/components/ui/icons";
import type { Chat, User } from "@/types/chat";

interface ChatHeaderProps {
  chat: Chat;
  participant: User;
  onBack?: () => void;
}

function getStatusLabel(participant: User, isTyping: boolean): string {
  if (isTyping) return "typing…";
  if (participant.status === "online") return "Online";
  return participant.lastSeenLabel;
}

export function ChatHeader({ chat, participant, onBack }: ChatHeaderProps) {
  const statusLabel = getStatusLabel(participant, chat.isTyping);

  return (
    <header className="flex items-center justify-between gap-3 border-b border-border bg-surface px-4 py-3">
      <div className="flex min-w-0 items-center gap-3">
        {onBack ? (
          <IconButton
            variant="ghost"
            size="md"
            label="Back to chats"
            onClick={onBack}
            className="md:hidden"
          >
            <BackIcon />
          </IconButton>
        ) : null}
        <Avatar user={participant} size="md" status={participant.status} />
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-fg">
            {participant.name}
          </p>
          <p
            className={
              chat.isTyping
                ? "truncate text-xs italic text-accent"
                : "truncate text-xs text-fg-muted"
            }
          >
            {statusLabel}
          </p>
        </div>
      </div>
      <div className="flex items-center gap-1">
        <IconButton variant="ghost" size="md" label="Start voice call">
          <PhoneIcon />
        </IconButton>
        <IconButton variant="ghost" size="md" label="Start video call">
          <VideoIcon />
        </IconButton>
        <IconButton variant="ghost" size="md" label="More options">
          <MoreIcon />
        </IconButton>
      </div>
    </header>
  );
}

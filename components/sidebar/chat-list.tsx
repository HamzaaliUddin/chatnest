"use client";

import { ChatListItem } from "./chat-list-item";
import type { ChatListItemView } from "@/types/chat";

interface ChatListProps {
  items: ChatListItemView[];
  selectedChatId: string | null;
  onSelect: (chatId: string) => void;
}

export function ChatList({ items, selectedChatId, onSelect }: ChatListProps) {
  if (items.length === 0) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center px-6 py-10 text-center">
        <p className="text-sm font-medium text-fg">No chats found</p>
        <p className="mt-1 text-xs text-fg-muted">
          Try a different name or message keyword.
        </p>
      </div>
    );
  }

  return (
    <ul className="flex-1 overflow-y-auto" role="listbox" aria-label="Chats">
      {items.map((view) => (
        <li key={view.chat.id}>
          <ChatListItem
            view={view}
            isActive={view.chat.id === selectedChatId}
            onSelect={onSelect}
          />
        </li>
      ))}
    </ul>
  );
}

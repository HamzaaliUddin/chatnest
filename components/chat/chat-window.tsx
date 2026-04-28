"use client";

import { useChat } from "@/components/providers/chat-provider";
import { getChatById, getUser } from "@/lib/chat-selectors";
import { cn } from "@/lib/cn";
import { ChatHeader } from "./chat-header";
import { EmptyState } from "./empty-state";
import { MessageInput } from "./message-input";
import { MessageList } from "./message-list";

interface ChatWindowProps {
  className?: string;
}

export function ChatWindow({ className }: ChatWindowProps) {
  const { selectedChatId, selectChat } = useChat();
  const chat = selectedChatId ? getChatById(selectedChatId) : undefined;
  const participant = chat ? getUser(chat.participantId) : undefined;

  if (!chat || !participant) {
    return (
      <section
        className={cn(
          "flex h-full w-full flex-col bg-bg",
          className,
        )}
        aria-label="Chat window"
      >
        <EmptyState />
      </section>
    );
  }

  return (
    <section
      className={cn("flex h-full w-full flex-col bg-bg", className)}
      aria-label={`Conversation with ${participant.name}`}
    >
      <ChatHeader
        chat={chat}
        participant={participant}
        onBack={() => selectChat(null)}
      />
      <MessageList chat={chat} />
      <MessageInput chatId={chat.id} />
    </section>
  );
}

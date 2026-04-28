"use client";

import { useMemo } from "react";
import { useAutoScroll } from "@/hooks/use-auto-scroll";
import {
  getMessagesForChat,
  getUser,
  groupMessagesByDay,
} from "@/lib/chat-selectors";
import { CURRENT_USER_ID } from "@/lib/mock-data";
import type { Chat } from "@/types/chat";
import { DateDivider } from "./date-divider";
import { MessageBubble } from "./message-bubble";
import { TypingIndicator } from "./typing-indicator";

interface MessageListProps {
  chat: Chat;
}

export function MessageList({ chat }: MessageListProps) {
  const groups = useMemo(
    () => groupMessagesByDay(getMessagesForChat(chat.id)),
    [chat.id],
  );
  const participant = getUser(chat.participantId);

  const scrollRef = useAutoScroll<HTMLDivElement>([chat.id, chat.isTyping]);

  return (
    <div
      ref={scrollRef}
      className="flex-1 overflow-y-auto bg-bg px-4 py-4 sm:px-6"
      role="log"
      aria-live="polite"
    >
      <div className="mx-auto flex w-full max-w-3xl flex-col gap-1.5">
        {groups.map((group) => {
          let prevSenderId: string | null = null;
          return (
            <section key={group.dayKey} className="flex flex-col gap-1.5">
              <DateDivider label={group.dayLabel} />
              {group.messages.map((message, index) => {
                const sender = getUser(message.senderId);
                if (!sender) return null;
                const isFromMe = message.senderId === CURRENT_USER_ID;
                const nextMessage = group.messages[index + 1];
                const isLastInGroup =
                  !nextMessage || nextMessage.senderId !== message.senderId;
                const isFirstInRun = prevSenderId !== message.senderId;
                prevSenderId = message.senderId;
                return (
                  <MessageBubble
                    key={message.id}
                    message={message}
                    sender={sender}
                    isFromMe={isFromMe}
                    showAvatar={isLastInGroup}
                    showSenderName={isFirstInRun && !isFromMe}
                  />
                );
              })}
            </section>
          );
        })}

        {chat.isTyping && participant ? (
          <div className="mt-2">
            <TypingIndicator user={participant} />
          </div>
        ) : null}
      </div>
    </div>
  );
}

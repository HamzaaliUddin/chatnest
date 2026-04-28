import {
  CURRENT_USER_ID,
  chats,
  dayLabels,
  dayOrder,
  messages,
  users,
} from "@/lib/mock-data";
import type {
  Chat,
  ChatListItemView,
  Message,
  MessageGroupView,
  User,
} from "@/types/chat";

export function getCurrentUser(): User {
  return users[CURRENT_USER_ID];
}

export function getUser(userId: string): User | undefined {
  return users[userId];
}

export function getChatById(chatId: string): Chat | undefined {
  return chats.find((c) => c.id === chatId);
}

export function getMessageById(messageId: string): Message | undefined {
  return messages.find((m) => m.id === messageId);
}

export function getMessagesForChat(chatId: string): Message[] {
  return messages.filter((m) => m.chatId === chatId);
}

export function buildChatListView(query: string): ChatListItemView[] {
  const normalized = query.trim().toLowerCase();
  return chats
    .map<ChatListItemView | null>((chat) => {
      const participant = users[chat.participantId];
      if (!participant) return null;
      const lastMessage = chat.lastMessageId
        ? getMessageById(chat.lastMessageId)
        : undefined;
      const isFromMe = lastMessage?.senderId === CURRENT_USER_ID;
      const preview = lastMessage
        ? `${isFromMe ? "You: " : ""}${lastMessage.body}`
        : "Say hello 👋";
      return { chat, participant, preview, isFromMe };
    })
    .filter((view): view is ChatListItemView => view !== null)
    .filter((view) => {
      if (!normalized) return true;
      return (
        view.participant.name.toLowerCase().includes(normalized) ||
        view.preview.toLowerCase().includes(normalized)
      );
    });
}

export function groupMessagesByDay(list: Message[]): MessageGroupView[] {
  const buckets = new Map<string, Message[]>();
  for (const msg of list) {
    const bucket = buckets.get(msg.dayKey) ?? [];
    bucket.push(msg);
    buckets.set(msg.dayKey, bucket);
  }
  return dayOrder
    .filter((key) => buckets.has(key))
    .map((key) => ({
      dayKey: key,
      dayLabel: dayLabels[key] ?? key,
      messages: buckets.get(key) ?? [],
    }));
}

export type UserStatus = "online" | "offline" | "away";

export interface User {
  id: string;
  name: string;
  initials: string;
  accentClass: string;
  status: UserStatus;
  lastSeenLabel: string;
}

export type MessageStatus = "sent" | "delivered" | "read";

export interface Message {
  id: string;
  chatId: string;
  senderId: string;
  body: string;
  timeLabel: string;
  dayKey: string;
  status: MessageStatus;
}

export interface Chat {
  id: string;
  participantId: string;
  unreadCount: number;
  isTyping: boolean;
  lastMessageId: string | null;
  lastActivityLabel: string;
}

export interface ChatListItemView {
  chat: Chat;
  participant: User;
  preview: string;
  isFromMe: boolean;
}

export interface MessageGroupView {
  dayKey: string;
  dayLabel: string;
  messages: Message[];
}

"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";

interface ChatContextValue {
  selectedChatId: string | null;
  selectChat: (chatId: string | null) => void;
  drafts: Record<string, string>;
  setDraft: (chatId: string, value: string) => void;
}

const ChatContext = createContext<ChatContextValue | null>(null);

interface ChatProviderProps {
  children: React.ReactNode;
  initialChatId?: string | null;
}

export function ChatProvider({
  children,
  initialChatId = null,
}: ChatProviderProps) {
  const [selectedChatId, setSelectedChatId] = useState<string | null>(
    initialChatId,
  );
  const [drafts, setDrafts] = useState<Record<string, string>>({});

  const selectChat = useCallback((chatId: string | null) => {
    setSelectedChatId(chatId);
  }, []);

  const setDraft = useCallback((chatId: string, value: string) => {
    setDrafts((prev) => ({ ...prev, [chatId]: value }));
  }, []);

  const value = useMemo<ChatContextValue>(
    () => ({ selectedChatId, selectChat, drafts, setDraft }),
    [selectedChatId, selectChat, drafts, setDraft],
  );

  return <ChatContext.Provider value={value}>{children}</ChatContext.Provider>;
}

export function useChat(): ChatContextValue {
  const ctx = useContext(ChatContext);
  if (!ctx) {
    throw new Error("useChat must be used inside a ChatProvider");
  }
  return ctx;
}

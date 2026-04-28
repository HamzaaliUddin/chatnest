"use client";

import { ChatProvider, useChat } from "@/components/providers/chat-provider";
import { ChatWindow } from "@/components/chat/chat-window";
import { Sidebar } from "@/components/sidebar/sidebar";
import { cn } from "@/lib/cn";

function ChatShell() {
  const { selectedChatId } = useChat();
  const showChatPaneOnMobile = selectedChatId !== null;

  return (
    <div className="flex h-dvh w-full bg-bg text-fg">
      <Sidebar
        className={cn(
          "md:w-[340px] lg:w-[380px] md:flex",
          showChatPaneOnMobile ? "hidden md:flex" : "flex",
        )}
      />
      <ChatWindow
        className={cn(
          "flex-1",
          showChatPaneOnMobile ? "flex" : "hidden md:flex",
        )}
      />
    </div>
  );
}

export function ChatApp() {
  return (
    <ChatProvider initialChatId="c-elena">
      <ChatShell />
    </ChatProvider>
  );
}

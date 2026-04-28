"use client";

import { useMemo, useState } from "react";
import { useChat } from "@/components/providers/chat-provider";
import { buildChatListView, getCurrentUser } from "@/lib/chat-selectors";
import { cn } from "@/lib/cn";
import { ChatList } from "./chat-list";
import { SearchBar } from "./search-bar";
import { SidebarHeader } from "./sidebar-header";

interface SidebarProps {
  className?: string;
}

export function Sidebar({ className }: SidebarProps) {
  const { selectedChatId, selectChat } = useChat();
  const [query, setQuery] = useState("");

  const currentUser = useMemo(() => getCurrentUser(), []);
  const items = useMemo(() => buildChatListView(query), [query]);

  return (
    <aside
      className={cn(
        "flex h-full w-full flex-col border-r border-border bg-surface",
        className,
      )}
      aria-label="Chats sidebar"
    >
      <SidebarHeader currentUser={currentUser} />
      <SearchBar value={query} onChange={setQuery} />
      <ChatList
        items={items}
        selectedChatId={selectedChatId}
        onSelect={selectChat}
      />
    </aside>
  );
}

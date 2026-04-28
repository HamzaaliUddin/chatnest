import { ChatBubbleIcon } from "@/components/ui/icons";

export function EmptyState() {
  return (
    <div className="flex h-full flex-1 flex-col items-center justify-center bg-bg px-6 text-center">
      <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-accent-soft text-accent">
        <ChatBubbleIcon width={28} height={28} />
      </div>
      <h2 className="text-lg font-semibold text-fg">Pick a conversation</h2>
      <p className="mt-1 max-w-sm text-sm text-fg-muted">
        Select one of your chats from the sidebar to start reading messages, or
        search for someone you want to talk to.
      </p>
    </div>
  );
}

import { Avatar } from "@/components/ui/avatar";
import { CheckIcon, DoubleCheckIcon } from "@/components/ui/icons";
import { cn } from "@/lib/cn";
import type { Message, User } from "@/types/chat";

interface MessageBubbleProps {
  message: Message;
  sender: User;
  isFromMe: boolean;
  showAvatar: boolean;
  showSenderName: boolean;
}

function StatusIcon({ status }: { status: Message["status"] }) {
  if (status === "sent") {
    return <CheckIcon width={14} height={14} className="text-white/70" />;
  }
  return (
    <DoubleCheckIcon
      width={16}
      height={16}
      className={status === "read" ? "text-sky-200" : "text-white/70"}
    />
  );
}

export function MessageBubble({
  message,
  sender,
  isFromMe,
  showAvatar,
  showSenderName,
}: MessageBubbleProps) {
  return (
    <div
      className={cn(
        "flex w-full items-end gap-2",
        isFromMe ? "justify-end" : "justify-start",
      )}
    >
      {!isFromMe ? (
        <div className="w-9 shrink-0">
          {showAvatar ? <Avatar user={sender} size="sm" /> : null}
        </div>
      ) : null}

      <div
        className={cn(
          "flex max-w-[78%] flex-col sm:max-w-[68%]",
          isFromMe ? "items-end" : "items-start",
        )}
      >
        {showSenderName && !isFromMe ? (
          <span className="mb-1 px-3 text-xs font-medium text-fg-muted">
            {sender.name}
          </span>
        ) : null}

        <div
          className={cn(
            "rounded-2xl px-4 py-2 text-sm leading-relaxed shadow-sm transition-shadow",
            isFromMe
              ? "bg-accent text-white rounded-br-md"
              : "bg-surface text-fg border border-border rounded-bl-md",
          )}
        >
          <p className="whitespace-pre-wrap break-words">{message.body}</p>
          <div
            className={cn(
              "mt-1 flex items-center gap-1 text-[10px]",
              isFromMe ? "justify-end text-white/80" : "justify-end text-fg-muted",
            )}
          >
            <span>{message.timeLabel}</span>
            {isFromMe ? <StatusIcon status={message.status} /> : null}
          </div>
        </div>
      </div>
    </div>
  );
}

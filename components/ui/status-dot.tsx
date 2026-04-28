import { cn } from "@/lib/cn";
import type { UserStatus } from "@/types/chat";

interface StatusDotProps {
  status: UserStatus;
  className?: string;
  ring?: boolean;
}

const statusColor: Record<UserStatus, string> = {
  online: "bg-emerald-500",
  away: "bg-amber-500",
  offline: "bg-zinc-400 dark:bg-zinc-500",
};

export function StatusDot({ status, className, ring = false }: StatusDotProps) {
  return (
    <span
      aria-label={`Status: ${status}`}
      className={cn(
        "block rounded-full",
        statusColor[status],
        ring && "ring-2 ring-surface",
        className,
      )}
    />
  );
}

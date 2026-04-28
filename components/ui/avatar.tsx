import { cn } from "@/lib/cn";
import type { User, UserStatus } from "@/types/chat";
import { StatusDot } from "./status-dot";

type AvatarSize = "sm" | "md" | "lg";

interface AvatarProps {
  user: Pick<User, "name" | "initials" | "accentClass">;
  size?: AvatarSize;
  status?: UserStatus;
  className?: string;
}

const sizeClasses: Record<AvatarSize, string> = {
  sm: "h-9 w-9 text-xs",
  md: "h-11 w-11 text-sm",
  lg: "h-14 w-14 text-base",
};

const dotSizes: Record<AvatarSize, string> = {
  sm: "h-2.5 w-2.5 -bottom-0 -right-0",
  md: "h-3 w-3 bottom-0 right-0",
  lg: "h-3.5 w-3.5 bottom-0.5 right-0.5",
};

export function Avatar({
  user,
  size = "md",
  status,
  className,
}: AvatarProps) {
  return (
    <div className={cn("relative shrink-0", className)}>
      <div
        className={cn(
          "flex items-center justify-center rounded-full font-semibold text-white shadow-sm select-none",
          sizeClasses[size],
          user.accentClass,
        )}
        aria-label={user.name}
      >
        {user.initials}
      </div>
      {status ? (
        <StatusDot
          status={status}
          ring
          className={cn("absolute", dotSizes[size])}
        />
      ) : null}
    </div>
  );
}

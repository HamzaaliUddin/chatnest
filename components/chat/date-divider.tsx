interface DateDividerProps {
  label: string;
}

export function DateDivider({ label }: DateDividerProps) {
  return (
    <div className="my-2 flex items-center justify-center">
      <span className="rounded-full bg-surface px-3 py-1 text-[11px] font-medium uppercase tracking-wide text-fg-muted shadow-sm border border-border">
        {label}
      </span>
    </div>
  );
}

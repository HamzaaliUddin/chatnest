"use client";

import { useEffect, useRef } from "react";

interface EmojiPickerProps {
  open: boolean;
  onClose: () => void;
  onSelect: (emoji: string) => void;
}

const EMOJI_CATEGORIES: { label: string; emojis: string[] }[] = [
  {
    label: "Smileys",
    emojis: ["😀", "😄", "😁", "😆", "😅", "🤣", "😂", "🙂", "😉", "😊", "😇", "🥰", "😍", "🤩", "😘"],
  },
  {
    label: "Reactions",
    emojis: ["👍", "👎", "👏", "🙌", "🙏", "💪", "🔥", "✨", "🎉", "💯", "❤️", "💔", "😎", "🤔", "😴"],
  },
  {
    label: "Objects",
    emojis: ["📎", "📌", "📷", "🎵", "📅", "💡", "📖", "✏️", "🚀", "🌍", "☕", "🍕", "🎂", "🎁", "🏆"],
  },
];

export function EmojiPicker({ open, onClose, onSelect }: EmojiPickerProps) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;
    function onDocClick(e: MouseEvent) {
      if (!ref.current) return;
      if (!ref.current.contains(e.target as Node)) onClose();
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    document.addEventListener("mousedown", onDocClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDocClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      ref={ref}
      role="dialog"
      aria-label="Emoji picker"
      className="absolute bottom-full left-0 mb-2 w-72 max-w-[calc(100vw-2rem)] rounded-2xl border border-border bg-surface p-3 shadow-lg"
    >
      <div className="max-h-64 overflow-y-auto pr-1">
        {EMOJI_CATEGORIES.map((category) => (
          <div key={category.label} className="mb-3 last:mb-0">
            <p className="mb-1 px-1 text-[11px] font-semibold uppercase tracking-wide text-fg-muted">
              {category.label}
            </p>
            <div className="grid grid-cols-7 gap-1">
              {category.emojis.map((emoji) => (
                <button
                  key={emoji}
                  type="button"
                  onClick={() => onSelect(emoji)}
                  className="rounded-md p-1.5 text-xl transition-colors hover:bg-surface-hover focus-visible:bg-surface-hover focus-visible:outline-none"
                  aria-label={`Insert ${emoji}`}
                >
                  {emoji}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

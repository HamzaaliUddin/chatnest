"use client";

import { useCallback, useRef, useState } from "react";
import { useChat } from "@/components/providers/chat-provider";
import { IconButton } from "@/components/ui/icon-button";
import {
  PaperclipIcon,
  SendIcon,
  SmileIcon,
} from "@/components/ui/icons";
import { EmojiPicker } from "./emoji-picker";

interface MessageInputProps {
  chatId: string;
}

export function MessageInput({ chatId }: MessageInputProps) {
  const { drafts, setDraft } = useChat();
  const value = drafts[chatId] ?? "";
  const [emojiOpen, setEmojiOpen] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  const resize = useCallback(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 160)}px`;
  }, []);

  const handleChange = useCallback(
    (next: string) => {
      setDraft(chatId, next);
      // resize on next frame after value commits
      requestAnimationFrame(resize);
    },
    [chatId, setDraft, resize],
  );

  const handleSend = useCallback(() => {
    if (!value.trim()) return;
    // UI-only: clear the draft so the input visually resets
    setDraft(chatId, "");
    requestAnimationFrame(resize);
  }, [chatId, value, setDraft, resize]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const insertEmoji = (emoji: string) => {
    handleChange(value + emoji);
    textareaRef.current?.focus();
  };

  return (
    <div className="border-t border-border bg-surface px-3 py-3 sm:px-4">
      <div className="mx-auto flex w-full max-w-3xl items-end gap-2">
        <div className="relative">
          <IconButton
            variant="ghost"
            size="md"
            label="Open emoji picker"
            onClick={() => setEmojiOpen((v) => !v)}
            aria-expanded={emojiOpen}
          >
            <SmileIcon />
          </IconButton>
          <EmojiPicker
            open={emojiOpen}
            onClose={() => setEmojiOpen(false)}
            onSelect={insertEmoji}
          />
        </div>

        <IconButton variant="ghost" size="md" label="Attach file">
          <PaperclipIcon />
        </IconButton>

        <div className="flex flex-1 items-end rounded-2xl border border-border bg-surface-hover px-3 py-1.5 transition-colors focus-within:border-accent focus-within:ring-2 focus-within:ring-accent/30">
          <label htmlFor="chat-message-input" className="sr-only">
            Message
          </label>
          <textarea
            id="chat-message-input"
            ref={textareaRef}
            rows={1}
            value={value}
            onChange={(e) => handleChange(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Write a message…"
            className="block max-h-40 min-h-[1.5rem] w-full resize-none bg-transparent py-1.5 text-sm leading-6 text-fg placeholder:text-fg-muted focus:outline-none"
          />
        </div>

        <IconButton
          variant="solid"
          size="md"
          label="Send message"
          disabled={!value.trim()}
          onClick={handleSend}
        >
          <SendIcon />
        </IconButton>
      </div>
    </div>
  );
}

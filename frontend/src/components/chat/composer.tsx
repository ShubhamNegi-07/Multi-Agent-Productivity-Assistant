"use client";

import {
  type ChangeEvent,
  type FormEvent,
  type KeyboardEvent,
  useEffect,
  useRef,
} from "react";
import { ArrowUp } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

interface ComposerProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
  disabled?: boolean;
  placeholder?: string;
}

export function Composer({
  value,
  onChange,
  onSubmit,
  disabled = false,
  placeholder = "Describe the work in front of you…",
}: ComposerProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    const textarea = textareaRef.current;
    if (!textarea) return;
    textarea.style.height = "auto";
    textarea.style.height = `${Math.min(textarea.scrollHeight, 160)}px`;
  }, [value]);

  const canSubmit = !disabled && value.length <= 10_000 && Boolean(value.trim());

  function submit(event?: FormEvent<HTMLFormElement>) {
    event?.preventDefault();
    if (canSubmit) onSubmit();
  }

  function handleKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (
      event.key === "Enter" &&
      !event.shiftKey &&
      !event.nativeEvent.isComposing
    ) {
      event.preventDefault();
      submit();
    }
  }

  function handleChange(event: ChangeEvent<HTMLTextAreaElement>) {
    onChange(event.target.value);
  }

  return (
    <div className="shrink-0 flex justify-center px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:px-6">
      <form className="pointer-events-auto w-full max-w-3xl font-hafferXh" onSubmit={submit}>
        <div className="relative mx-auto w-full rounded-2xl bg-white/95 shadow-[0_24px_60px_-16px_rgba(74,61,111,0.18)] backdrop-blur-2xl">
          {/* Text input area */}
          <div className="relative flex min-h-16 w-full items-center px-4 py-3">
            <Textarea
              aria-label="Message assistant"
              className="min-h-11 max-h-[min(10rem,25dvh)] w-full resize-none break-words rounded-md !border-0 bg-transparent py-1.5 pr-14 font-hafferXh text-base leading-6 text-[#232037] shadow-none placeholder:text-[#5d596e] outline-none focus:!border-0 focus:outline-none focus:ring-0 focus-visible:!outline-none focus-visible:!ring-0 sm:text-sm"
              maxLength={10000}
              data-gramm="false"
              disabled={disabled}
              onChange={handleChange}
              onKeyDown={handleKeyDown}
              placeholder={placeholder}
              ref={textareaRef}
              rows={1}
              spellCheck={false}
              value={value}
            />
            <Button
              aria-label="Send message"
              className="absolute right-2 top-1/2 flex size-11 min-w-11 -translate-y-1/2 items-center justify-center rounded-full bg-[#563593] text-white shadow-sm transition-all duration-200 hover:scale-105 active:scale-95 disabled:opacity-30 sm:right-3"
              disabled={!canSubmit}
              size="icon"
              type="submit"
            >
              <ArrowUp className="size-4" aria-hidden="true" />
            </Button>
          </div>
        </div>
      </form>
    </div>
  );
}

"use client";

import { useState } from "react";

type Props = {
  placeholder: string;
  busy: boolean;
  onSend: (text: string) => void;
  onStop: () => void;
};

export function Composer({ placeholder, busy, onSend, onStop }: Props) {
  const [input, setInput] = useState("");

  function submit() {
    const text = input.trim();
    if (!text || busy) return;
    onSend(text);
    setInput("");
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        submit();
      }}
      className="mx-auto flex w-full max-w-3xl items-end gap-2 rounded-lg border border-foreground bg-background p-2"
    >
      <label htmlFor="prompt" className="sr-only">
        Message
      </label>
      <textarea
        id="prompt"
        rows={2}
        value={input}
        placeholder={placeholder}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter" && !e.shiftKey) {
            if (e.nativeEvent.isComposing || e.keyCode === 229) return;
            e.preventDefault();
            submit();
          }
        }}
        className="min-h-12 flex-1 resize-none bg-transparent px-2 py-1 text-sm leading-relaxed placeholder:text-muted-foreground focus:outline-none"
      />
      {busy ? (
        <button
          type="button"
          onClick={onStop}
          className="rounded-md border border-foreground px-4 py-2 font-mono text-xs uppercase tracking-widest"
        >
          Stop
        </button>
      ) : (
        <button
          type="submit"
          disabled={!input.trim()}
          className="rounded-md bg-foreground px-4 py-2 font-mono text-xs uppercase tracking-widest text-background disabled:opacity-40"
        >
          Send
        </button>
      )}
    </form>
  );
}

"use client";

import type { UIMessage } from "ai";
import { Streamdown } from "streamdown";

type Props = {
  messages: UIMessage[];
  isWaiting: boolean;
};

export function MessageList({ messages, isWaiting }: Props) {
  return (
    <ol className="mx-auto flex w-full max-w-3xl flex-col gap-6" aria-live="polite">
      {messages.map((message) => {
        const text = message.parts
          .filter((part) => part.type === "text")
          .map((part) => part.text)
          .join("");
        const isUser = message.role === "user";

        return (
          <li key={message.id} className={`flex flex-col gap-1 ${isUser ? "items-end" : "items-start"}`}>
            <span className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
              {isUser ? "You" : "Study AI"}
            </span>
            {isUser ? (
              <p className="max-w-[85%] whitespace-pre-wrap rounded-lg bg-foreground px-4 py-3 text-sm leading-relaxed text-background">
                {text}
              </p>
            ) : (
              <div className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm leading-relaxed">
                <Streamdown>{text}</Streamdown>
              </div>
            )}
          </li>
        );
      })}
      {isWaiting && (
        <li className="flex flex-col items-start gap-1">
          <span className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">Study AI</span>
          <span className="rounded-lg border border-border bg-background px-4 py-3 font-mono text-sm text-muted-foreground">
            thinking…
          </span>
        </li>
      )}
    </ol>
  );
}

"use client";

import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport } from "ai";
import { useState } from "react";

import { Composer } from "@/components/composer";
import { MessageList } from "@/components/message-list";
import { SettingsPanel } from "@/components/settings-panel";
import { MODES, PROVIDERS, type ModeId, type ProviderId } from "@/lib/catalog";

const STARTERS: Record<ModeId, string[]> = {
  tutor: ["Help me understand derivatives", "Walk me through balancing a chemical equation"],
  explain: ["Explain recursion with an example", "What caused the French Revolution?"],
  summarize: ["Summarize the water cycle", "Key points of supply and demand"],
  quiz: ["Quiz me on World War II", "Quiz me on basic Spanish verbs"],
};

const transport = new DefaultChatTransport({ api: "/api/chat" });

export function StudyChat({ providerStatus }: { providerStatus: Record<ProviderId, boolean> }) {
  const initialProvider = PROVIDERS.find((p) => providerStatus[p.id]) ?? PROVIDERS[0];
  const [provider, setProvider] = useState<ProviderId>(initialProvider.id);
  const [model, setModel] = useState(initialProvider.models[0].id);
  const [mode, setMode] = useState<ModeId>("tutor");

  const { messages, sendMessage, status, stop, error, clearError, setMessages } = useChat({ transport });
  const busy = status === "submitted" || status === "streaming";
  const activeMode = MODES.find((m) => m.id === mode) ?? MODES[0];

  function send(text: string) {
    clearError();
    sendMessage({ text }, { body: { provider, model, mode } });
  }

  return (
    <div className="flex min-h-dvh flex-col lg:h-dvh lg:flex-row">
      <SettingsPanel
        providerStatus={providerStatus}
        provider={provider}
        model={model}
        mode={mode}
        disabled={busy}
        onProviderChange={(id) => {
          setProvider(id);
          setModel(PROVIDERS.find((p) => p.id === id)!.models[0].id);
        }}
        onModelChange={setModel}
        onModeChange={setMode}
      />

      <main className="graph-paper flex flex-1 flex-col lg:min-h-0">
        <header className="flex items-center justify-between gap-4 border-b border-border bg-background/90 px-4 py-3 lg:px-8">
          <p className="font-mono text-xs text-muted-foreground">
            {PROVIDERS.find((p) => p.id === provider)?.name} / {model} / {activeMode.label}
          </p>
          {messages.length > 0 && (
            <button
              type="button"
              disabled={busy}
              onClick={() => setMessages([])}
              className="font-mono text-xs uppercase tracking-widest underline-offset-4 hover:underline disabled:opacity-40"
            >
              New session
            </button>
          )}
        </header>

        <div className="flex-1 overflow-y-auto px-4 py-8 lg:px-8">
          {messages.length === 0 ? (
            <div className="mx-auto flex max-w-3xl flex-col gap-4">
              <h2 className="font-mono text-xl font-semibold text-balance">{activeMode.hint}.</h2>
              <div className="flex flex-wrap gap-2">
                {STARTERS[mode].map((starter) => (
                  <button
                    key={starter}
                    type="button"
                    onClick={() => send(starter)}
                    className="rounded-full border border-foreground bg-background px-4 py-2 text-sm hover:bg-highlight"
                  >
                    {starter}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <MessageList messages={messages} isWaiting={status === "submitted"} />
          )}

          {error && (
            <p
              role="alert"
              className="mx-auto mt-6 max-w-3xl rounded-lg border border-foreground bg-highlight/40 px-4 py-3 text-sm leading-relaxed"
            >
              {error.message}
            </p>
          )}
        </div>

        <div className="border-t border-border bg-background/90 px-4 py-4 lg:px-8">
          <Composer placeholder={activeMode.placeholder} busy={busy} onSend={send} onStop={stop} />
        </div>
      </main>
    </div>
  );
}

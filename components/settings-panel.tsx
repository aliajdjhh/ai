"use client";

import { MODES, PROVIDERS, type ModeId, type ProviderId } from "@/lib/catalog";

type Props = {
  providerStatus: Record<ProviderId, boolean>;
  provider: ProviderId;
  model: string;
  mode: ModeId;
  disabled: boolean;
  onProviderChange: (id: ProviderId) => void;
  onModelChange: (id: string) => void;
  onModeChange: (id: ModeId) => void;
};

export function SettingsPanel({
  providerStatus,
  provider,
  model,
  mode,
  disabled,
  onProviderChange,
  onModelChange,
  onModeChange,
}: Props) {
  const activeProvider = PROVIDERS.find((p) => p.id === provider) ?? PROVIDERS[0];

  return (
    <aside className="flex flex-col gap-6 border-b border-border bg-background p-4 lg:w-80 lg:shrink-0 lg:border-b-0 lg:border-r lg:p-6">
      <div className="flex flex-col gap-1">
        <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Study AI</p>
        <h1 className="font-mono text-2xl font-semibold text-balance">
          <span className="highlight-mark px-1">Learn</span> with any model
        </h1>
      </div>

      <fieldset className="flex flex-col gap-2" disabled={disabled}>
        <legend className="mb-2 font-mono text-xs uppercase tracking-widest text-muted-foreground">Provider</legend>
        <div className="grid grid-cols-2 gap-2 lg:grid-cols-1">
          {PROVIDERS.map((p) => {
            const selected = p.id === provider;
            const ready = providerStatus[p.id];
            return (
              <button
                key={p.id}
                type="button"
                aria-pressed={selected}
                onClick={() => onProviderChange(p.id)}
                className={`flex items-center justify-between gap-2 rounded-lg border px-3 py-2 text-left text-sm transition-colors disabled:opacity-60 ${
                  selected
                    ? "border-foreground bg-foreground text-background"
                    : "border-border bg-background text-foreground hover:border-foreground"
                }`}
              >
                <span className="font-medium">{p.name}</span>
                <span
                  className={`flex items-center gap-1 font-mono text-[11px] ${
                    selected ? "text-background" : "text-muted-foreground"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`size-2 rounded-full ${ready ? "bg-highlight" : "border border-current"}`}
                  />
                  {ready ? "key set" : "no key"}
                </span>
              </button>
            );
          })}
        </div>
        {!providerStatus[provider] && (
          <p role="status" className="text-xs leading-relaxed text-muted-foreground">
            <code className="font-mono text-foreground">{activeProvider.envVar}</code> isn&apos;t available in this
            environment. It&apos;s used on deployments where the variable is set.
          </p>
        )}
      </fieldset>

      <div className="flex flex-col gap-2">
        <label htmlFor="model" className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
          Model
        </label>
        <select
          id="model"
          value={model}
          disabled={disabled}
          onChange={(e) => onModelChange(e.target.value)}
          className="rounded-lg border border-border bg-background px-3 py-2 text-sm focus:border-foreground focus:outline-none"
        >
          {activeProvider.models.map((m) => (
            <option key={m.id} value={m.id}>
              {m.label}
            </option>
          ))}
        </select>
      </div>

      <fieldset className="flex flex-col gap-2" disabled={disabled}>
        <legend className="mb-2 font-mono text-xs uppercase tracking-widest text-muted-foreground">Mode</legend>
        <div className="grid grid-cols-2 gap-2 lg:grid-cols-1">
          {MODES.map((m) => {
            const selected = m.id === mode;
            return (
              <button
                key={m.id}
                type="button"
                aria-pressed={selected}
                onClick={() => onModeChange(m.id)}
                className={`flex flex-col gap-0.5 rounded-lg border px-3 py-2 text-left transition-colors ${
                  selected ? "border-foreground bg-highlight/40" : "border-border hover:border-foreground"
                }`}
              >
                <span className="text-sm font-medium">{m.label}</span>
                <span className="hidden text-xs leading-relaxed text-muted-foreground lg:block">{m.hint}</span>
              </button>
            );
          })}
        </div>
      </fieldset>
    </aside>
  );
}

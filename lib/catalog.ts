export type ProviderId = "openai" | "anthropic" | "google" | "openrouter";

export type ModelOption = { id: string; label: string };

export type ProviderInfo = {
  id: ProviderId;
  name: string;
  envVar: string;
  models: ModelOption[];
};

export const PROVIDERS: ProviderInfo[] = [
  {
    id: "openai",
    name: "OpenAI",
    envVar: "OPENAI_API_KEY",
    models: [
      { id: "gpt-5-mini", label: "GPT-5 mini" },
      { id: "gpt-5.5", label: "GPT-5.5" },
    ],
  },
  {
    id: "anthropic",
    name: "Anthropic",
    envVar: "ANTHROPIC_API_KEY",
    models: [
      { id: "claude-haiku-4-5", label: "Claude Haiku 4.5" },
      { id: "claude-sonnet-4-6", label: "Claude Sonnet 4.6" },
    ],
  },
  {
    id: "google",
    name: "Gemini",
    envVar: "GEMINI_API_KEY",
    models: [
      { id: "gemini-2.5-flash", label: "Gemini 2.5 Flash" },
      { id: "gemini-2.5-pro", label: "Gemini 2.5 Pro" },
    ],
  },
  {
    id: "openrouter",
    name: "OpenRouter",
    envVar: "OPENROUTER_API_KEY",
    models: [
      { id: "deepseek/deepseek-chat", label: "DeepSeek Chat" },
      { id: "meta-llama/llama-3.3-70b-instruct", label: "Llama 3.3 70B" },
      { id: "x-ai/grok-4.5", label: "Grok 4.5" },
    ],
  },
];

export type ModeId = "tutor" | "explain" | "summarize" | "quiz";

export const MODES: { id: ModeId; label: string; hint: string; placeholder: string }[] = [
  {
    id: "tutor",
    label: "Tutor",
    hint: "Guided questions that help you work it out",
    placeholder: "What are you studying right now?",
  },
  {
    id: "explain",
    label: "Explain",
    hint: "Plain-language breakdowns with examples",
    placeholder: "Explain a concept, e.g. how photosynthesis works",
  },
  {
    id: "summarize",
    label: "Summarize",
    hint: "Paste notes, get key points back",
    placeholder: "Paste your notes or a passage to summarize",
  },
  {
    id: "quiz",
    label: "Quiz me",
    hint: "Practice questions with answers at the end",
    placeholder: "Name a topic to be quizzed on",
  },
];

export function findModel(providerId: string, modelId: string) {
  const provider = PROVIDERS.find((p) => p.id === providerId);
  const model = provider?.models.find((m) => m.id === modelId);
  return provider && model ? { provider, model } : null;
}

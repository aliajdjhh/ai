import "server-only";

import { createAnthropic } from "@ai-sdk/anthropic";
import { createGoogle } from "@ai-sdk/google";
import { createOpenAI } from "@ai-sdk/openai";
import { createOpenRouter } from "@openrouter/ai-sdk-provider";
import type { LanguageModel } from "ai";

import { PROVIDERS, type ProviderId } from "./catalog";

function readKey(providerId: ProviderId): string | undefined {
  const envVar = PROVIDERS.find((p) => p.id === providerId)?.envVar;
  const value = envVar ? process.env[envVar]?.trim() : undefined;
  return value ? value : undefined;
}

export function getProviderStatus(): Record<ProviderId, boolean> {
  return {
    openai: Boolean(readKey("openai")),
    anthropic: Boolean(readKey("anthropic")),
    google: Boolean(readKey("google")),
    openrouter: Boolean(readKey("openrouter")),
  };
}

export function getLanguageModel(providerId: ProviderId, modelId: string): LanguageModel | null {
  const apiKey = readKey(providerId);
  if (!apiKey) return null;

  switch (providerId) {
    case "openai":
      return createOpenAI({ apiKey })(modelId);
    case "anthropic":
      return createAnthropic({ apiKey })(modelId);
    case "google":
      // The Google provider defaults to GOOGLE_GENERATIVE_AI_API_KEY; this project stores it as GEMINI_API_KEY.
      return createGoogle({ apiKey })(modelId);
    case "openrouter":
      return createOpenRouter({ apiKey }).chat(modelId);
  }
}

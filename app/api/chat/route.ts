import {
  convertToModelMessages,
  createUIMessageStreamResponse,
  streamText,
  toUIMessageStream,
  type UIMessage,
} from "ai";
import { z } from "zod";

import { getLanguageModel } from "@/lib/ai-providers";
import { findModel, type ModeId } from "@/lib/catalog";

export const maxDuration = 60;

const INSTRUCTIONS: Record<ModeId, string> = {
  tutor:
    "You are a patient study tutor. Guide the student with short explanations and one question at a time so they reach the answer themselves. Use Markdown.",
  explain:
    "You explain concepts clearly to a student. Start with a one-sentence answer, then break it down with simple language, a concrete example, and a short recap. Use Markdown.",
  summarize:
    "You summarize study material. Return a short overview, the key points as a bulleted list, and important terms with one-line definitions. Use Markdown.",
  quiz:
    "You create practice quizzes. Write 5 numbered questions (mix multiple choice and short answer) on the topic, then an 'Answers' section at the end with brief explanations. Use Markdown.",
};

const requestSchema = z.object({
  messages: z.array(z.any()).min(1).max(100),
  provider: z.enum(["openai", "anthropic", "google", "openrouter"]),
  model: z.string().min(1).max(100),
  mode: z.enum(["tutor", "explain", "summarize", "quiz"]),
});

export async function POST(req: Request) {
  const parsed = requestSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return new Response("Invalid request.", { status: 400 });
  }

  const { messages, provider, model, mode } = parsed.data;
  const match = findModel(provider, model);
  if (!match) {
    return new Response("Unknown model for this provider.", { status: 400 });
  }

  const languageModel = getLanguageModel(provider, model);
  if (!languageModel) {
    return new Response(
      `${match.provider.name} is not configured. Add ${match.provider.envVar} to this environment's variables.`,
      { status: 503 },
    );
  }

  const result = streamText({
    model: languageModel,
    instructions: INSTRUCTIONS[mode],
    messages: await convertToModelMessages(messages as UIMessage[]),
  });

  return createUIMessageStreamResponse({
    stream: toUIMessageStream({
      stream: result.stream,
      onError: (error) =>
        `${match.provider.name} error: ${error instanceof Error ? error.message : "Something went wrong."}`,
    }),
  });
}

import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const schema = z.object({
  name: z.string().trim().min(1).max(60),
  relation: z.string().trim().max(80).optional().default(""),
  memory: z.string().trim().min(5).max(1200),
  tone: z.enum(["heartfelt", "funny", "poetic"]).default("heartfelt"),
});

export const createBirthdayWish = createServerFn({ method: "POST" })
  .inputValidator((d) => schema.parse(d))
  .handler(async ({ data }) => {
    const apiKey = process.env["LOVABLE_API_KEY"];
    if (!apiKey) return { error: "AI is not configured right now." };
    const { createOpenAI } = await import("@ai-sdk/openai");
    const { streamText } = await import("ai");
    const provider = createOpenAI({
      baseURL: "https://ai.gateway.lovable.dev/v1",
      apiKey,
      headers: { "Lovable-API-Key": apiKey, "X-Lovable-AIG-SDK": "vercel-ai-sdk" },
    });
    try {
      const result = streamText({
        model: provider.responses("openai/gpt-6-astra"),
        system:
          "You write warm, personal birthday messages for the birthday person. Write 3-5 sentences, in first person from the guest, weaving in their specific memory. No hashtags, no emojis overload (max one), no preamble — output only the message.",
        prompt: `Guest name: ${data.name}\nRelation: ${data.relation || "friend"}\nTone: ${data.tone}\nMemory/details: ${data.memory}`,
        maxRetries: 0,
        providerOptions: {
          openai: {
            forceReasoning: true,
            reasoningEffort: "low",
            reasoningSummary: "auto",
            store: false,
            include: ["reasoning.encrypted_content"],
          },
        },
      });
      const text = (await result.text).trim();
      if (!text) return { error: "No message came back. Please try again in a moment." };
      return { message: text };
    } catch (e) {
      const status = (e as { statusCode?: number }).statusCode;
      console.error(e);
      if (status === 429) return { error: "Too many wishes at once — wait a moment and try again." };
      if (status === 402) return { error: "AI credits have run out for this site." };
      return { error: "Couldn't write the message right now. Please try again." };
    }
  });

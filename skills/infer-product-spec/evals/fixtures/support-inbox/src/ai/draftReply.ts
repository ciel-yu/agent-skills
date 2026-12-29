import OpenAI from "openai";
import { FEATURE_FLAGS } from "../flags";

// Not imported by any active route handler yet
export async function draftSupportReply(customerMessage: string): Promise<string | null> {
  if (!FEATURE_FLAGS.ENABLE_AI_DRAFT) return null;
  const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
  const res = await client.responses.create({
    model: "gpt-4.1-mini",
    input: `Draft a concise support reply to: ${customerMessage}`,
  });
  return res.output_text;
}

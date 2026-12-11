import Anthropic from "@anthropic-ai/sdk";

function createAnthropic() {
  const apiKey = process.env.CLAUDE_API_KEY;
  if (!apiKey) {
    throw new Error("Falta CLAUDE_API_KEY: cargá la API key de Claude en Vercel o en .env.local");
  }
  return new Anthropic({ apiKey });
}

let anthropic: Anthropic | undefined;

export function getAnthropic(): Anthropic {
  anthropic ??= createAnthropic();
  return anthropic;
}



import { ChatOpenAI } from "@langchain/openai"


function createOpenRouterClient() {

    return new ChatOpenAI({

    apiKey: process.env.OPENROUTER_API_KEY,
    model: process.env.OPENROUTER_MODEL || "openai/gpt-4o-mini",
    configuration: {
      baseURL: "https://openrouter.ai/api/v1",
    },

    })
}






export async function generateNoteMeta(noteText: string): Promise<string> {
  const llm = createOpenRouterClient();

  const prompt = `
Analyze the following note and return ONLY valid JSON with keys "tags" (array of 2-4 short lowercase tags) and "summary" (one short sentence).

Note:
${noteText}
`.trim();

  const response = await llm.invoke(prompt);
  return String(response.content);
}



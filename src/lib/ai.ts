import Anthropic from "@anthropic-ai/sdk";
import {
  GRC_SYSTEM_PROMPT,
  MARKET_ENTRY_PROMPT,
  CONSOLIDATION_PROMPT,
} from "./grc-knowledge";

function getClient() {
  return new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY! });
}

const MODEL = "claude-sonnet-4-20250514";

export async function streamGrcAnalysis(query: string): Promise<ReadableStream> {
  const client = getClient();

  const stream = await client.messages.stream({
    model: MODEL,
    max_tokens: 4096,
    system: GRC_SYSTEM_PROMPT,
    messages: [
      {
        role: "user",
        content: `Analyze the following iGaming GRC scenario/challenge. Structure your response with these exact sections using markdown headers:

## 1. GRC Impact Assessment
State whether there IS a GRC impact (Yes/No), then provide point-wise explanation.

## 2. Overall Project Impact
Summarize the project-level impact.

## 3. Stakeholder Impact
Analyze impact on: Developers, QA, End-users, Legal, Compliance teams.

## 4. Requirements & Analysis
Numbered list of specific requirements arising from this scenario.

## 5. Recommendations
Step-by-step actionable recommendations.

## 6. Challenges, Dependencies & "What If" Scenarios
List potential challenges, dependencies on external parties, and explore what-if scenarios.

---

SCENARIO/CHALLENGE:
${query}`,
      },
    ],
  });

  const encoder = new TextEncoder();

  return new ReadableStream({
    async start(controller) {
      try {
        for await (const event of stream) {
          if (
            event.type === "content_block_delta" &&
            event.delta.type === "text_delta"
          ) {
            controller.enqueue(
              encoder.encode(`data: ${JSON.stringify({ text: event.delta.text })}\n\n`)
            );
          }
        }
        controller.enqueue(encoder.encode("data: [DONE]\n\n"));
        controller.close();
      } catch (error) {
        controller.error(error);
      }
    },
  });
}

export async function streamMarketAnalysis(
  targetMarket: string,
  productVerticals: string[]
): Promise<ReadableStream> {
  const client = getClient();

  const stream = await client.messages.stream({
    model: MODEL,
    max_tokens: 4096,
    system: `${GRC_SYSTEM_PROMPT}\n\n${MARKET_ENTRY_PROMPT}`,
    messages: [
      {
        role: "user",
        content: `Evaluate market entry feasibility for:
Target Market: ${targetMarket}
Product Verticals: ${productVerticals.join(", ")}

Return ONLY valid JSON matching the specified structure.`,
      },
    ],
  });

  const encoder = new TextEncoder();

  return new ReadableStream({
    async start(controller) {
      try {
        for await (const event of stream) {
          if (
            event.type === "content_block_delta" &&
            event.delta.type === "text_delta"
          ) {
            controller.enqueue(
              encoder.encode(`data: ${JSON.stringify({ text: event.delta.text })}\n\n`)
            );
          }
        }
        controller.enqueue(encoder.encode("data: [DONE]\n\n"));
        controller.close();
      } catch (error) {
        controller.error(error);
      }
    },
  });
}

export async function generateConsolidation(
  updates: {
    userId: string;
    userName: string;
    userRole: string;
    language: string;
    statusUpdate: string | null;
    thingsCompleted: string | null;
    thingsNext: string | null;
    topChallenges: string | null;
    topDependencies: string | null;
  }[]
): Promise<string> {
  const client = getClient();

  const updatesText = updates
    .map(
      (u, i) =>
        `### Update ${i + 1} — ${u.userName} (${u.userRole}) [Language: ${u.language}]
Status: ${u.statusUpdate || "N/A"}
Completed: ${u.thingsCompleted || "N/A"}
Next: ${u.thingsNext || "N/A"}
Challenges: ${u.topChallenges || "N/A"}
Dependencies: ${u.topDependencies || "N/A"}`
    )
    .join("\n\n");

  const message = await client.messages.create({
    model: MODEL,
    max_tokens: 4096,
    system: CONSOLIDATION_PROMPT,
    messages: [
      {
        role: "user",
        content: `Consolidate the following team status updates. Translate any non-English content to English. Return ONLY valid JSON.

${updatesText}`,
      },
    ],
  });

  const textBlock = message.content.find((b) => b.type === "text");
  return textBlock?.text || "{}";
}

export async function translateText(
  text: string,
  fromLang: string,
  toLang: string
): Promise<string> {
  const client = getClient();

  const message = await client.messages.create({
    model: MODEL,
    max_tokens: 2048,
    messages: [
      {
        role: "user",
        content: `Translate the following text from ${fromLang} to ${toLang}. Return ONLY the translated text, no explanation.\n\n${text}`,
      },
    ],
  });

  const textBlock = message.content.find((b) => b.type === "text");
  return textBlock?.text || text;
}

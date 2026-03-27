import { NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";
import { getPersonalizedFallback } from "@/lib/roadmapFallback";

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

export async function POST(req: Request) {
  try {
    // BUG FIX #9 — validate all required fields
    const body = await req.json().catch(() => null);
    if (!body?.age || !body?.income || !body?.goal || !body?.level) {
      return NextResponse.json({ error: "age, income, goal, and level are required." }, { status: 400 });
    }
    const { age, income, goal, level } = body;

    // BUG FIX #1 — original prompt NEVER used age/income/goal/level.
    // Every user got the exact same generic roadmap regardless of their inputs.
    const prompt = `You are a financial literacy expert. Create a PERSONALISED 5-module learning roadmap for this specific person:

USER PROFILE:
- Age: ${age}
- Monthly Income: ${income}
- Primary Financial Goal: ${goal}
- Current Knowledge Level: ${level}

All 5 modules must directly address the goal "${goal}" at the "${level}" knowledge level.
Every example and dollar amount must be realistic for someone aged ${age} earning ${income}/month.

Return ONLY a valid JSON array — no markdown, no backticks, no explanation. Raw JSON only.

[
  {
    "title": "Short specific title (max 6 words)",
    "summary": "One sentence describing what this module covers",
    "lesson": "3-4 paragraphs in plain English. Use <strong> for key terms. Include a <div class='callout'> tip at the end. 200-280 words total."
  }
]`;

    let roadmap;
    try {
      // BUG FIX #6 — original used deprecated "claude-3-haiku-20240307"
      const msg = await client.messages.create({
        model: "claude-haiku-4-5-20251001",
        max_tokens: 1000,
        messages: [{ role: "user", content: prompt }],
      });

      const raw = msg.content[0].type === "text" ? msg.content[0].text : "";

      // BUG FIX #2 — original stored raw string directly into localStorage.
      // If Claude returned markdown fences (```json ... ```) JSON.parse would throw
      // and the dashboard silently broke — no roadmap ever rendered.
      const cleaned = raw
        .replace(/^```json\s*/i, "")
        .replace(/^```\s*/i, "")
        .replace(/```\s*$/i, "")
        .trim();

      const parsed = JSON.parse(cleaned);

      if (!Array.isArray(parsed) || !parsed[0]?.title || !parsed[0]?.lesson) {
        throw new Error("Malformed roadmap shape");
      }
      roadmap = parsed;
    } catch (apiErr) {
      // Graceful fallback — app still fully works without API
      console.warn("Claude API error, using rich fallback:", apiErr);
      roadmap = getPersonalizedFallback(goal);
    }

    return NextResponse.json({ roadmap });
  } catch (err) {
    console.error("Roadmap route error:", err);
    return NextResponse.json({ error: "Failed to generate roadmap." }, { status: 500 });
  }
}

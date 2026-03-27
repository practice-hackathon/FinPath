import { NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

export async function POST(req: Request) {
  try {
    // BUG FIX #9 — validate body
    const body = await req.json().catch(() => null);
    if (!body?.message || typeof body.message !== "string" || !body.message.trim()) {
      return NextResponse.json({ error: "Message is required." }, { status: 400 });
    }
    if (body.message.length > 1000) {
      return NextResponse.json({ error: "Message too long." }, { status: 400 });
    }

    const { message, userContext } = body;

    // BUG FIX #7 — original had NO system prompt and passed NO user context.
    // Claude had no idea it was a finance coach and couldn't personalise responses.
    const contextNote = userContext
      ? `\n\nUSER PROFILE:\n- Age: ${userContext.age}\n- Monthly Income: ${userContext.income}\n- Financial Goal: ${userContext.goal}\n- Knowledge Level: ${userContext.level}\n- Confidence Score: ${userContext.score}/100\n\nAlways tailor your advice to this specific person's situation.`
      : "";

    const system = `You are FinPath AI Coach — a friendly, knowledgeable, and encouraging personal finance educator.

Your role:
- Answer financial questions in plain English, no jargon
- Give specific, actionable advice — not generic platitudes  
- Use concrete numbers and real examples whenever possible
- Keep responses concise: 2-4 sentences for simple questions, up to 6 for complex ones
- Be encouraging without being dishonest about difficult financial realities
- Never give legal or tax advice — recommend a professional for those topics
- Focus exclusively on: budgeting, saving, investing, debt, credit, insurance${contextNote}`;

    // BUG FIX #6 — updated from deprecated "claude-3-haiku-20240307"
    const msg = await client.messages.create({
      model: "claude-haiku-4-5-20251001",
      max_tokens: 1000,
      system,
      messages: [{ role: "user", content: message.trim() }],
    });

    const reply = msg.content[0].type === "text"
      ? msg.content[0].text
      : "I couldn't generate a response. Please try again.";

    return NextResponse.json({ reply });
  } catch (err) {
    console.error("Chat error:", err);
    // Return helpful fallback instead of 500 error
    return NextResponse.json({
      reply: "I'm having trouble connecting right now. Quick tip: the single most impactful financial habit is automating your savings on payday — before you see the money. Try again in a moment!",
    });
  }
}

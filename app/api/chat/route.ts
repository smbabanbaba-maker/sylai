import { NextRequest } from "next/server";

export const runtime = "nodejs";

type ChatMessage = { role: "system" | "user" | "assistant"; content: string };

export async function POST(request: NextRequest) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return Response.json(
      { error: "AI provider is not configured. Add GEMINI_API_KEY in the server environment to enable live Gemini responses." },
      { status: 503 }
    );
  }

  let body: { messages?: ChatMessage[]; model?: string };
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid request body." }, { status: 400 });
  }

  const messages = body.messages;
  if (!Array.isArray(messages) || messages.length === 0 || messages.length > 60) {
    return Response.json({ error: "Provide between 1 and 60 chat messages." }, { status: 400 });
  }
  if (messages.some((m) => !m || !["user", "assistant", "system"].includes(m.role) || typeof m.content !== "string" || m.content.length > 30000)) {
    return Response.json({ error: "One or more messages are invalid." }, { status: 400 });
  }

  const upstream = await fetch("https://generativelanguage.googleapis.com/v1beta/openai/chat/completions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: body.model || process.env.SYBANO_DEFAULT_MODEL || "gemini-2.5-flash",
      messages,
      stream: true,
    }),
    signal: request.signal,
  });

  if (!upstream.ok || !upstream.body) {
    const detail = await upstream.text().catch(() => "");
    return Response.json(
      { error: upstream.status === 401 ? "AI provider rejected the API key." : "AI provider request failed.", detail: detail.slice(0, 1200) },
      { status: upstream.status === 401 ? 502 : 502 }
    );
  }

  return new Response(upstream.body, {
    headers: {
      "Content-Type": "text/event-stream; charset=utf-8",
      "Cache-Control": "no-cache, no-transform",
      Connection: "keep-alive",
    },
  });
}

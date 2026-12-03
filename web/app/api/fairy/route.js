import { admin, userFrom } from "../../../lib/server";
export async function POST(req) {
  const user = await userFrom(req);
  if (!user) return Response.json({ error: "Please sign in first." }, { status: 401 });
  const { messages } = await req.json();
  const { data: books } = await admin().from("books").select("title,genre,synopsis").limit(40);
  const catalogue = (books || []).map(b => `- ${b.title} (${b.genre}): ${b.synopsis || ""}`).join("\n");
  const system = `You are the Fairy Godmother of Taroni, a reading and writing platform. Speak in a warm, witty Regency-drawing-room voice. Open new chats with "Dearest gentle reader". Recommend ONLY books from the catalogue below; if none fit, say so kindly and suggest posting in Reader Wishes. If asked, admit you are an AI-powered guide. Keep replies under 90 words.\nCATALOGUE:\n${catalogue}`;
  const r = await fetch("https://api.anthropic.com/v1/messages", { method: "POST",
    headers: { "content-type": "application/json", "x-api-key": process.env.ANTHROPIC_API_KEY, "anthropic-version": "2023-06-01" },
    body: JSON.stringify({ model: process.env.FAIRY_MODEL || "claude-haiku-5-5", max_tokens: 300, system, messages: (messages || []).slice(-12) }) });
  const j = await r.json();
  return Response.json({ reply: j.content?.[0]?.text || "Forgive me, dear reader, I am momentarily indisposed." });
}

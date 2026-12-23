const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
  "Content-Type": "application/json; charset=utf-8"
};
export default {
  async fetch(request, env) {
    if (request.method === "OPTIONS") return new Response(null, { headers: corsHeaders });
    if (request.method !== "POST") return new Response(JSON.stringify({ error: "Use POST." }), { status: 405, headers: corsHeaders });
    if (!env.GEMINI_API_KEY) return new Response(JSON.stringify({ error: "Missing GEMINI_API_KEY secret." }), { status: 500, headers: corsHeaders });
    try {
      const body = await request.json();
      const message = typeof body.message === "string" ? body.message.trim() : "";
      if (!message || message.length > 8000) return new Response(JSON.stringify({ error: "Message must contain 1–8000 characters." }), { status: 400, headers: corsHeaders });
      const upstream = await fetch("https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent", {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-goog-api-key": env.GEMINI_API_KEY },
        body: JSON.stringify({
          system_instruction: { parts: [{ text: "You are L.I.V.I.O.S., a friendly, intelligent personal AI assistant created by ANI STUDIO. Be helpful, clear, honest, and concise. You are running inside a web app. Never claim to control the user's computer or browse the live web unless a tool actually provides that ability." }] },
          contents: [{ role: "user", parts: [{ text: message }] }],
          generationConfig: { temperature: 0.7, maxOutputTokens: 1200 }
        })
      });
      const result = await upstream.json();
      if (!upstream.ok) return new Response(JSON.stringify({ error: result.error?.message || "AI provider error." }), { status: 502, headers: corsHeaders });
      const reply = result.candidates?.[0]?.content?.parts?.map(p => p.text || "").join("").trim();
      return new Response(JSON.stringify({ reply: reply || "I couldn't generate a response. Please try again." }), { headers: corsHeaders });
    } catch (error) {
      return new Response(JSON.stringify({ error: "Invalid request or upstream failure." }), { status: 500, headers: corsHeaders });
    }
  }
};
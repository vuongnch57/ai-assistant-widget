import type { VercelRequest, VercelResponse } from "@vercel/node";
import OpenAI from "openai";

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY!,
});

export default async function handler(req: VercelRequest, res: VercelResponse) {
  try {
    if (req.method !== "POST") {
      return res.status(405).json({ error: "Method not allowed" });
    }

    const { message, pageSummary } = req.body;

    if (!message) {
      return res.status(400).json({ error: "Missing message" });
    }

    const completion = await client.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: `You are a helpful AI assistant that summarizes or answers questions about the page context.`,
        },
        { role: "user", content: `Page summary: ${pageSummary || "None"}` },
        { role: "user", content: message },
      ],
    });

    const reply = completion.choices[0].message?.content || "No response";

    res.status(200).json({ reply });
  } catch (error: any) {
    console.error("Chat API Error:", error);
    res.status(500).json({ error: "Something went wrong" });
  }
}

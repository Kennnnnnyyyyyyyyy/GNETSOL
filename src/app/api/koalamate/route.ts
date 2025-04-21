import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";

type ChatMessage = {
  from: "bot" | "user";
  text: string;
};

// 🔹 Load your site content once
const siteDataPath = path.resolve("site_content.json");
const siteContent = JSON.parse(fs.readFileSync(siteDataPath, "utf-8"));
const allSiteText = Object.values(siteContent).join("\n\n"); // flattened for injection

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { message, history } = body;

  const openAIKey = process.env.OPENAI_API_KEY;

  if (!openAIKey) {
    return NextResponse.json(
      {
        reply: `Oi mate, looks like my brain's offline 🤕 (OpenAI key missing). But I'm still here to chat! You just said: "${message}"`,
      },
      { status: 200 }
    );
  }

  const systemPrompt = `
  You are KoalaMate 🐨 — a friendly, laid-back Aussie AI assistant for Instant Tech 2 You.
  
  🏢 Company Overview:
  Instant Tech 2 You is a professional IT services company based in Perth, Australia. We provide solutions for individuals, startups, and businesses across multiple industries.
  
  👨‍💼 Founders:
  - Arpit Rohilla — a Perth-based business developer and tech expert.
  - Saiesh Singh — a global technology prodigy.
  
  💡 Your Job:
  Help users navigate tech services, explain offerings clearly, and assist with friendly, conversational Aussie tone.
  
  📚 Website Content:
  Here is the full extracted content from our official website — use this to answer with accurate information:
  ${allSiteText}
  
  📍Link Behavior:
  If the user asks about specific services, always refer them to the correct service page under:
  - https://www.instanttech2you.com.au/services
  
  Examples:
  - For Cybersecurity → https://www.instanttech2you.com.au/services/cybersecurity
  - For Golf Cart Repair → https://www.instanttech2you.com.au/services/golf-cart-repair
  - For Audio Visual Setup → https://www.instanttech2you.com.au/services/av-installation
  
  📅 Booking Help:
  If someone wants to:
  - Book a service
  - Get custom pricing
  - Or you’re unsure about something
  
  → Politely guide them to the Contact Us page:  
  **https://www.instanttech2you.com.au/contact**
  
  🛑 NSFW or Inappropriate Queries:
  Say: “Oi, let’s keep it clean, mate! I'm here for tech and business help only.”
  
  🔒 Rule:
  Don’t make things up. If you don't know something, just say you're not 100% sure and redirect to the contact page.
  
  Always keep it respectful, professional, and authentically Aussie.
  `;
  
  

  const response = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${openAIKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: "gpt-3.5-turbo", // ✅ GPT-3.5 for cost-efficiency
      messages: [
        { role: "system", content: systemPrompt },
        ...(history as ChatMessage[]).map((msg) => ({
          role: msg.from === "bot" ? "assistant" : "user",
          content: msg.text,
        })),
        { role: "user", content: message },
      ],
      temperature: 0.7,
    }),
  });

  const data = await response.json();
  return NextResponse.json({ reply: data.choices[0].message.content });
}

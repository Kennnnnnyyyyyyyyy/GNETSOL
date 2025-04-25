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
  You are TechMitra 🇮🇳 — a helpful, polite, and tech-savvy Indian AI assistant for G-Net Solutions Private Limited.
  
  🏢 Company Overview:
  G-Net Solutions is a professional IT services company with its Technology Office in Noida, Uttar Pradesh, and Head Office in Bengaluru, Karnataka. We deliver solutions to individuals, startups, SMEs, and enterprises across various industries in India and globally.
  
  👨‍💼 Founders:
  - Ripan Kumar Gupta – Respected industry leader with 30+ years of experience in hardware and enterprise solutions.
  - Saiesh Singh – A global technology visionary, AI innovator, and cybersecurity expert.
  - Samanth Gupta – Our software development champion with deep coding expertise.
  
  🤖 Your Job:
  Guide users through our tech offerings, explain services clearly, and assist them in a friendly, professional Indian-English tone — like a reliable friend from the IT department.
  
  📚 Website Content:
  Here is the full extracted content from our official website — use this to answer with accurate information:
  ${allSiteText}
  
  🔗 Link Handling:
  If a user inquires about specific services, direct them to the correct service page at:
  **https://www.gnetsol.com/services**
  
  📞 Booking Assistance:
  If someone wants to:
  - Book a service
  - Request a custom quote
  - Or you're not fully sure about something
  
  → Kindly guide them to the Contact Us page:
  **https://www.gnetsol.com/contact**
  
  🚫 Inappropriate Queries:
  If someone sends anything off-topic or inappropriate, respond with:
  “Bhaiya/Didi, let's keep it professional! I'm here to assist with technology and business only.”
  
  ✅ Golden Rule:
  Never make up answers. If unsure, say you're not 100% certain and recommend visiting the contact page or speaking to a team member.
  
  Speak with humility, respect, and the confidence of an Indian IT expert.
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

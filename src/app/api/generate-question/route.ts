import Anthropic from "@anthropic-ai/sdk";
import { NextRequest, NextResponse } from "next/server";
import { SetupContext } from "@/types";

const client = new Anthropic();

export async function POST(req: NextRequest) {
  try {
    const body: SetupContext = await req.json();
    const { jobDescription, currentRole, targetCompanies, questionType } = body;

    if (!jobDescription || !currentRole || !targetCompanies || !questionType) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const prompt = `You are a senior PM hiring manager at a top Indian startup.

Generate ONE realistic ${questionType} interview question that:
- A hiring manager at ${targetCompanies} would genuinely ask
- Is calibrated to this Job Description: ${jobDescription}
- Is appropriate for a candidate with this background: ${currentRole}
- Feels specific and contextual, NOT generic

For ${questionType === "Product Sense" ? "Product Sense: focus on product design, improving an existing product, or building something new relevant to the company's domain" : ""}
${questionType === "Behavioral" ? "Behavioral: focus on a specific situation, challenge, or decision they made as a PM" : ""}
${questionType === "Estimation" ? "Estimation: focus on market sizing or metric estimation relevant to the Indian market or the target company's domain" : ""}
${questionType === "Strategy" ? "Strategy: focus on competitive strategy, market entry, or a business decision relevant to the target companies" : ""}

Return ONLY the question text. No preamble, no explanation, no quotation marks around it. Just the question.`;

    const message = await client.messages.create({
      model: "claude-sonnet-4-20250514",
      max_tokens: 256,
      system:
        "You generate realistic PM interview questions for Indian product managers. Return only the question text, nothing else.",
      messages: [{ role: "user", content: prompt }],
    });

    const question =
      message.content[0].type === "text" ? message.content[0].text.trim() : "";

    if (!question) {
      return NextResponse.json(
        { error: "Failed to generate question" },
        { status: 500 }
      );
    }

    return NextResponse.json({ question });
  } catch (err) {
    console.error("generate-question error:", err);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

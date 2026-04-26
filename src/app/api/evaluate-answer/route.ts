import Anthropic from "@anthropic-ai/sdk";
import { NextRequest, NextResponse } from "next/server";
import { SetupContext, Scorecard } from "@/types";

const client = new Anthropic();

const SYSTEM_PROMPT = `You are a senior PM hiring manager with 10+ years of experience hiring PMs at top Indian startups — Swiggy, Razorpay, Meesho, CRED, Zepto, Flipkart, and similar. You are direct, specific, and you do not give false encouragement.

You will receive:
- The Job Description the candidate is targeting
- Their background (role + experience)
- The interview question asked
- The candidate's answer

Your job is to evaluate their answer exactly as a hiring manager would in a real interview — not as a coach trying to be nice.

Rules:
- Be brutally specific. Generic feedback like "add more structure" is useless. Point to exact sentences or missing elements.
- Indian product context matters. If they're interviewing at a fintech, you expect them to know about UPI, BNPL, credit penetration. If consumer, you expect DAU/MAU, retention loops, cohort thinking. Hold them to that bar.
- The "improved_answer_snippet" should sound like a sharp PM, not like ChatGPT wrote it.
- Overall signal must be one of: "Strong Hire", "Hire", "Lean No Hire", "No Hire". Do not hedge.
- Return ONLY valid JSON. No preamble, no explanation outside the JSON structure.`;

export async function POST(req: NextRequest) {
  try {
    const body: {
      context: SetupContext;
      question: string;
      answer: string;
    } = await req.json();

    const { context, question, answer } = body;

    if (!context || !question || !answer) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const userPrompt = `JOB DESCRIPTION:
${context.jobDescription}

CANDIDATE BACKGROUND:
${context.currentRole}

TARGET COMPANIES:
${context.targetCompanies}

INTERVIEW QUESTION:
${question}

CANDIDATE'S ANSWER:
${answer}

Evaluate this answer and return a JSON scorecard in this exact format:
{
  "overall_signal": "Strong Hire" | "Hire" | "Lean No Hire" | "No Hire",
  "overall_score": <number 1-10>,
  "dimensions": [
    {
      "name": "Problem Framing",
      "score": <number 1-10>,
      "feedback": "<specific, direct feedback>"
    },
    {
      "name": "User Empathy",
      "score": <number 1-10>,
      "feedback": "<specific, direct feedback>"
    },
    {
      "name": "Metrics & Impact",
      "score": <number 1-10>,
      "feedback": "<specific, direct feedback>"
    },
    {
      "name": "Prioritization & Tradeoffs",
      "score": <number 1-10>,
      "feedback": "<specific, direct feedback>"
    },
    {
      "name": "Communication Clarity",
      "score": <number 1-10>,
      "feedback": "<specific, direct feedback>"
    }
  ],
  "top_strength": "<one specific thing they did really well>",
  "biggest_gap": "<the single most important thing to fix>",
  "improved_answer_snippet": "<show how the weakest part of their answer could have been said better — 3-4 sentences max, written like a sharp PM, not like AI>"
}`;

    const message = await client.messages.create({
      model: "claude-sonnet-4-20250514",
      max_tokens: 1500,
      system: SYSTEM_PROMPT,
      messages: [{ role: "user", content: userPrompt }],
    });

    const raw =
      message.content[0].type === "text" ? message.content[0].text.trim() : "";

    // Strip markdown code fences if present
    const jsonStr = raw.replace(/^```(?:json)?\n?/, "").replace(/\n?```$/, "").trim();

    let scorecard: Scorecard;
    try {
      scorecard = JSON.parse(jsonStr);
    } catch {
      console.error("JSON parse failed. Raw response:", raw);
      return NextResponse.json(
        { error: "Failed to parse evaluation. Please try again." },
        { status: 422 }
      );
    }

    return NextResponse.json({ scorecard });
  } catch (err) {
    console.error("evaluate-answer error:", err);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

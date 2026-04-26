"use client";

import { useState } from "react";
import { SetupContext, Scorecard } from "@/types";

interface Props {
  context: SetupContext;
  question: string;
  onFeedback: (scorecard: Scorecard) => void;
  onReset: () => void;
}

function wordCount(text: string) {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

export default function QuestionScreen({
  context,
  question,
  onFeedback,
  onReset,
}: Props) {
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const wc = wordCount(answer);
  const canSubmit = wc >= 50 && !loading;

  const wordCountColor =
    wc === 0
      ? "text-gray-500"
      : wc < 50
      ? "text-amber-400"
      : wc <= 300
      ? "text-emerald-400"
      : "text-amber-400";

  async function handleSubmit() {
    if (!canSubmit) return;
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/evaluate-answer", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ context, question, answer }),
      });

      const data = await res.json();

      if (!res.ok || !data.scorecard) {
        setError(data.error || "Failed to evaluate answer. Please try again.");
        return;
      }

      onFeedback(data.scorecard);
    } catch {
      setError("Network error. Please check your connection and try again.");
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0c0c0f] flex flex-col">
        <nav className="border-b border-[#1e1e2a] px-6 py-4">
          <div className="max-w-2xl mx-auto">
            <span className="text-lg font-bold gradient-text">PMReady</span>
          </div>
        </nav>
        <div className="flex-1 flex items-center justify-center px-6">
          <div className="w-full max-w-2xl">
            <div className="card-base p-8 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 border-2 border-violet-500/30 border-t-violet-500 rounded-full animate-spin shrink-0"></div>
                <p className="text-gray-300 font-medium">
                  Evaluating your answer...
                </p>
              </div>
              <div className="space-y-3 pt-2">
                {[80, 65, 90, 55, 75].map((w, i) => (
                  <div
                    key={i}
                    className="h-3 bg-[#1e1e2a] rounded-full overflow-hidden"
                  >
                    <div
                      className="h-full bg-violet-800/50 rounded-full pulse-glow"
                      style={{ width: `${w}%`, animationDelay: `${i * 0.2}s` }}
                    ></div>
                  </div>
                ))}
              </div>
              <p className="text-sm text-gray-500 pt-1">
                Calibrating against {context.targetCompanies} hiring bar...
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0c0c0f] flex flex-col">
      {/* Nav */}
      <nav className="border-b border-[#1e1e2a] px-6 py-4">
        <div className="max-w-2xl mx-auto flex items-center justify-between">
          <span className="text-lg font-bold gradient-text">PMReady</span>
          <button
            onClick={onReset}
            className="text-sm text-gray-400 hover:text-gray-200 transition-colors"
          >
            ← Start over
          </button>
        </div>
      </nav>

      <div className="flex-1 px-6 py-10">
        <div className="max-w-2xl mx-auto space-y-6">
          {/* Step indicator */}
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-full bg-violet-600 flex items-center justify-center text-xs font-bold">
              2
            </div>
            <span className="text-sm text-gray-400 font-medium">
              Step 2 of 3 — Answer the question
            </span>
          </div>

          {/* Context pill */}
          <div className="flex flex-wrap gap-2">
            <span className="bg-[#1e1e2a] border border-[#2a2a35] text-xs text-gray-400 px-3 py-1 rounded-full">
              {context.questionType}
            </span>
            <span className="bg-[#1e1e2a] border border-[#2a2a35] text-xs text-gray-400 px-3 py-1 rounded-full">
              {context.targetCompanies}
            </span>
          </div>

          {/* Question card */}
          <div className="bg-gradient-to-br from-violet-900/20 to-indigo-900/10 border border-violet-700/30 rounded-2xl p-6">
            <div className="text-xs font-bold text-violet-400 tracking-widest mb-3 uppercase">
              Your Question
            </div>
            <p className="text-gray-100 text-lg leading-relaxed font-medium">
              {question}
            </p>
          </div>

          {/* Answer textarea */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm font-medium text-gray-300">
                Your Answer
              </label>
              <span className={`text-xs font-medium ${wordCountColor}`}>
                {wc} words
                {wc < 50 && wc > 0 && (
                  <span className="text-gray-500 font-normal">
                    {" "}
                    — need {50 - wc} more to submit
                  </span>
                )}
                {wc >= 50 && wc <= 300 && (
                  <span className="text-gray-500 font-normal"> — good length</span>
                )}
                {wc > 300 && (
                  <span className="text-gray-500 font-normal">
                    {" "}
                    — aim for under 300
                  </span>
                )}
              </span>
            </div>
            <textarea
              className="input-base min-h-[280px] resize-y text-sm leading-relaxed"
              placeholder="Write your answer as you would speak it in an interview..."
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
            />
          </div>

          {error && (
            <div className="bg-red-900/20 border border-red-700/40 text-red-400 text-sm px-4 py-3 rounded-xl">
              {error}
            </div>
          )}

          <button
            onClick={handleSubmit}
            disabled={!canSubmit}
            className="btn-primary w-full py-3.5 flex items-center justify-center gap-2"
          >
            Get Feedback →
          </button>

          {wc < 50 && wc > 0 && (
            <p className="text-xs text-center text-gray-500">
              Write at least 50 words to unlock feedback
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

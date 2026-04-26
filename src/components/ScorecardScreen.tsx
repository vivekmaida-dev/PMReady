"use client";

import { Scorecard } from "@/types";

interface Props {
  scorecard: Scorecard;
  question: string;
  onTryAgain: () => void;
  onNewQuestion: () => void;
}

const SIGNAL_CONFIG = {
  "Strong Hire": {
    bg: "bg-emerald-900/30",
    border: "border-emerald-600/40",
    text: "text-emerald-400",
    dot: "bg-emerald-400",
  },
  Hire: {
    bg: "bg-teal-900/30",
    border: "border-teal-600/40",
    text: "text-teal-400",
    dot: "bg-teal-400",
  },
  "Lean No Hire": {
    bg: "bg-amber-900/20",
    border: "border-amber-600/40",
    text: "text-amber-400",
    dot: "bg-amber-400",
  },
  "No Hire": {
    bg: "bg-red-900/20",
    border: "border-red-700/40",
    text: "text-red-400",
    dot: "bg-red-400",
  },
};

function ScoreBar({ score }: { score: number }) {
  const pct = Math.min(Math.max((score / 10) * 100, 0), 100);
  const color =
    score >= 8
      ? "bg-emerald-500"
      : score >= 6
      ? "bg-teal-500"
      : score >= 4
      ? "bg-amber-500"
      : "bg-red-500";

  return (
    <div className="flex items-center gap-3">
      <div className="flex-1 h-1.5 bg-[#1e1e2a] rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all ${color}`}
          style={{ width: `${pct}%` }}
        ></div>
      </div>
      <span className="text-sm font-bold text-gray-300 w-6 text-right">
        {score}
      </span>
    </div>
  );
}

export default function ScorecardScreen({
  scorecard,
  question,
  onTryAgain,
  onNewQuestion,
}: Props) {
  const sig = SIGNAL_CONFIG[scorecard.overall_signal] ?? SIGNAL_CONFIG["Hire"];

  return (
    <div className="min-h-screen bg-[#0c0c0f] flex flex-col">
      {/* Nav */}
      <nav className="border-b border-[#1e1e2a] px-6 py-4">
        <div className="max-w-3xl mx-auto flex items-center justify-between">
          <span className="text-lg font-bold gradient-text">PMReady</span>
          <button
            onClick={onNewQuestion}
            className="text-sm text-gray-400 hover:text-gray-200 transition-colors"
          >
            ← New context
          </button>
        </div>
      </nav>

      <div className="flex-1 px-6 py-10">
        <div className="max-w-3xl mx-auto space-y-8">
          {/* Step indicator */}
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-full bg-violet-600 flex items-center justify-center text-xs font-bold">
              3
            </div>
            <span className="text-sm text-gray-400 font-medium">
              Step 3 of 3 — Your scorecard
            </span>
          </div>

          {/* Overall signal */}
          <div className={`${sig.bg} border ${sig.border} rounded-2xl p-6`}>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-xs text-gray-400 mb-1.5 uppercase tracking-widest font-medium">
                  Hiring Signal
                </p>
                <div className="flex items-center gap-2.5">
                  <div className={`w-2.5 h-2.5 rounded-full ${sig.dot}`}></div>
                  <span className={`text-2xl font-bold ${sig.text}`}>
                    {scorecard.overall_signal}
                  </span>
                </div>
              </div>
              <div className="text-right">
                <p className="text-xs text-gray-400 mb-1 uppercase tracking-widest font-medium">
                  Overall Score
                </p>
                <div className="flex items-baseline gap-1 justify-end">
                  <span className={`text-4xl font-bold ${sig.text}`}>
                    {scorecard.overall_score}
                  </span>
                  <span className="text-gray-500 text-lg">/10</span>
                </div>
              </div>
            </div>
          </div>

          {/* Question reminder */}
          <div className="bg-[#13131a] border border-[#2a2a35] rounded-xl px-5 py-4">
            <p className="text-xs text-gray-500 mb-1.5 uppercase tracking-widest">
              Question
            </p>
            <p className="text-sm text-gray-300 leading-relaxed">{question}</p>
          </div>

          {/* 5 Dimension cards */}
          <div>
            <h2 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-4">
              Dimension Scores
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {scorecard.dimensions.map((dim) => (
                <div key={dim.name} className="card-base p-5 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-gray-200">
                      {dim.name}
                    </span>
                  </div>
                  <ScoreBar score={dim.score} />
                  <p className="text-xs text-gray-400 leading-relaxed">
                    {dim.feedback}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Top strength & biggest gap */}
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="bg-emerald-900/15 border border-emerald-700/30 rounded-2xl p-5">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-2 h-2 rounded-full bg-emerald-400"></div>
                <span className="text-xs font-bold text-emerald-400 uppercase tracking-widest">
                  Top Strength
                </span>
              </div>
              <p className="text-sm text-gray-200 leading-relaxed">
                {scorecard.top_strength}
              </p>
            </div>

            <div className="bg-red-900/15 border border-red-700/30 rounded-2xl p-5">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-2 h-2 rounded-full bg-red-400"></div>
                <span className="text-xs font-bold text-red-400 uppercase tracking-widest">
                  Biggest Gap
                </span>
              </div>
              <p className="text-sm text-gray-200 leading-relaxed">
                {scorecard.biggest_gap}
              </p>
            </div>
          </div>

          {/* Improved answer snippet */}
          <div className="card-base p-6">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-2 h-2 rounded-full bg-violet-400"></div>
              <span className="text-xs font-bold text-violet-400 uppercase tracking-widest">
                How to Say It Better
              </span>
            </div>
            <blockquote className="border-l-2 border-violet-500/50 pl-4">
              <p className="text-sm text-gray-300 leading-relaxed italic">
                &ldquo;{scorecard.improved_answer_snippet}&rdquo;
              </p>
            </blockquote>
          </div>

          {/* Actions */}
          <div className="grid sm:grid-cols-2 gap-3 pt-2 pb-10">
            <button onClick={onTryAgain} className="btn-secondary py-3.5">
              Try Again with Same Question
            </button>
            <button onClick={onNewQuestion} className="btn-primary py-3.5">
              Get New Question →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

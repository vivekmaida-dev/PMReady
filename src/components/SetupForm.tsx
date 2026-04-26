"use client";

import { useState } from "react";
import { SetupContext, QuestionType } from "@/types";

interface Props {
  onSubmit: (ctx: SetupContext, question: string) => void;
}

const QUESTION_TYPES: QuestionType[] = [
  "Product Sense",
  "Behavioral",
  "Estimation",
  "Strategy",
];

export default function SetupForm({ onSubmit }: Props) {
  const [form, setForm] = useState<SetupContext>({
    jobDescription: "",
    currentRole: "",
    targetCompanies: "",
    questionType: "Product Sense",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const isValid =
    form.jobDescription.trim().length > 50 &&
    form.currentRole.trim().length > 3 &&
    form.targetCompanies.trim().length > 2;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!isValid) return;

    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/generate-question", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok || !data.question) {
        setError(data.error || "Failed to generate question. Please try again.");
        return;
      }

      onSubmit(form, data.question);
    } catch {
      setError("Network error. Please check your connection and try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#0c0c0f] flex flex-col">
      {/* Nav */}
      <nav className="border-b border-[#1e1e2a] px-6 py-4">
        <div className="max-w-2xl mx-auto">
          <span className="text-lg font-bold gradient-text">PMReady</span>
        </div>
      </nav>

      <div className="flex-1 flex items-start justify-center px-6 py-12">
        <div className="w-full max-w-2xl">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-6 h-6 rounded-full bg-violet-600 flex items-center justify-center text-xs font-bold">
                1
              </div>
              <span className="text-sm text-gray-400 font-medium">
                Step 1 of 3 — Set your context
              </span>
            </div>
            <h1 className="text-2xl font-bold text-gray-100">
              Tell us what you&apos;re preparing for
            </h1>
            <p className="text-gray-400 mt-1.5 text-sm">
              Takes 60 seconds. This context makes your question and feedback
              10x more relevant.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* JD */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Job Description{" "}
                <span className="text-gray-500 font-normal">
                  — paste the full JD or key requirements
                </span>
              </label>
              <textarea
                className="input-base min-h-[140px] resize-y text-sm"
                placeholder="Paste the job description here... (e.g. 'We are looking for a PM to own our payments product. You will work with engineering, design, and data teams to...')"
                value={form.jobDescription}
                onChange={(e) =>
                  setForm({ ...form, jobDescription: e.target.value })
                }
                required
              />
              {form.jobDescription.length > 0 &&
                form.jobDescription.trim().length < 50 && (
                  <p className="text-xs text-amber-400 mt-1">
                    Add a bit more context for better calibration.
                  </p>
                )}
            </div>

            {/* Role */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Your current role & experience
              </label>
              <input
                type="text"
                className="input-base"
                placeholder="e.g. PM at a B2B SaaS startup, 3 years experience"
                value={form.currentRole}
                onChange={(e) =>
                  setForm({ ...form, currentRole: e.target.value })
                }
                required
              />
            </div>

            {/* Companies */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Companies you&apos;re targeting
              </label>
              <input
                type="text"
                className="input-base"
                placeholder="e.g. Razorpay, CRED, Zepto"
                value={form.targetCompanies}
                onChange={(e) =>
                  setForm({ ...form, targetCompanies: e.target.value })
                }
                required
              />
            </div>

            {/* Question Type */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Question type
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {QUESTION_TYPES.map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setForm({ ...form, questionType: type })}
                    className={`py-2.5 px-3 rounded-xl border text-sm font-medium transition-all ${
                      form.questionType === type
                        ? "bg-violet-600/20 border-violet-500 text-violet-300"
                        : "bg-[#1a1a24] border-[#2a2a35] text-gray-400 hover:border-gray-500"
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            {error && (
              <div className="bg-red-900/20 border border-red-700/40 text-red-400 text-sm px-4 py-3 rounded-xl">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={!isValid || loading}
              className="btn-primary w-full py-3.5 flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                  Generating your question...
                </>
              ) : (
                "Generate My Question →"
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

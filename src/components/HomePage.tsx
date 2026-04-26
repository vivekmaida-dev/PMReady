"use client";

import Link from "next/link";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#0c0c0f] text-gray-100">
      {/* Nav */}
      <nav className="border-b border-[#1e1e2a] px-6 py-4">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <span className="text-lg font-bold gradient-text">PMReady</span>
          <Link href="/practice" className="btn-primary text-sm py-2 px-5">
            Start Practicing →
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="max-w-4xl mx-auto px-6 pt-24 pb-20 text-center">
        <div className="inline-flex items-center gap-2 bg-violet-900/30 border border-violet-700/40 text-violet-300 text-xs font-medium px-3 py-1.5 rounded-full mb-8">
          <span className="w-1.5 h-1.5 rounded-full bg-violet-400"></span>
          Built for Indian PMs · Powered by Claude
        </div>

        <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6">
          Stop practicing{" "}
          <span className="gradient-text">blind.</span>
        </h1>

        <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed">
          Get hiring-manager-level feedback on your PM answers.
          <br className="hidden md:block" />
          Built for Indian PMs targeting Swiggy, Razorpay, CRED, Zepto, and
          more.
        </p>

        <Link
          href="/practice"
          className="inline-flex items-center gap-2 btn-primary text-base px-8 py-4"
        >
          Start Practicing →
        </Link>

        <p className="mt-5 text-sm text-gray-500">
          No login · No signup · Free to try
        </p>
      </section>

      {/* How it works */}
      <section className="max-w-4xl mx-auto px-6 pb-24">
        <div className="text-center mb-12">
          <h2 className="text-2xl font-bold text-gray-100 mb-2">
            How it works
          </h2>
          <p className="text-gray-500">Three steps. Honest feedback. Real improvement.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              step: "01",
              title: "Set Context",
              desc: "Paste the JD, share your background, and pick your target companies. 60 seconds.",
              icon: "📋",
            },
            {
              step: "02",
              title: "Practice",
              desc: "Get a realistic question calibrated to your actual JD and target companies. Answer it as you would in the real interview.",
              icon: "🎯",
            },
            {
              step: "03",
              title: "Get Feedback",
              desc: "Receive a structured scorecard — scored across 5 PM dimensions, with specific gaps and a better answer snippet.",
              icon: "📊",
            },
          ].map((item) => (
            <div key={item.step} className="card-base p-6">
              <div className="text-3xl mb-4">{item.icon}</div>
              <div className="text-xs font-bold text-violet-400 mb-2 tracking-widest">
                STEP {item.step}
              </div>
              <h3 className="text-lg font-semibold text-gray-100 mb-2">
                {item.title}
              </h3>
              <p className="text-sm text-gray-400 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Social proof strip */}
      <section className="border-t border-[#1e1e2a] py-12">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <p className="text-sm text-gray-500 mb-6 uppercase tracking-widest font-medium">
            Calibrated for interviews at
          </p>
          <div className="flex flex-wrap justify-center gap-4 text-sm font-semibold text-gray-400">
            {["Swiggy", "Razorpay", "CRED", "Zepto", "Meesho", "Flipkart", "PhonePe", "Groww"].map(
              (co) => (
                <span
                  key={co}
                  className="bg-[#16161e] border border-[#2a2a35] px-4 py-2 rounded-lg"
                >
                  {co}
                </span>
              )
            )}
          </div>
        </div>
      </section>

      {/* What you get */}
      <section className="max-w-4xl mx-auto px-6 py-20">
        <div className="text-center mb-12">
          <h2 className="text-2xl font-bold text-gray-100 mb-2">
            Not generic feedback. Brutally specific.
          </h2>
          <p className="text-gray-500">
            Every scorecard is calibrated to your JD and target company.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          {[
            {
              title: "5-Dimension Scorecard",
              desc: "Scored on Problem Framing, User Empathy, Metrics & Impact, Prioritization, and Communication.",
            },
            {
              title: "Hire / No Hire Signal",
              desc: "Get the exact verdict a hiring manager would give — Strong Hire, Hire, Lean No Hire, or No Hire.",
            },
            {
              title: "Your Biggest Gap",
              desc: "One specific, actionable thing to fix — not a laundry list of vague suggestions.",
            },
            {
              title: "A Better Answer",
              desc: "See exactly how the weakest part of your answer should have been phrased by a sharp PM.",
            },
          ].map((item) => (
            <div key={item.title} className="card-base p-5 flex gap-4">
              <div className="w-2 h-2 rounded-full bg-violet-500 mt-1.5 shrink-0"></div>
              <div>
                <h3 className="font-semibold text-gray-100 mb-1">{item.title}</h3>
                <p className="text-sm text-gray-400 leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-[#1e1e2a] py-20">
        <div className="max-w-xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-gray-100 mb-4">
            Ready to get real feedback?
          </h2>
          <p className="text-gray-400 mb-8">
            Takes 5 minutes. No signup. Just honest feedback.
          </p>
          <Link
            href="/practice"
            className="inline-flex items-center gap-2 btn-primary text-base px-8 py-4"
          >
            Start Practicing →
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#1e1e2a] px-6 py-6">
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-between gap-2 text-sm text-gray-500">
          <span>
            Built by{" "}
            <span className="text-gray-400 font-medium">Vivek Maida</span>
          </span>
          <span>Powered by Claude</span>
        </div>
      </footer>
    </div>
  );
}

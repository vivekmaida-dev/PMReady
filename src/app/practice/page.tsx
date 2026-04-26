"use client";

import { useState } from "react";
import SetupForm from "@/components/SetupForm";
import QuestionScreen from "@/components/QuestionScreen";
import ScorecardScreen from "@/components/ScorecardScreen";
import { SetupContext, Scorecard } from "@/types";

type Step = "setup" | "question" | "scorecard";

export default function PracticePage() {
  const [step, setStep] = useState<Step>("setup");
  const [context, setContext] = useState<SetupContext | null>(null);
  const [question, setQuestion] = useState("");
  const [scorecard, setScorecard] = useState<Scorecard | null>(null);

  function handleSetupSubmit(ctx: SetupContext, q: string) {
    setContext(ctx);
    setQuestion(q);
    setStep("question");
  }

  function handleFeedback(sc: Scorecard) {
    setScorecard(sc);
    setStep("scorecard");
  }

  function handleTryAgain() {
    setScorecard(null);
    setStep("question");
  }

  function handleNewQuestion() {
    setContext(null);
    setQuestion("");
    setScorecard(null);
    setStep("setup");
  }

  if (step === "setup") {
    return <SetupForm onSubmit={handleSetupSubmit} />;
  }

  if (step === "question" && context) {
    return (
      <QuestionScreen
        context={context}
        question={question}
        onFeedback={handleFeedback}
        onReset={handleNewQuestion}
      />
    );
  }

  if (step === "scorecard" && context && scorecard) {
    return (
      <ScorecardScreen
        scorecard={scorecard}
        question={question}
        onTryAgain={handleTryAgain}
        onNewQuestion={handleNewQuestion}
      />
    );
  }

  return null;
}

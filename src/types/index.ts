export type QuestionType = "Product Sense" | "Behavioral" | "Estimation" | "Strategy";

export interface SetupContext {
  jobDescription: string;
  currentRole: string;
  targetCompanies: string;
  questionType: QuestionType;
}

export interface Dimension {
  name: string;
  score: number;
  feedback: string;
}

export interface Scorecard {
  overall_signal: "Strong Hire" | "Hire" | "Lean No Hire" | "No Hire";
  overall_score: number;
  dimensions: Dimension[];
  top_strength: string;
  biggest_gap: string;
  improved_answer_snippet: string;
}

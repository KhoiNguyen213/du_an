// Types for "Hiểu Nhau Test" feature

export type SessionPhase =
  | "collecting"   // Both sides entering their questions
  | "waiting"      // Waiting for the other side to finish
  | "answering"    // Both answering the combined quiz
  | "result";      // AI comparison + advice shown

export interface Question {
  id: string;
  text: string;
  author: "parent" | "student";
  type: "text"; // can extend to "choice" later
}

export interface Answer {
  questionId: string;
  responderId: "parent" | "student";
  text: string;
}

export interface UnderstandingSession {
  id: string;
  roomId: string;
  phase: SessionPhase;
  parentDone: boolean;   // parent finished submitting questions
  studentDone: boolean;  // student finished submitting questions
  parentAnswered: boolean;
  studentAnswered: boolean;
  questions: Question[];
  answers: Answer[];
  aiAdvice?: string;
  createdAt: number;
  updatedAt: number;
}

export interface AIAdviceSection {
  title: string;
  body: string;
  tone: "positive" | "neutral" | "suggestion";
}

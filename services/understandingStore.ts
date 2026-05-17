// In-memory store simulating Firestore — swap with real Firestore calls later
import { UnderstandingSession, Question, Answer, SessionPhase } from "@/types/understanding";

let STORE: UnderstandingSession = {
  id: "session-1",
  roomId: "room-1",
  phase: "collecting",
  parentDone: false,
  studentDone: false,
  parentAnswered: false,
  studentAnswered: false,
  questions: [],
  answers: [],
  createdAt: Date.now(),
  updatedAt: Date.now(),
};

export function getSession(): UnderstandingSession {
  return { ...STORE };
}

export function submitQuestions(
  role: "parent" | "student",
  newQuestions: Omit<Question, "id" | "author">[]
): UnderstandingSession {
  const tagged: Question[] = newQuestions.map((q, i) => ({
    id: `${role}-q${i}-${Date.now()}`,
    text: q.text,
    author: role,
    type: "text",
  }));

  STORE.questions = [...STORE.questions, ...tagged];
  if (role === "parent") STORE.parentDone = true;
  else STORE.studentDone = true;

  if (STORE.parentDone && STORE.studentDone) {
    STORE.phase = "answering";
  }
  STORE.updatedAt = Date.now();
  return { ...STORE };
}

export function submitAnswers(
  role: "parent" | "student",
  newAnswers: Omit<Answer, "responderId">[]
): UnderstandingSession {
  const tagged: Answer[] = newAnswers.map((a) => ({
    ...a,
    responderId: role,
  }));

  STORE.answers = [...STORE.answers, ...tagged];
  if (role === "parent") STORE.parentAnswered = true;
  else STORE.studentAnswered = true;

  if (STORE.parentAnswered && STORE.studentAnswered) {
    STORE.phase = "result";
  }
  STORE.updatedAt = Date.now();
  return { ...STORE };
}

export function setAiAdvice(advice: string): UnderstandingSession {
  STORE.aiAdvice = advice;
  STORE.updatedAt = Date.now();
  return { ...STORE };
}

export function resetSession(roomId: string): UnderstandingSession {
  STORE = {
    id: `session-${Date.now()}`,
    roomId,
    phase: "collecting",
    parentDone: false,
    studentDone: false,
    parentAnswered: false,
    studentAnswered: false,
    questions: [],
    answers: [],
    createdAt: Date.now(),
    updatedAt: Date.now(),
  };
  return { ...STORE };
}

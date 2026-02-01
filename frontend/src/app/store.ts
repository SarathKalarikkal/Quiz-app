import { create } from "zustand";

interface Student {
  name: string;
  level: string;
  topic: string;
}

interface Question {
  id: number;
  question: string;
  options: string[];
}

interface Answer {
  questionId: number;
  selectedOption: number;
}

interface EvaluationResult {
  score: number;
  percentage: number;
  correctAnswers: number;
  totalQuestions: number;
  concept_clarity: number;
  accuracy: number;
  strengths: string[];
  weaknesses: string[];
  skill_level: string;
  improvement_tips: string[];
  detailed_results?: Array<{
    questionId: number;
    question: string;
    selectedOption: number;
    correctOption: number;
    isCorrect: boolean;
    explanation: string;
  }>;
}

interface EvaluationStore {
  student: Student;
  questions: Question[];
  currentQuestionIndex: number;
  answers: Answer[];
  result: EvaluationResult | null;
  isLoading: boolean;
  error: string | null;
  setStudent: (data: Partial<Student>) => void;
  setQuestions: (questions: Question[]) => void;
  addAnswer: (answer: Answer) => void;
  nextQuestion: () => void;
  previousQuestion: () => void;
  setResult: (result: EvaluationResult) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  resetQuiz: () => void;
  getCurrentQuestion: () => Question | null;
  getAnswerForQuestion: (questionId: number) => number | null;
}

export const useEvaluationStore = create<EvaluationStore>((set, get) => ({
  student: {
    name: "",
    level: "",
    topic: "",
  },

  questions: [],
  currentQuestionIndex: 0,
  answers: [],
  result: null,
  isLoading: false,
  error: null,

  setStudent: (data) =>
    set((state) => ({ student: { ...state.student, ...data } })),

  setQuestions: (questions) => set({ questions, currentQuestionIndex: 0 }),

  addAnswer: (answer) =>
    set((state) => {
      const existingIndex = state.answers.findIndex(a => a.questionId === answer.questionId);
      if (existingIndex >= 0) {
        // Update existing answer
        const newAnswers = [...state.answers];
        newAnswers[existingIndex] = answer;
        return { answers: newAnswers };
      } else {
        // Add new answer
        return { answers: [...state.answers, answer] };
      }
    }),

  nextQuestion: () =>
    set((state) => ({
      currentQuestionIndex: Math.min(state.currentQuestionIndex + 1, state.questions.length - 1)
    })),

  previousQuestion: () =>
    set((state) => ({
      currentQuestionIndex: Math.max(state.currentQuestionIndex - 1, 0)
    })),

  setResult: (result) => set({ result }),

  setLoading: (isLoading) => set({ isLoading }),

  setError: (error) => set({ error }),

  resetQuiz: () => set({
    questions: [],
    currentQuestionIndex: 0,
    answers: [],
    result: null,
    isLoading: false,
    error: null
  }),

  getCurrentQuestion: () => {
    const state = get();
    return state.questions[state.currentQuestionIndex] || null;
  },

  getAnswerForQuestion: (questionId) => {
    const state = get();
    const answer = state.answers.find(a => a.questionId === questionId);
    return answer ? answer.selectedOption : null;
  }
}));

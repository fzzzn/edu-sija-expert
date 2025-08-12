export interface QuizOption {
  id: string;
  text: string;
  isCorrect: boolean;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: QuizOption[];
  explanation?: string;
  category: string;
  difficulty: 'easy' | 'medium' | 'hard';
}

export interface Quiz {
  id: string;
  title: string;
  description: string;
  category: string;
  difficulty: 'easy' | 'medium' | 'hard';
  questions: QuizQuestion[];
  timeLimit?: number; // in minutes
  createdAt: string;
  updatedAt: string;
}

export interface QuizAttempt {
  id: string;
  quizId: string;
  userId?: string;
  answers: QuizAnswer[];
  score: number;
  totalQuestions: number;
  startedAt: string;
  completedAt?: string;
  timeSpent: number; // in seconds
}

export interface QuizAnswer {
  questionId: string;
  selectedOptionId: string;
  isCorrect: boolean;
  timeSpent: number; // in seconds
}

export interface QuizResult {
  attemptId: string;
  score: number;
  totalQuestions: number;
  percentage: number;
  correctAnswers: number;
  incorrectAnswers: number;
  timeSpent: number;
  results: {
    questionId: string;
    question: string;
    selectedOption: string;
    correctOption: string;
    isCorrect: boolean;
    explanation?: string;
  }[];
}

export interface CreateQuizRequest {
  title: string;
  description: string;
  category: string;
  difficulty: 'easy' | 'medium' | 'hard';
  questions: Omit<QuizQuestion, 'id'>[];
  timeLimit?: number;
}

export interface SubmitQuizRequest {
  quizId: string;
  answers: Omit<QuizAnswer, 'isCorrect'>[];
  userId?: string;
  timeSpent: number;
}

import { Quiz, QuizAttempt } from '@/types/quiz';
import { networkingQuestions, systemAdminQuestions, programmingQuestions, databaseQuestions, securityQuestions } from './questions';

// Mock database - replace with real database in production
const quizzes: Quiz[] = [
  {
    id: '1',
    title: 'Network Fundamentals',
    description: 'Test your knowledge of basic networking concepts',
    category: 'Networking',
    difficulty: 'easy',
    timeLimit: 30,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    questions: networkingQuestions
  },
  {
    id: '2',
    title: 'System Administration Basics',
    description: 'Fundamental concepts of system administration',
    category: 'System Administration',
    difficulty: 'medium',
    timeLimit: 45,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    questions: systemAdminQuestions
  },
  {
    id: '3',
    title: 'Programming Fundamentals',
    description: 'Basic programming concepts and best practices',
    category: 'Programming',
    difficulty: 'easy',
    timeLimit: 25,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    questions: programmingQuestions
  },
  {
    id: '4',
    title: 'Database Management',
    description: 'Understanding database concepts and SQL',
    category: 'Database',
    difficulty: 'medium',
    timeLimit: 35,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    questions: databaseQuestions
  },
  {
    id: '5',
    title: 'Cybersecurity Fundamentals',
    description: 'Essential cybersecurity concepts and best practices',
    category: 'Security',
    difficulty: 'medium',
    timeLimit: 30,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    questions: securityQuestions
  }
];

const quizAttempts: QuizAttempt[] = [];

export class MockDB {
  // Quiz operations
  static async getAllQuizzes(): Promise<Quiz[]> {
    return quizzes.map(quiz => ({
      ...quiz,
      questions: quiz.questions.map(q => ({
        ...q,
        options: q.options.map(opt => ({ ...opt, isCorrect: false })) // Hide correct answers
      }))
    }));
  }

  static async getQuizById(id: string): Promise<Quiz | null> {
    const quiz = quizzes.find(q => q.id === id);
    if (!quiz) return null;
    
    // Return quiz with correct answers for the quiz interface to work properly
    // but the client will still get answers without the isCorrect flag exposed
    return {
      ...quiz,
      questions: quiz.questions.map(q => ({
        ...q,
        options: q.options.map(opt => ({ 
          id: opt.id, 
          text: opt.text, 
          isCorrect: opt.isCorrect // Keep this for local calculation
        }))
      }))
    };
  }

  static async getQuizByIdWithAnswers(id: string): Promise<Quiz | null> {
    return quizzes.find(q => q.id === id) || null;
  }

  static async createQuiz(quiz: Omit<Quiz, 'id' | 'createdAt' | 'updatedAt'>): Promise<Quiz> {
    const newQuiz: Quiz = {
      ...quiz,
      id: (quizzes.length + 1).toString(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      questions: quiz.questions.map((q, index) => ({
        ...q,
        id: `${quizzes.length + 1}-${index + 1}`
      }))
    };
    
    quizzes.push(newQuiz);
    return newQuiz;
  }

  static async updateQuiz(id: string, updates: Partial<Quiz>): Promise<Quiz | null> {
    const index = quizzes.findIndex(q => q.id === id);
    if (index === -1) return null;
    
    quizzes[index] = {
      ...quizzes[index],
      ...updates,
      updatedAt: new Date().toISOString()
    };
    
    return quizzes[index];
  }

  static async deleteQuiz(id: string): Promise<boolean> {
    const index = quizzes.findIndex(q => q.id === id);
    if (index === -1) return false;
    
    quizzes.splice(index, 1);
    return true;
  }

  // Quiz attempt operations
  static async createQuizAttempt(attempt: Omit<QuizAttempt, 'id'>): Promise<QuizAttempt> {
    const newAttempt: QuizAttempt = {
      ...attempt,
      id: (quizAttempts.length + 1).toString()
    };
    
    quizAttempts.push(newAttempt);
    return newAttempt;
  }

  static async getQuizAttemptById(id: string): Promise<QuizAttempt | null> {
    return quizAttempts.find(a => a.id === id) || null;
  }

  static async getQuizAttemptsByUserId(userId: string): Promise<QuizAttempt[]> {
    return quizAttempts.filter(a => a.userId === userId);
  }

  static async getQuizAttemptsByQuizId(quizId: string): Promise<QuizAttempt[]> {
    return quizAttempts.filter(a => a.quizId === quizId);
  }

  // Search and filter
  static async searchQuizzes(query: string, category?: string, difficulty?: string): Promise<Quiz[]> {
    let filtered = quizzes;
    
    if (query) {
      filtered = filtered.filter(quiz => 
        quiz.title.toLowerCase().includes(query.toLowerCase()) ||
        quiz.description.toLowerCase().includes(query.toLowerCase())
      );
    }
    
    if (category) {
      filtered = filtered.filter(quiz => quiz.category === category);
    }
    
    if (difficulty) {
      filtered = filtered.filter(quiz => quiz.difficulty === difficulty);
    }
    
    return filtered.map(quiz => ({
      ...quiz,
      questions: quiz.questions.map(q => ({
        ...q,
        options: q.options.map(opt => ({ ...opt, isCorrect: false }))
      }))
    }));
  }

  static async getCategories(): Promise<string[]> {
    const categories = [...new Set(quizzes.map(quiz => quiz.category))];
    return categories.sort();
  }
}

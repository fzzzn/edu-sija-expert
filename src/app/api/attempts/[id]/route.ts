import { NextRequest, NextResponse } from 'next/server';
import { MockDB } from '@/lib/mockDb';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    
    if (!id) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'Attempt ID is required' 
        },
        { status: 400 }
      );
    }

    const attempt = await MockDB.getQuizAttemptById(id);
    
    if (!attempt) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'Quiz attempt not found' 
        },
        { status: 404 }
      );
    }

    // Get the quiz to provide detailed results
    const quiz = await MockDB.getQuizByIdWithAnswers(attempt.quizId);
    
    if (!quiz) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'Associated quiz not found' 
        },
        { status: 404 }
      );
    }

    // Build detailed results
    const results = attempt.answers.map(answer => {
      const question = quiz.questions.find(q => q.id === answer.questionId);
      const selectedOption = question?.options.find(opt => opt.id === answer.selectedOptionId);
      const correctOption = question?.options.find(opt => opt.isCorrect);
      
      return {
        questionId: answer.questionId,
        question: question?.question || '',
        selectedOption: selectedOption?.text || '',
        correctOption: correctOption?.text || '',
        isCorrect: answer.isCorrect,
        explanation: question?.explanation,
        timeSpent: answer.timeSpent
      };
    });

    const detailedResult = {
      attemptId: attempt.id,
      quizId: attempt.quizId,
      quizTitle: quiz.title,
      score: attempt.score,
      totalQuestions: attempt.totalQuestions,
      percentage: Math.round((attempt.score / attempt.totalQuestions) * 100),
      correctAnswers: attempt.score,
      incorrectAnswers: attempt.totalQuestions - attempt.score,
      timeSpent: attempt.timeSpent,
      startedAt: attempt.startedAt,
      completedAt: attempt.completedAt,
      results
    };

    return NextResponse.json({
      success: true,
      data: detailedResult
    });
  } catch (error) {
    console.error('Error fetching quiz attempt details:', error);
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to fetch quiz attempt details' 
      },
      { status: 500 }
    );
  }
}

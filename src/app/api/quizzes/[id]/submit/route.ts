import { NextRequest, NextResponse } from 'next/server';
import { MockDB } from '@/lib/mockDb';
import { QuizAnswer, QuizResult } from '@/types/quiz';

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id: quizId } = await params;
    const body = await request.json();
    const { answers, userId, timeSpent } = body;

    // Validation
    if (!quizId) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'Quiz ID is required' 
        },
        { status: 400 }
      );
    }

    if (!answers || !Array.isArray(answers)) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'Answers array is required' 
        },
        { status: 400 }
      );
    }

    if (typeof timeSpent !== 'number' || timeSpent < 0) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'Valid time spent is required' 
        },
        { status: 400 }
      );
    }

    // Get the quiz with correct answers
    const quiz = await MockDB.getQuizByIdWithAnswers(quizId);
    
    if (!quiz) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'Quiz not found' 
        },
        { status: 404 }
      );
    }

    // Validate that all questions are answered
    if (answers.length !== quiz.questions.length) {
      return NextResponse.json(
        { 
          success: false, 
          error: `Expected ${quiz.questions.length} answers, got ${answers.length}` 
        },
        { status: 400 }
      );
    }

    // Process answers and calculate score
    const processedAnswers: QuizAnswer[] = [];
    const results = [];
    let correctCount = 0;

    for (const answer of answers) {
      const question = quiz.questions.find(q => q.id === answer.questionId);
      
      if (!question) {
        return NextResponse.json(
          { 
            success: false, 
            error: `Question ${answer.questionId} not found in quiz` 
          },
          { status: 400 }
        );
      }

      const selectedOption = question.options.find(opt => opt.id === answer.selectedOptionId);
      const correctOption = question.options.find(opt => opt.isCorrect);
      
      if (!selectedOption) {
        return NextResponse.json(
          { 
            success: false, 
            error: `Invalid option ${answer.selectedOptionId} for question ${answer.questionId}` 
          },
          { status: 400 }
        );
      }

      const isCorrect = selectedOption.isCorrect;
      if (isCorrect) correctCount++;

      processedAnswers.push({
        questionId: answer.questionId,
        selectedOptionId: answer.selectedOptionId,
        isCorrect,
        timeSpent: answer.timeSpent || 0
      });

      results.push({
        questionId: question.id,
        question: question.question,
        selectedOption: selectedOption.text,
        correctOption: correctOption?.text || '',
        isCorrect,
        explanation: question.explanation
      });
    }

    const score = Math.round((correctCount / quiz.questions.length) * 100);
    const percentage = score;

    // Create quiz attempt
    const quizAttempt = await MockDB.createQuizAttempt({
      quizId,
      userId,
      answers: processedAnswers,
      score: correctCount,
      totalQuestions: quiz.questions.length,
      startedAt: new Date(Date.now() - timeSpent * 1000).toISOString(),
      completedAt: new Date().toISOString(),
      timeSpent
    });

    // Prepare result
    const quizResult: QuizResult = {
      attemptId: quizAttempt.id,
      score: correctCount,
      totalQuestions: quiz.questions.length,
      percentage,
      correctAnswers: correctCount,
      incorrectAnswers: quiz.questions.length - correctCount,
      timeSpent,
      results
    };

    return NextResponse.json({
      success: true,
      data: quizResult
    });
  } catch (error) {
    console.error('Error submitting quiz:', error);
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to submit quiz' 
      },
      { status: 500 }
    );
  }
}

import { NextRequest, NextResponse } from 'next/server';
import { MockDB } from '@/lib/mockDb';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const query = searchParams.get('q') || '';
    const category = searchParams.get('category') || '';
    const difficulty = searchParams.get('difficulty') || '';

    let quizzes;
    
    if (query || category || difficulty) {
      quizzes = await MockDB.searchQuizzes(query, category, difficulty);
    } else {
      quizzes = await MockDB.getAllQuizzes();
    }

    return NextResponse.json({
      success: true,
      data: quizzes,
      total: quizzes.length
    });
  } catch (error) {
    console.error('Error fetching quizzes:', error);
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to fetch quizzes' 
      },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { title, description, category, difficulty, questions, timeLimit } = body;

    // Validation
    if (!title || !description || !category || !difficulty || !questions || !Array.isArray(questions)) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'Missing required fields: title, description, category, difficulty, questions' 
        },
        { status: 400 }
      );
    }

    if (questions.length === 0) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'Quiz must have at least one question' 
        },
        { status: 400 }
      );
    }

    // Validate each question
    for (const question of questions) {
      if (!question.question || !question.options || !Array.isArray(question.options)) {
        return NextResponse.json(
          { 
            success: false, 
            error: 'Each question must have a question text and options array' 
          },
          { status: 400 }
        );
      }

      if (question.options.length < 2) {
        return NextResponse.json(
          { 
            success: false, 
            error: 'Each question must have at least 2 options' 
          },
          { status: 400 }
        );
      }

      const correctAnswers = question.options.filter((opt: { isCorrect: boolean }) => opt.isCorrect);
      if (correctAnswers.length !== 1) {
        return NextResponse.json(
          { 
            success: false, 
            error: 'Each question must have exactly one correct answer' 
          },
          { status: 400 }
        );
      }
    }

    const newQuiz = await MockDB.createQuiz({
      title,
      description,
      category,
      difficulty,
      questions,
      timeLimit
    });

    return NextResponse.json({
      success: true,
      data: newQuiz
    }, { status: 201 });
  } catch (error) {
    console.error('Error creating quiz:', error);
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to create quiz' 
      },
      { status: 500 }
    );
  }
}

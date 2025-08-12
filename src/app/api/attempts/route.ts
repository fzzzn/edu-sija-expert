import { NextRequest, NextResponse } from 'next/server';
import { MockDB } from '@/lib/mockDb';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId');
    const quizId = searchParams.get('quizId');

    let attempts;
    
    if (userId) {
      attempts = await MockDB.getQuizAttemptsByUserId(userId);
    } else if (quizId) {
      attempts = await MockDB.getQuizAttemptsByQuizId(quizId);
    } else {
      return NextResponse.json(
        { 
          success: false, 
          error: 'Either userId or quizId is required' 
        },
        { status: 400 }
      );
    }

    return NextResponse.json({
      success: true,
      data: attempts,
      total: attempts.length
    });
  } catch (error) {
    console.error('Error fetching quiz attempts:', error);
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to fetch quiz attempts' 
      },
      { status: 500 }
    );
  }
}

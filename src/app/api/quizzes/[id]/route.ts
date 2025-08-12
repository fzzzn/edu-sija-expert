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
          error: 'Quiz ID is required' 
        },
        { status: 400 }
      );
    }

    const quiz = await MockDB.getQuizById(id);
    
    if (!quiz) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'Quiz not found' 
        },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: quiz
    });
  } catch (error) {
    console.error('Error fetching quiz:', error);
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to fetch quiz' 
      },
      { status: 500 }
    );
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();
    
    if (!id) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'Quiz ID is required' 
        },
        { status: 400 }
      );
    }

    const updatedQuiz = await MockDB.updateQuiz(id, body);
    
    if (!updatedQuiz) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'Quiz not found' 
        },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: updatedQuiz
    });
  } catch (error) {
    console.error('Error updating quiz:', error);
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to update quiz' 
      },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    
    if (!id) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'Quiz ID is required' 
        },
        { status: 400 }
      );
    }

    const deleted = await MockDB.deleteQuiz(id);
    
    if (!deleted) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'Quiz not found' 
        },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: 'Quiz deleted successfully'
    });
  } catch (error) {
    console.error('Error deleting quiz:', error);
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to delete quiz' 
      },
      { status: 500 }
    );
  }
}

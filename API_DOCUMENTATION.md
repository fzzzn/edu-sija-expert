# Quiz API Documentation

This document describes the RESTful API endpoints for the Quiz System.

## Base URL
```
/api
```

## Endpoints

### 1. Quizzes

#### Get All Quizzes
```
GET /api/quizzes
```

**Query Parameters:**
- `q` (string, optional): Search query for title/description
- `category` (string, optional): Filter by category
- `difficulty` (string, optional): Filter by difficulty (easy, medium, hard)

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "1",
      "title": "Network Fundamentals",
      "description": "Test your knowledge of basic networking concepts",
      "category": "Networking",
      "difficulty": "easy",
      "timeLimit": 30,
      "questions": [
        {
          "id": "1-1",
          "question": "What does IP stand for in networking?",
          "options": [
            { "id": "a", "text": "Internet Protocol", "isCorrect": false },
            { "id": "b", "text": "Internal Process", "isCorrect": false }
          ],
          "category": "Networking",
          "difficulty": "easy"
        }
      ],
      "createdAt": "2025-08-12T...",
      "updatedAt": "2025-08-12T..."
    }
  ],
  "total": 1
}
```

#### Create Quiz
```
POST /api/quizzes
```

**Request Body:**
```json
{
  "title": "New Quiz",
  "description": "Description of the quiz",
  "category": "Programming",
  "difficulty": "medium",
  "timeLimit": 45,
  "questions": [
    {
      "question": "What is JavaScript?",
      "category": "Programming",
      "difficulty": "easy",
      "options": [
        { "id": "a", "text": "A programming language", "isCorrect": true },
        { "id": "b", "text": "A coffee brand", "isCorrect": false }
      ],
      "explanation": "JavaScript is a programming language..."
    }
  ]
}
```

#### Get Single Quiz
```
GET /api/quizzes/{id}
```

#### Update Quiz
```
PUT /api/quizzes/{id}
```

#### Delete Quiz
```
DELETE /api/quizzes/{id}
```

### 2. Quiz Submission

#### Submit Quiz Answers
```
POST /api/quizzes/{id}/submit
```

**Request Body:**
```json
{
  "answers": [
    {
      "questionId": "1-1",
      "selectedOptionId": "a",
      "timeSpent": 15
    }
  ],
  "userId": "user123",
  "timeSpent": 300
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "attemptId": "1",
    "score": 1,
    "totalQuestions": 2,
    "percentage": 50,
    "correctAnswers": 1,
    "incorrectAnswers": 1,
    "timeSpent": 300,
    "results": [
      {
        "questionId": "1-1",
        "question": "What does IP stand for?",
        "selectedOption": "Internet Protocol",
        "correctOption": "Internet Protocol",
        "isCorrect": true,
        "explanation": "IP stands for..."
      }
    ]
  }
}
```

### 3. Categories

#### Get All Categories
```
GET /api/categories
```

**Response:**
```json
{
  "success": true,
  "data": ["Networking", "Programming", "System Administration"]
}
```

### 4. Quiz Attempts

#### Get Quiz Attempts
```
GET /api/attempts?userId={userId}
GET /api/attempts?quizId={quizId}
```

#### Get Attempt Details
```
GET /api/attempts/{id}
```

## Error Responses

All endpoints return consistent error responses:

```json
{
  "success": false,
  "error": "Error message describing what went wrong"
}
```

## HTTP Status Codes

- `200`: Success
- `201`: Created
- `400`: Bad Request
- `404`: Not Found
- `500`: Internal Server Error

## Data Types

### Quiz Difficulty
- `easy`
- `medium` 
- `hard`

### Question Types
Currently supports single-choice questions with multiple options (A, B, C, D, etc.)

## Usage Examples

### Creating a Quiz with JavaScript fetch:

```javascript
const createQuiz = async (quizData) => {
  const response = await fetch('/api/quizzes', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(quizData)
  });
  
  return response.json();
};
```

### Submitting Quiz Answers:

```javascript
const submitQuiz = async (quizId, answers, timeSpent) => {
  const response = await fetch(`/api/quizzes/${quizId}/submit`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      answers,
      timeSpent,
      userId: 'current-user-id'
    })
  });
  
  return response.json();
};
```

### Fetching Quizzes with Filters:

```javascript
const getQuizzes = async (category, difficulty) => {
  const params = new URLSearchParams();
  if (category) params.append('category', category);
  if (difficulty) params.append('difficulty', difficulty);
  
  const response = await fetch(`/api/quizzes?${params}`);
  return response.json();
};
```

# InnovaTech Language Learn - API Documentation

## Overview

The InnovaTech Language Learn backend provides a tRPC API for authentication, learning content, AI features, and user progress tracking. All endpoints are secured and require authentication.

---

## Authentication

### Register

Create a new user account.

**Endpoint:** `auth.register`

**Method:** POST

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "SecurePassword123",
  "name": "John Doe"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Registration successful",
  "user": {
    "id": "user_123",
    "email": "user@example.com",
    "name": "John Doe"
  }
}
```

**Error Responses:**
- `400`: Email already exists
- `400`: Password too weak
- `500`: Server error

---

### Login

Authenticate and receive session token.

**Endpoint:** `auth.login`

**Method:** POST

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "SecurePassword123"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Login successful",
  "user": {
    "id": "user_123",
    "email": "user@example.com",
    "name": "John Doe"
  },
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Error Responses:**
- `401`: Invalid credentials
- `404`: User not found
- `500`: Server error

---

### Logout

End the current session.

**Endpoint:** `auth.logout`

**Method:** POST

**Headers:**
```
Authorization: Bearer {token}
```

**Response:**
```json
{
  "success": true,
  "message": "Logout successful"
}
```

---

## User Profile

### Get Profile

Retrieve current user profile and settings.

**Endpoint:** `user.getProfile`

**Method:** GET

**Headers:**
```
Authorization: Bearer {token}
```

**Response:**
```json
{
  "id": "user_123",
  "email": "user@example.com",
  "name": "John Doe",
  "targetLanguage": "es",
  "learningGoal": "Regular Student",
  "dailyTarget": 30,
  "totalXP": 1250,
  "currentStreak": 7,
  "createdAt": "2026-04-01T10:00:00Z"
}
```

---

### Update Profile

Update user settings and preferences.

**Endpoint:** `user.updateProfile`

**Method:** POST

**Headers:**
```
Authorization: Bearer {token}
```

**Request Body:**
```json
{
  "name": "John Smith",
  "targetLanguage": "fr",
  "learningGoal": "Serious Learner",
  "dailyTarget": 60
}
```

**Response:**
```json
{
  "success": true,
  "message": "Profile updated",
  "user": {
    "id": "user_123",
    "name": "John Smith",
    "targetLanguage": "fr",
    "learningGoal": "Serious Learner",
    "dailyTarget": 60
  }
}
```

---

## Learning Content

### Get Lessons

Retrieve lessons for a specific language.

**Endpoint:** `content.getLessons`

**Method:** GET

**Query Parameters:**
```
language: string (e.g., "es", "fr")
category?: string (e.g., "basics", "food", "travel", "business")
```

**Response:**
```json
{
  "lessons": [
    {
      "id": "lesson_1",
      "title": "Basic Greetings",
      "category": "basics",
      "language": "es",
      "content": "Hola = Hello, Buenos días = Good morning",
      "difficulty": "easy",
      "xpReward": 25
    }
  ]
}
```

---

### Get Vocabulary

Retrieve vocabulary words for a language.

**Endpoint:** `content.getVocabulary`

**Method:** GET

**Query Parameters:**
```
language: string
limit?: number (default: 50)
offset?: number (default: 0)
```

**Response:**
```json
{
  "vocabulary": [
    {
      "id": "vocab_1",
      "word": "gato",
      "translation": "cat",
      "example": "El gato es negro",
      "language": "es",
      "difficulty": "easy"
    }
  ],
  "total": 500
}
```

---

### Get Quiz Questions

Retrieve quiz questions by language and difficulty.

**Endpoint:** `content.getQuizQuestions`

**Method:** GET

**Query Parameters:**
```
language: string
difficulty: string ("easy" | "medium" | "hard" | "expert")
limit?: number (default: 15)
```

**Response:**
```json
{
  "questions": [
    {
      "id": "quiz_1",
      "question": "What is the past tense of 'hablar'?",
      "options": ["hablé", "hablo", "hablaré", "hablaba"],
      "correctAnswer": "hablé",
      "difficulty": "easy",
      "explanation": "Regular -AR verbs in preterite add -é to the yo form"
    }
  ]
}
```

---

## AI Features

### Analyze Speech

Analyze pronunciation and provide feedback.

**Endpoint:** `ai.analyzeSpeech`

**Method:** POST

**Headers:**
```
Authorization: Bearer {token}
Content-Type: multipart/form-data
```

**Request Body:**
```
audio: File (audio recording)
language: string (e.g., "es")
targetPhrase: string (phrase to analyze)
```

**Response:**
```json
{
  "accuracy": 85,
  "feedback": "Good pronunciation overall. Work on the 'r' sound.",
  "phonemes": [
    {
      "sound": "a",
      "accuracy": 90,
      "feedback": "Clear vowel"
    }
  ],
  "suggestions": [
    "Practice rolling your 'r' sounds",
    "Slow down slightly for clarity"
  ],
  "xpEarned": 15
}
```

---

### AI Tutor Chat

Chat with AI for personalized learning.

**Endpoint:** `ai.chat`

**Method:** POST

**Headers:**
```
Authorization: Bearer {token}
```

**Request Body:**
```json
{
  "language": "es",
  "messages": [
    {
      "role": "user",
      "content": "Explain the subjunctive mood in Spanish"
    }
  ]
}
```

**Response:**
```json
{
  "response": "The subjunctive mood in Spanish is used to express uncertainty, desire, doubt, or hypothetical situations...",
  "examples": [
    "Espero que vengas mañana (I hope you come tomorrow)",
    "Es posible que llueva (It's possible that it will rain)"
  ],
  "followUpSuggestions": [
    "Ask about subjunctive triggers",
    "Request example sentences"
  ]
}
```

---

## Progress Tracking

### Save Quiz Attempt

Record quiz completion and score.

**Endpoint:** `progress.saveQuizAttempt`

**Method:** POST

**Headers:**
```
Authorization: Bearer {token}
```

**Request Body:**
```json
{
  "language": "es",
  "difficulty": "medium",
  "score": 12,
  "totalQuestions": 15,
  "timeSpent": 450,
  "answers": [
    {
      "questionId": "quiz_1",
      "selected": "hablé",
      "correct": true
    }
  ]
}
```

**Response:**
```json
{
  "success": true,
  "xpEarned": 100,
  "totalXP": 1350,
  "accuracy": 80,
  "newStreak": 7
}
```

---

### Save Vocabulary Review

Record vocabulary card review.

**Endpoint:** `progress.saveVocabReview`

**Method:** POST

**Headers:**
```
Authorization: Bearer {token}
```

**Request Body:**
```json
{
  "vocabularyId": "vocab_1",
  "language": "es",
  "correct": true,
  "timeSpent": 5
}
```

**Response:**
```json
{
  "success": true,
  "xpEarned": 5,
  "nextReviewDate": "2026-04-25T10:00:00Z",
  "masteryLevel": "learning"
}
```

---

### Get Progress Stats

Retrieve user learning statistics.

**Endpoint:** `progress.getStats`

**Method:** GET

**Headers:**
```
Authorization: Bearer {token}
```

**Query Parameters:**
```
language?: string
period?: string ("week" | "month" | "all")
```

**Response:**
```json
{
  "totalXP": 1350,
  "currentStreak": 7,
  "longestStreak": 14,
  "lessonsCompleted": 12,
  "vocabularyMastered": 45,
  "quizzesTaken": 8,
  "averageAccuracy": 82,
  "weeklyActivity": [
    { "day": "Monday", "xp": 150, "activities": 3 },
    { "day": "Tuesday", "xp": 200, "activities": 4 }
  ]
}
```

---

## Error Handling

All errors follow this format:

```json
{
  "error": {
    "code": "ERROR_CODE",
    "message": "Human-readable error message",
    "details": {}
  }
}
```

### Common Error Codes

| Code | Status | Description |
|------|--------|-------------|
| `UNAUTHORIZED` | 401 | Missing or invalid authentication token |
| `FORBIDDEN` | 403 | User lacks permission for this action |
| `NOT_FOUND` | 404 | Resource not found |
| `VALIDATION_ERROR` | 400 | Invalid request parameters |
| `CONFLICT` | 409 | Resource already exists (e.g., email taken) |
| `RATE_LIMIT` | 429 | Too many requests |
| `SERVER_ERROR` | 500 | Internal server error |

---

## Rate Limiting

- **Auth endpoints**: 5 requests per minute per IP
- **API endpoints**: 100 requests per minute per user
- **AI endpoints**: 20 requests per minute per user

Rate limit headers:
```
X-RateLimit-Limit: 100
X-RateLimit-Remaining: 95
X-RateLimit-Reset: 1619000000
```

---

## Data Types

### User

```typescript
interface User {
  id: string;
  email: string;
  name: string;
  targetLanguage: string;
  learningGoal: "Casual Learner" | "Regular Student" | "Serious Learner";
  dailyTarget: number; // minutes
  totalXP: number;
  currentStreak: number;
  createdAt: Date;
}
```

### Lesson

```typescript
interface Lesson {
  id: string;
  title: string;
  category: "basics" | "food" | "travel" | "business";
  language: string;
  content: string;
  difficulty: "easy" | "medium" | "hard";
  xpReward: number;
}
```

### QuizQuestion

```typescript
interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: string;
  difficulty: "easy" | "medium" | "hard" | "expert";
  explanation: string;
}
```

### VocabWord

```typescript
interface VocabWord {
  id: string;
  word: string;
  translation: string;
  example: string;
  language: string;
  difficulty: "easy" | "medium" | "hard";
}
```

---

## SDK Integration

### JavaScript/TypeScript

```typescript
import { trpc } from "@/lib/trpc";

// Register
const result = await trpc.auth.register.mutate({
  email: "user@example.com",
  password: "SecurePassword123",
  name: "John Doe"
});

// Login
const loginResult = await trpc.auth.login.mutate({
  email: "user@example.com",
  password: "SecurePassword123"
});

// Get profile
const profile = await trpc.user.getProfile.query();

// Save quiz attempt
const quizResult = await trpc.progress.saveQuizAttempt.mutate({
  language: "es",
  difficulty: "medium",
  score: 12,
  totalQuestions: 15,
  timeSpent: 450,
  answers: []
});
```

---

## Webhooks (Coming Soon)

Future webhook support for:
- Achievement unlocked
- Streak milestone reached
- Quiz completed
- Vocabulary mastered

---

## Support

For API issues or questions:
- **Email**: api-support@innovatech-learn.com
- **Documentation**: docs.innovatech-learn.com
- **Status Page**: status.innovatech-learn.com

---

**Last Updated:** April 21, 2026
**API Version:** 1.0.0

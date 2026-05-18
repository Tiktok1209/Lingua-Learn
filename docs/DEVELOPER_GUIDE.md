# InnovaTech Language Learn - Developer Guide

## Table of Contents

1. [Project Overview](#project-overview)
2. [Architecture](#architecture)
3. [Setup & Installation](#setup--installation)
4. [Project Structure](#project-structure)
5. [Development Workflow](#development-workflow)
6. [Key Technologies](#key-technologies)
7. [Database Schema](#database-schema)
8. [API Integration](#api-integration)
9. [Testing](#testing)
10. [Deployment](#deployment)
11. [Troubleshooting](#troubleshooting)

---

## Project Overview

**InnovaTech Language Learn** is a mobile-first language learning application built with React Native and Expo. It provides interactive lessons, vocabulary training, speech practice, AI-powered tutoring, and progress tracking across 8 languages.

### Key Features

- **User Authentication**: Email/password registration and login
- **Interactive Lessons**: Structured language content by category
- **Vocabulary Flashcards**: Spaced repetition system (SM-2)
- **Speech Practice**: AI-powered pronunciation analysis
- **Knowledge Quizzes**: Difficulty-based quizzes (Easy, Medium, Hard, Expert)
- **AI Tutor**: Conversational AI for personalized learning
- **Progress Tracking**: XP system, streaks, achievements
- **Dark Mode**: System-aware theme switching
- **Multi-Language Support**: 8 languages with independent progress tracking

---

## Architecture

### High-Level Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    Mobile App (React Native)                │
│  ┌──────────────┬──────────────┬──────────────────────────┐ │
│  │   UI Layer   │  State Mgmt  │   Local Storage (MMKV)   │ │
│  │  (Screens)   │  (Context)   │   AsyncStorage           │ │
│  └──────────────┴──────────────┴──────────────────────────┘ │
└────────────────────────────┬────────────────────────────────┘
                             │ tRPC Client
                             ▼
┌─────────────────────────────────────────────────────────────┐
│              Backend API Server (Node.js/Express)           │
│  ┌──────────────┬──────────────┬──────────────────────────┐ │
│  │  tRPC Routes │  Auth/JWT    │   AI Integration (LLM)   │ │
│  │  (Routers)   │  (Middleware)│   Speech Analysis       │ │
│  └──────────────┴──────────────┴──────────────────────────┘ │
└────────────────────────────┬────────────────────────────────┘
                             │
              ┌──────────────┼──────────────┐
              ▼              ▼              ▼
        ┌──────────┐  ┌──────────┐  ┌──────────┐
        │PostgreSQL│  │   LLM    │  │ S3 File  │
        │ Database │  │ Service  │  │ Storage  │
        └──────────┘  └──────────┘  └──────────┘
```

### Component Architecture

```
App Root (_layout.tsx)
├── Auth Flow (if not authenticated)
│   ├── Register Screen
│   └── Login Screen
├── Onboarding (if first time)
│   ├── Language Selection
│   ├── Goal Selection
│   └── Daily Target Selection
└── Main App (if authenticated)
    ├── Tabs Navigation
    │   ├── Home (Dashboard)
    │   ├── Lessons
    │   ├── Practice (Hub)
    │   ├── Progress
    │   └── Profile
    ├── Modal Screens
    │   ├── Lesson Detail
    │   ├── Vocabulary Training
    │   ├── Speech Practice
    │   ├── Quiz (Difficulty Selection → Quiz → Results)
    │   ├── AI Tutor Chat
    │   └── Settings
```

---

## Setup & Installation

### Prerequisites

- **Node.js** 18+ (with npm or pnpm)
- **Expo CLI** (`npm install -g expo-cli`)
- **iOS**: Xcode 14+ (for iOS development)
- **Android**: Android Studio (for Android development)
- **Git**: For version control

### Initial Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/innovatech/lingua-learn.git
   cd lingua-learn
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   # Edit .env.local with your configuration
   ```

4. **Start the development server**
   ```bash
   pnpm dev
   ```

5. **Run on iOS (Mac only)**
   ```bash
   pnpm ios
   ```

6. **Run on Android**
   ```bash
   pnpm android
   ```

7. **Run on Web**
   ```bash
   pnpm dev:metro
   ```

### Environment Variables

```bash
# Backend API
EXPO_PUBLIC_API_URL=http://localhost:3000

# AI/LLM Configuration
OPENAI_API_KEY=sk_...  # Optional, uses server LLM by default

# Database
DATABASE_URL=postgresql://user:password@localhost:5432/lingua_learn

# Authentication
JWT_SECRET=your_jwt_secret_key

# File Storage
AWS_ACCESS_KEY_ID=...
AWS_SECRET_ACCESS_KEY=...
AWS_S3_BUCKET=lingua-learn-storage
```

---

## Project Structure

```
lingua-learn/
├── app/                          # Expo Router screens
│   ├── _layout.tsx              # Root layout with auth check
│   ├── onboarding.tsx           # Onboarding flow
│   ├── auth/
│   │   ├── register.tsx         # Registration screen
│   │   └── login.tsx            # Login screen
│   ├── (tabs)/                  # Tab-based navigation
│   │   ├── _layout.tsx          # Tab bar configuration
│   │   ├── index.tsx            # Home dashboard
│   │   ├── lessons.tsx          # Lessons browser
│   │   ├── practice.tsx         # Practice hub
│   │   ├── progress.tsx         # Progress tracking
│   │   └── profile.tsx          # Profile/settings
│   ├── lesson/
│   │   └── [id].tsx             # Lesson detail screen
│   ├── vocab/
│   │   └── [language].tsx       # Vocabulary flashcards
│   ├── speech/
│   │   └── [language].tsx       # Speech practice
│   ├── quiz/
│   │   ├── difficulty.tsx       # Difficulty selection
│   │   ├── [language].tsx       # Quiz screen
│   │   └── results.tsx          # Quiz results
│   └── ai-tutor.tsx             # AI chat screen
├── components/                   # Reusable components
│   ├── screen-container.tsx     # Safe area wrapper
│   ├── themed-view.tsx          # Theme-aware view
│   └── ui/
│       └── icon-symbol.tsx      # Icon mapping
├── hooks/                        # Custom React hooks
│   ├── use-colors.ts            # Theme colors hook
│   ├── use-color-scheme.ts      # Dark mode detection
│   └── use-auth.ts              # Auth state hook
├── lib/                          # Utilities and helpers
│   ├── store.ts                 # Local state management
│   ├── content.ts               # Learning content data
│   ├── trpc.ts                  # tRPC client setup
│   ├── utils.ts                 # Utility functions
│   ├── theme-provider.tsx       # Theme context
│   └── _core/
│       ├── theme.ts             # Theme configuration
│       └── nativewind-pressable.ts
├── server/                       # Backend API
│   ├── _core/
│   │   ├── index.ts             # Server entry point
│   │   ├── llm.ts               # LLM integration
│   │   └── storageProxy.ts      # File storage
│   └── routers.ts               # tRPC route definitions
├── tests/                        # Unit tests
│   ├── core.test.ts             # Core functionality tests
│   └── auth.logout.test.ts      # Auth tests
├── docs/                         # Documentation
│   ├── USER_GUIDE.md            # User documentation
│   ├── API_DOCUMENTATION.md     # API reference
│   └── DEVELOPER_GUIDE.md       # This file
├── assets/
│   └── images/                  # App icons and splash
├── app.config.ts                # Expo configuration
├── tailwind.config.js           # Tailwind CSS config
├── theme.config.js              # App theme colors
├── package.json                 # Dependencies
└── tsconfig.json                # TypeScript config
```

---

## Development Workflow

### Adding a New Screen

1. **Create the screen file**
   ```bash
   touch app/new-feature/screen.tsx
   ```

2. **Use ScreenContainer for safe area**
   ```tsx
   import { ScreenContainer } from "@/components/screen-container";
   
   export default function NewFeatureScreen() {
     return (
       <ScreenContainer className="p-4">
         {/* Your content */}
       </ScreenContainer>
     );
   }
   ```

3. **Add navigation route** (if needed)
   - Update `app/(tabs)/_layout.tsx` for tab routes
   - Or add to `app/_layout.tsx` for modal routes

### Adding a New API Endpoint

1. **Define the tRPC router** in `server/routers.ts`
   ```typescript
   export const appRouter = router({
     myFeature: router({
       getData: publicProcedure.query(async () => {
         return { data: "..." };
       }),
     }),
   });
   ```

2. **Use in component** via tRPC client
   ```tsx
   import { trpc } from "@/lib/trpc";
   
   const { data } = trpc.myFeature.getData.useQuery();
   ```

### Adding New Content Data

1. **Update `lib/content.ts`**
   ```typescript
   export const QUIZ_DATA: Record<string, QuizQuestion[]> = {
     es: [
       {
         id: "q1",
         question: "...",
         options: [...],
         correctAnswer: "...",
         difficulty: "easy",
       },
     ],
   };
   ```

2. **Use in components**
   ```tsx
   import { QUIZ_DATA } from "@/lib/content";
   
   const questions = QUIZ_DATA[language];
   ```

### Styling with Tailwind

```tsx
import { View, Text } from "react-native";

export function MyComponent() {
  return (
    <View className="flex-1 items-center justify-center p-4 bg-background">
      <Text className="text-2xl font-bold text-foreground">
        Hello World
      </Text>
      <Text className="text-sm text-muted mt-2">
        Subtitle
      </Text>
    </View>
  );
}
```

### Theme Colors

All colors are defined in `theme.config.js`:

```javascript
const themeColors = {
  primary: { light: '#0a7ea4', dark: '#0a7ea4' },
  background: { light: '#ffffff', dark: '#151718' },
  surface: { light: '#f5f5f5', dark: '#1e2022' },
  foreground: { light: '#11181C', dark: '#ECEDEE' },
  muted: { light: '#687076', dark: '#9BA1A6' },
  border: { light: '#E5E7EB', dark: '#334155' },
  success: { light: '#22C55E', dark: '#4ADE80' },
  warning: { light: '#F59E0B', dark: '#FBBF24' },
  error: { light: '#EF4444', dark: '#F87171' },
};
```

---

## Key Technologies

### Frontend
- **React Native 0.81**: Cross-platform mobile framework
- **Expo SDK 54**: Development platform and runtime
- **Expo Router 6**: File-based routing
- **React 19**: UI library
- **NativeWind 4**: Tailwind CSS for React Native
- **TypeScript 5.9**: Type safety

### Backend
- **Node.js**: JavaScript runtime
- **Express**: Web framework
- **tRPC**: Type-safe RPC framework
- **PostgreSQL**: Database
- **Drizzle ORM**: Database ORM
- **JWT**: Authentication

### AI & Services
- **LLM Integration**: AI-powered features (speech analysis, tutoring)
- **Expo Audio**: Audio recording and playback
- **Expo Haptics**: Haptic feedback

### Development Tools
- **Vitest**: Unit testing
- **TypeScript**: Type checking
- **Prettier**: Code formatting
- **ESLint**: Code linting
- **pnpm**: Package manager

---

## Database Schema

### Users Table

```sql
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  name VARCHAR(255),
  target_language VARCHAR(10) DEFAULT 'es',
  learning_goal VARCHAR(50),
  daily_target INTEGER DEFAULT 30,
  total_xp INTEGER DEFAULT 0,
  current_streak INTEGER DEFAULT 0,
  longest_streak INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Quiz Attempts Table

```sql
CREATE TABLE quiz_attempts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id),
  language VARCHAR(10) NOT NULL,
  difficulty VARCHAR(20) NOT NULL,
  score INTEGER NOT NULL,
  total_questions INTEGER NOT NULL,
  accuracy FLOAT,
  time_spent INTEGER,
  xp_earned INTEGER,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Vocabulary Progress Table

```sql
CREATE TABLE vocabulary_progress (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id),
  vocabulary_id VARCHAR(50) NOT NULL,
  language VARCHAR(10) NOT NULL,
  mastery_level VARCHAR(20) DEFAULT 'new',
  review_count INTEGER DEFAULT 0,
  last_reviewed TIMESTAMP,
  next_review TIMESTAMP,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

---

## API Integration

### tRPC Setup

The app uses tRPC for type-safe API communication:

```typescript
// lib/trpc.ts
import { createTRPCReact } from '@trpc/react-query';
import type { AppRouter } from '@/server/routers';

export const trpc = createTRPCReact<AppRouter>();
```

### Using tRPC in Components

**Query:**
```tsx
const { data, isLoading } = trpc.content.getLessons.useQuery({
  language: "es"
});
```

**Mutation:**
```tsx
const mutation = trpc.progress.saveQuizAttempt.useMutation();

await mutation.mutateAsync({
  language: "es",
  difficulty: "medium",
  score: 12,
  totalQuestions: 15,
  timeSpent: 450,
  answers: []
});
```

---

## Testing

### Running Tests

```bash
# Run all tests
pnpm test

# Run tests in watch mode
pnpm test --watch

# Run specific test file
pnpm test core.test.ts

# Generate coverage report
pnpm test --coverage
```

### Writing Tests

```typescript
import { describe, it, expect } from 'vitest';
import { getProfile, saveQuizAttempt } from '@/lib/store';

describe('Quiz Store', () => {
  it('should save quiz attempt and update XP', async () => {
    const result = await saveQuizAttempt({
      language: 'es',
      difficulty: 'medium',
      score: 12,
      totalQuestions: 15,
      timeSpent: 450,
      answers: []
    });

    expect(result.xpEarned).toBe(100);
    expect(result.accuracy).toBe(80);
  });
});
```

---

## Deployment

### Build for Production

```bash
# Build for iOS
eas build --platform ios

# Build for Android
eas build --platform android

# Build for Web
pnpm build
```

### Environment Setup

1. **Create `.env.production`**
   ```bash
   EXPO_PUBLIC_API_URL=https://api.innovatech-learn.com
   ```

2. **Update app version** in `app.config.ts`

3. **Generate app signing keys** (first time only)
   ```bash
   eas credentials
   ```

### Deployment Steps

1. **Commit and tag release**
   ```bash
   git tag v1.0.0
   git push origin v1.0.0
   ```

2. **Build for platforms**
   ```bash
   eas build --platform ios --auto-submit
   eas build --platform android --auto-submit
   ```

3. **Monitor build status**
   ```bash
   eas build:list
   ```

---

## Troubleshooting

### Common Issues

**Issue: Metro bundler crashes**
```bash
# Clear cache and restart
rm -rf node_modules .expo
pnpm install
pnpm dev
```

**Issue: TypeScript errors**
```bash
# Check TypeScript compilation
pnpm check
```

**Issue: Expo Go app won't load QR code**
- Ensure dev server is running: `pnpm dev`
- Check network connectivity
- Try scanning QR code again
- Restart Expo Go app

**Issue: Audio recording not working**
- Check microphone permissions in app settings
- Ensure device has microphone access
- Test with a different audio app

**Issue: Database connection errors**
```bash
# Check database connection
psql $DATABASE_URL -c "SELECT 1"

# Run migrations
pnpm db:push
```

### Debug Mode

Enable debug logging:

```typescript
// In app/_layout.tsx
import { enableDebugLogging } from '@/lib/utils';

if (__DEV__) {
  enableDebugLogging();
}
```

---

## Contributing

1. Create a feature branch: `git checkout -b feature/my-feature`
2. Make your changes and commit: `git commit -m "Add my feature"`
3. Push to branch: `git push origin feature/my-feature`
4. Submit a pull request

### Code Style

- Use TypeScript for all code
- Follow ESLint rules: `pnpm lint`
- Format code: `pnpm format`
- Write tests for new features

---

## Support & Resources

- **Expo Documentation**: https://docs.expo.dev
- **React Native Docs**: https://reactnative.dev
- **tRPC Documentation**: https://trpc.io
- **Tailwind CSS**: https://tailwindcss.com
- **Project Issues**: GitHub Issues

---

**Last Updated:** April 21, 2026
**Version:** 1.0.0

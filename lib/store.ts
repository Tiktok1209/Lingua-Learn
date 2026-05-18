import AsyncStorage from "@react-native-async-storage/async-storage";

// ─── Types ────────────────────────────────────────────────────────────────────

export type Language = {
  code: string;
  name: string;
  flag: string;
  nativeName: string;
};

export type UserProfile = {
  name: string;
  targetLanguage: string;
  dailyGoalMinutes: number;
  onboardingComplete: boolean;
  createdAt: string;
};

export type LessonProgress = {
  lessonId: string;
  completed: boolean;
  completedAt?: string;
  score?: number;
};

export type VocabCard = {
  id: string;
  word: string;
  translation: string;
  example: string;
  exampleTranslation: string;
  language: string;
  category: string;
  dueDate: string;
  interval: number; // days
  easeFactor: number;
  repetitions: number;
};

export type QuizAttempt = {
  id: string;
  quizId: string;
  score: number;
  total: number;
  completedAt: string;
  language: string;
};

export type DailyActivity = {
  date: string; // YYYY-MM-DD
  xpEarned: number;
  minutesStudied: number;
  lessonsCompleted: number;
  wordsReviewed: number;
};

export type Achievement = {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlockedAt?: string;
};

export type AppState = {
  profile: UserProfile | null;
  lessonProgress: Record<string, LessonProgress>;
  vocabCards: VocabCard[];
  quizAttempts: QuizAttempt[];
  dailyActivity: DailyActivity[];
  achievements: Achievement[];
  totalXP: number;
  streak: number;
  lastStudyDate: string | null;
};

// ─── Storage Keys ─────────────────────────────────────────────────────────────

const KEYS = {
  PROFILE: "ll_profile",
  LESSON_PROGRESS: "ll_lesson_progress",
  VOCAB_CARDS: "ll_vocab_cards",
  QUIZ_ATTEMPTS: "ll_quiz_attempts",
  DAILY_ACTIVITY: "ll_daily_activity",
  ACHIEVEMENTS: "ll_achievements",
  TOTAL_XP: "ll_total_xp",
  STREAK: "ll_streak",
  LAST_STUDY_DATE: "ll_last_study_date",
};

// ─── Helpers ──────────────────────────────────────────────────────────────────

async function get<T>(key: string, fallback: T): Promise<T> {
  try {
    const raw = await AsyncStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

async function set<T>(key: string, value: T): Promise<void> {
  await AsyncStorage.setItem(key, JSON.stringify(value));
}

// ─── Profile ──────────────────────────────────────────────────────────────────

export async function getProfile(): Promise<UserProfile | null> {
  return get<UserProfile | null>(KEYS.PROFILE, null);
}

export async function saveProfile(profile: UserProfile): Promise<void> {
  await set(KEYS.PROFILE, profile);
}

// ─── Lesson Progress ──────────────────────────────────────────────────────────

export async function getLessonProgress(): Promise<Record<string, LessonProgress>> {
  return get(KEYS.LESSON_PROGRESS, {});
}

export async function saveLessonProgress(progress: Record<string, LessonProgress>): Promise<void> {
  await set(KEYS.LESSON_PROGRESS, progress);
}

export async function markLessonComplete(lessonId: string, score?: number): Promise<void> {
  const progress = await getLessonProgress();
  progress[lessonId] = {
    lessonId,
    completed: true,
    completedAt: new Date().toISOString(),
    score,
  };
  await saveLessonProgress(progress);
  await addXP(50);
  await recordActivity({ lessonsCompleted: 1, xpEarned: 50, minutesStudied: 5 });
}

// ─── Vocabulary ───────────────────────────────────────────────────────────────

export async function getVocabCards(): Promise<VocabCard[]> {
  return get(KEYS.VOCAB_CARDS, []);
}

export async function saveVocabCards(cards: VocabCard[]): Promise<void> {
  await set(KEYS.VOCAB_CARDS, cards);
}

export async function updateVocabCard(card: VocabCard): Promise<void> {
  const cards = await getVocabCards();
  const idx = cards.findIndex((c) => c.id === card.id);
  if (idx >= 0) cards[idx] = card;
  else cards.push(card);
  await saveVocabCards(cards);
}

// ─── Quiz Attempts ────────────────────────────────────────────────────────────

export async function getQuizAttempts(): Promise<QuizAttempt[]> {
  return get(KEYS.QUIZ_ATTEMPTS, []);
}

export async function saveQuizAttempt(attempt: QuizAttempt): Promise<void> {
  const attempts = await getQuizAttempts();
  attempts.push(attempt);
  await set(KEYS.QUIZ_ATTEMPTS, attempts);
  await addXP(Math.round((attempt.score / attempt.total) * 30));
  await recordActivity({ xpEarned: Math.round((attempt.score / attempt.total) * 30), minutesStudied: 3 });
}

// ─── XP & Streak ─────────────────────────────────────────────────────────────

export async function getTotalXP(): Promise<number> {
  return get(KEYS.TOTAL_XP, 0);
}

export async function addXP(amount: number): Promise<void> {
  const current = await getTotalXP();
  await set(KEYS.TOTAL_XP, current + amount);
}

export async function getStreak(): Promise<number> {
  return get(KEYS.STREAK, 0);
}

export async function getLastStudyDate(): Promise<string | null> {
  return get<string | null>(KEYS.LAST_STUDY_DATE, null);
}

export async function updateStreak(): Promise<number> {
  const today = new Date().toISOString().split("T")[0];
  const lastDate = await getLastStudyDate();
  let streak = await getStreak();

  if (lastDate === today) return streak;

  const yesterday = new Date(Date.now() - 86400000).toISOString().split("T")[0];
  if (lastDate === yesterday) {
    streak += 1;
  } else if (lastDate !== today) {
    streak = 1;
  }

  await set(KEYS.STREAK, streak);
  await set(KEYS.LAST_STUDY_DATE, today);
  return streak;
}

// ─── Daily Activity ───────────────────────────────────────────────────────────

export async function getDailyActivity(): Promise<DailyActivity[]> {
  return get(KEYS.DAILY_ACTIVITY, []);
}

export async function recordActivity(delta: Partial<DailyActivity>): Promise<void> {
  const today = new Date().toISOString().split("T")[0];
  const activities = await getDailyActivity();
  const idx = activities.findIndex((a) => a.date === today);
  if (idx >= 0) {
    activities[idx].xpEarned += delta.xpEarned ?? 0;
    activities[idx].minutesStudied += delta.minutesStudied ?? 0;
    activities[idx].lessonsCompleted += delta.lessonsCompleted ?? 0;
    activities[idx].wordsReviewed += delta.wordsReviewed ?? 0;
  } else {
    activities.push({
      date: today,
      xpEarned: delta.xpEarned ?? 0,
      minutesStudied: delta.minutesStudied ?? 0,
      lessonsCompleted: delta.lessonsCompleted ?? 0,
      wordsReviewed: delta.wordsReviewed ?? 0,
    });
  }
  await set(KEYS.DAILY_ACTIVITY, activities);
  await updateStreak();
}

// ─── Achievements ─────────────────────────────────────────────────────────────

export async function getAchievements(): Promise<Achievement[]> {
  return get(KEYS.ACHIEVEMENTS, []);
}

export async function unlockAchievement(achievement: Achievement): Promise<void> {
  const achievements = await getAchievements();
  if (!achievements.find((a) => a.id === achievement.id)) {
    achievements.push({ ...achievement, unlockedAt: new Date().toISOString() });
    await set(KEYS.ACHIEVEMENTS, achievements);
  }
}

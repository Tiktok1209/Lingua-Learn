import { describe, it, expect, vi, beforeEach } from "vitest";

// ─── Mock AsyncStorage ────────────────────────────────────────────────────────
const storage: Record<string, string> = {};

vi.mock("@react-native-async-storage/async-storage", () => ({
  default: {
    getItem: vi.fn(async (key: string) => storage[key] ?? null),
    setItem: vi.fn(async (key: string, value: string) => { storage[key] = value; }),
    removeItem: vi.fn(async (key: string) => { delete storage[key]; }),
    clear: vi.fn(async () => { Object.keys(storage).forEach((k) => delete storage[k]); }),
  },
}));

// ─── Tests ────────────────────────────────────────────────────────────────────

describe("Store: Profile", () => {
  beforeEach(() => {
    Object.keys(storage).forEach((k) => delete storage[k]);
  });

  it("returns null when no profile is saved", async () => {
    const { getProfile } = await import("../lib/store");
    const profile = await getProfile();
    expect(profile).toBeNull();
  });

  it("saves and retrieves a profile", async () => {
    const { saveProfile, getProfile } = await import("../lib/store");
    const testProfile = {
      name: "Test User",
      targetLanguage: "es",
      dailyGoalMinutes: 10,
      onboardingComplete: true,
      createdAt: new Date().toISOString(),
    };
    await saveProfile(testProfile);
    const retrieved = await getProfile();
    expect(retrieved).toEqual(testProfile);
  });
});

describe("Store: XP & Streak", () => {
  beforeEach(() => {
    Object.keys(storage).forEach((k) => delete storage[k]);
    vi.resetModules();
  });

  it("starts with 0 XP", async () => {
    const { getTotalXP } = await import("../lib/store");
    const xp = await getTotalXP();
    expect(xp).toBe(0);
  });

  it("adds XP correctly", async () => {
    const { addXP, getTotalXP } = await import("../lib/store");
    await addXP(50);
    await addXP(30);
    const xp = await getTotalXP();
    expect(xp).toBe(80);
  });

  it("starts with 0 streak", async () => {
    const { getStreak } = await import("../lib/store");
    const streak = await getStreak();
    expect(streak).toBe(0);
  });
});

describe("Store: Quiz Attempts", () => {
  beforeEach(() => {
    Object.keys(storage).forEach((k) => delete storage[k]);
    vi.resetModules();
  });

  it("starts with empty quiz attempts", async () => {
    const { getQuizAttempts } = await import("../lib/store");
    const attempts = await getQuizAttempts();
    expect(attempts).toEqual([]);
  });

  it("saves a quiz attempt", async () => {
    const { saveQuizAttempt, getQuizAttempts } = await import("../lib/store");
    const attempt = {
      id: "test-1",
      quizId: "quiz_es",
      score: 8,
      total: 10,
      completedAt: new Date().toISOString(),
      language: "es",
    };
    await saveQuizAttempt(attempt);
    const attempts = await getQuizAttempts();
    expect(attempts.length).toBe(1);
    expect(attempts[0].score).toBe(8);
    expect(attempts[0].total).toBe(10);
  });
});

describe("Store: Lesson Progress", () => {
  beforeEach(() => {
    Object.keys(storage).forEach((k) => delete storage[k]);
    vi.resetModules();
  });

  it("starts with empty lesson progress", async () => {
    const { getLessonProgress } = await import("../lib/store");
    const progress = await getLessonProgress();
    expect(progress).toEqual({});
  });

  it("marks a lesson as complete", async () => {
    const { markLessonComplete, getLessonProgress } = await import("../lib/store");
    await markLessonComplete("es_basics_1", 90);
    const progress = await getLessonProgress();
    expect(progress["es_basics_1"]).toBeDefined();
    expect(progress["es_basics_1"].completed).toBe(true);
    expect(progress["es_basics_1"].score).toBe(90);
  });
});

describe("Content: Languages", () => {
  it("exports 8 languages", async () => {
    const { LANGUAGES } = await import("../lib/content");
    expect(LANGUAGES.length).toBe(8);
  });

  it("each language has required fields", async () => {
    const { LANGUAGES } = await import("../lib/content");
    LANGUAGES.forEach((lang) => {
      expect(lang.code).toBeTruthy();
      expect(lang.name).toBeTruthy();
      expect(lang.flag).toBeTruthy();
      expect(lang.nativeName).toBeTruthy();
    });
  });
});

describe("Content: Lessons", () => {
  it("has Spanish lesson content", async () => {
    const { LESSON_CONTENT } = await import("../lib/content");
    expect(LESSON_CONTENT["es"]).toBeDefined();
    expect(LESSON_CONTENT["es"].length).toBeGreaterThan(0);
  });

  it("each Spanish lesson has required fields", async () => {
    const { LESSON_CONTENT } = await import("../lib/content");
    const categories = LESSON_CONTENT["es"];
    categories.forEach((cat) => {
      expect(cat.id).toBeTruthy();
      expect(cat.title).toBeTruthy();
      cat.lessons.forEach((lesson) => {
        expect(lesson.id).toBeTruthy();
        expect(lesson.title).toBeTruthy();
        expect(lesson.steps.length).toBeGreaterThan(0);
        expect(lesson.xpReward).toBeGreaterThan(0);
      });
    });
  });
});

describe("Content: Quiz Data", () => {
  it("has Spanish quiz questions", async () => {
    const { QUIZ_DATA } = await import("../lib/content");
    expect(QUIZ_DATA["es"]).toBeDefined();
    expect(QUIZ_DATA["es"].length).toBeGreaterThan(0);
  });

  it("each quiz question has required fields", async () => {
    const { QUIZ_DATA } = await import("../lib/content");
    QUIZ_DATA["es"].forEach((q) => {
      expect(q.question).toBeTruthy();
      expect(q.answer).toBeTruthy();
      expect(q.options).toBeDefined();
      expect(q.options!.length).toBeGreaterThanOrEqual(3);
      expect(q.options).toContain(q.answer);
    });
  });
});

describe("Content: Vocabulary Data", () => {
  it("has Spanish vocabulary", async () => {
    const { VOCAB_DATA } = await import("../lib/content");
    expect(VOCAB_DATA["es"]).toBeDefined();
    expect(VOCAB_DATA["es"].length).toBeGreaterThan(0);
  });
});

describe("Content: Speech Phrases", () => {
  it("has Spanish speech phrases", async () => {
    const { SPEECH_PHRASES } = await import("../lib/content");
    expect(SPEECH_PHRASES["es"]).toBeDefined();
    expect(SPEECH_PHRASES["es"].length).toBeGreaterThan(0);
  });
});

import React, { useEffect, useState, useCallback } from "react";
import {
  View,
  Text,
  ScrollView,
  Pressable,
  StyleSheet,
  Platform,
} from "react-native";
import { router, useFocusEffect } from "expo-router";
import * as Haptics from "expo-haptics";
import { ScreenContainer } from "@/components/screen-container";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { useColors } from "@/hooks/use-colors";
import {
  getProfile,
  getTotalXP,
  getStreak,
  getDailyActivity,
  getAchievements,
  getLessonProgress,
  type UserProfile,
  type Achievement,
} from "@/lib/store";
import { LANGUAGES } from "@/lib/content";

const AI_TIPS: Record<string, string[]> = {
  es: [
    "Try listening to Spanish music today — it's a great way to absorb pronunciation naturally.",
    "Practice saying 'Buenos días' every morning to build a habit.",
    "Spanish has two verbs for 'to be': ser (permanent) and estar (temporary). Master this distinction!",
    "Watch a Spanish movie with subtitles to improve listening comprehension.",
    "Try thinking in Spanish for 5 minutes today — even simple thoughts count!",
  ],
  fr: [
    "French nasal vowels are unique — practice 'un, on, an, in' sounds today.",
    "Try writing a short diary entry in French — even 3 sentences helps!",
    "French silent letters are tricky. Focus on words ending in -ent, -es, -s today.",
    "Listen to French radio for 10 minutes to train your ear.",
  ],
  de: [
    "German has three genders: der, die, das. Always learn nouns with their article!",
    "Practice German compound words — they're long but logical!",
    "German word order puts the verb second in main clauses. Keep practicing!",
  ],
  ja: [
    "Practice writing hiragana today — mastering it opens up Japanese reading!",
    "Japanese has three writing systems. Start with hiragana, then katakana.",
    "Japanese politeness levels matter. Practice the -masu form for formal situations.",
  ],
  zh: [
    "Mandarin tones are crucial — the same syllable with different tones means different things!",
    "Practice writing basic characters today — stroke order matters.",
    "Learn measure words (量词) — they're essential for counting in Mandarin.",
  ],
  ar: [
    "Arabic is written right-to-left. Practice reading direction today.",
    "Arabic letters change shape depending on their position in a word.",
    "Focus on the sounds ع (ayn) and غ (ghayn) — they don't exist in English!",
  ],
};

const QUICK_ACTIONS = [
  { id: "lessons", label: "Lessons", icon: "book.fill" as const, color: "#4F46E5", route: "/(tabs)/lessons" },
  { id: "vocab", label: "Vocabulary", icon: "sparkles" as const, color: "#10B981", route: "/vocab/" },
  { id: "speech", label: "Speech", icon: "mic.fill" as const, color: "#F59E0B", route: "/speech/" },
  { id: "quiz", label: "Quiz", icon: "brain.head.profile" as const, color: "#EF4444", route: "/quiz/" },
];

export default function HomeScreen() {
  const colors = useColors();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [totalXP, setTotalXP] = useState(0);
  const [streak, setStreak] = useState(0);
  const [todayXP, setTodayXP] = useState(0);
  const [achievements, setAchievements] = useState<Achievement[]>([]);
  const [lessonsCompleted, setLessonsCompleted] = useState(0);
  const [tip, setTip] = useState("");

  const loadData = useCallback(async () => {
    const [p, xp, s, activity, ach, progress] = await Promise.all([
      getProfile(),
      getTotalXP(),
      getStreak(),
      getDailyActivity(),
      getAchievements(),
      getLessonProgress(),
    ]);
    setProfile(p);
    setTotalXP(xp);
    setStreak(s);
    setLessonsCompleted(Object.values(progress).filter((lp) => lp.completed).length);
    const today = new Date().toISOString().split("T")[0];
    const todayActivity = activity.find((a) => a.date === today);
    setTodayXP(todayActivity?.xpEarned ?? 0);
    setAchievements(ach.slice(-3));

    const lang = p?.targetLanguage ?? "es";
    const tips = AI_TIPS[lang] ?? AI_TIPS["es"];
    setTip(tips[Math.floor(Math.random() * tips.length)]);
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadData();
    }, [loadData])
  );

  const langInfo = LANGUAGES.find((l) => l.code === profile?.targetLanguage);
  const dailyGoal = profile?.dailyGoalMinutes ?? 10;
  const goalXP = dailyGoal * 5;
  const progressPercent = Math.min((todayXP / goalXP) * 100, 100);
  const greeting = (() => {
    const h = new Date().getHours();
    if (h < 12) return "Good morning";
    if (h < 17) return "Good afternoon";
    return "Good evening";
  })();

  return (
    <ScreenContainer>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={[styles.greeting, { color: colors.muted }]}>{greeting} 👋</Text>
            <Text style={[styles.userName, { color: colors.foreground }]}>
              {profile?.name ?? "Learner"}
            </Text>
          </View>
          <View style={[styles.streakBadge, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            <Text style={styles.streakFire}>🔥</Text>
            <Text style={[styles.streakCount, { color: colors.foreground }]}>{streak}</Text>
          </View>
        </View>

        {/* Language Banner */}
        {langInfo && (
          <View style={[styles.languageBanner, { backgroundColor: colors.primary }]}>
            <Text style={styles.languageBannerFlag}>{langInfo.flag}</Text>
            <View style={styles.languageBannerText}>
              <Text style={styles.languageBannerTitle}>Learning {langInfo.name}</Text>
              <Text style={styles.languageBannerSubtitle}>{langInfo.nativeName}</Text>
            </View>
            <View style={styles.xpBadge}>
              <Text style={styles.xpBadgeText}>⚡ {totalXP} XP</Text>
            </View>
          </View>
        )}

        {/* Daily Goal Progress */}
        <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <View style={styles.cardHeader}>
            <Text style={[styles.cardTitle, { color: colors.foreground }]}>Daily Goal</Text>
            <Text style={[styles.cardSubtitle, { color: colors.muted }]}>
              {todayXP} / {goalXP} XP
            </Text>
          </View>
          <View style={[styles.progressBar, { backgroundColor: colors.border }]}>
            <View
              style={[
                styles.progressFill,
                { backgroundColor: colors.primary, width: `${progressPercent}%` },
              ]}
            />
          </View>
          <Text style={[styles.progressLabel, { color: colors.muted }]}>
            {progressPercent >= 100
              ? "🎉 Goal completed today!"
              : `${Math.round(progressPercent)}% of your ${dailyGoal}-minute goal`}
          </Text>
        </View>

        {/* Quick Actions */}
        <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Quick Practice</Text>
        <View style={styles.quickActionsGrid}>
          {QUICK_ACTIONS.map((action) => (
            <Pressable
              key={action.id}
              onPress={() => {
                if (Platform.OS !== "web") Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                const lang = profile?.targetLanguage ?? "es";
                if (action.id === "vocab") router.push(`/vocab/${lang}` as any);
                else if (action.id === "speech") router.push(`/speech/${lang}` as any);
                else if (action.id === "quiz") router.push(`/quiz/${lang}` as any);
                else router.push(action.route as any);
              }}
              style={({ pressed }) => [
                styles.quickActionCard,
                { backgroundColor: action.color, opacity: pressed ? 0.85 : 1 },
              ]}
            >
              <IconSymbol name={action.icon} size={28} color="#fff" />
              <Text style={styles.quickActionLabel}>{action.label}</Text>
            </Pressable>
          ))}
        </View>

        {/* Stats Row */}
        <View style={styles.statsRow}>
          {[
            { label: "Streak", value: `${streak}d`, icon: "🔥" },
            { label: "Lessons", value: String(lessonsCompleted), icon: "📚" },
            { label: "Total XP", value: String(totalXP), icon: "⚡" },
          ].map((stat) => (
            <View
              key={stat.label}
              style={[styles.statCard, { backgroundColor: colors.surface, borderColor: colors.border }]}
            >
              <Text style={styles.statIcon}>{stat.icon}</Text>
              <Text style={[styles.statValue, { color: colors.foreground }]}>{stat.value}</Text>
              <Text style={[styles.statLabel, { color: colors.muted }]}>{stat.label}</Text>
            </View>
          ))}
        </View>

        {/* AI Tip */}
        {tip ? (
          <View style={[styles.tipCard, { backgroundColor: `${colors.primary}15`, borderColor: `${colors.primary}40` }]}>
            <View style={styles.tipHeader}>
              <Text style={styles.tipIcon}>💡</Text>
              <Text style={[styles.tipTitle, { color: colors.primary }]}>AI Tip of the Day</Text>
            </View>
            <Text style={[styles.tipText, { color: colors.foreground }]}>{tip}</Text>
          </View>
        ) : null}

        {/* AI Tutor CTA */}
        <Pressable
          onPress={() => {
            if (Platform.OS !== "web") Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
            router.push("/ai-tutor" as any);
          }}
          style={({ pressed }) => [
            styles.tutorCard,
            { backgroundColor: colors.surface, borderColor: colors.border, opacity: pressed ? 0.85 : 1 },
          ]}
        >
          <Text style={styles.tutorEmoji}>🤖</Text>
          <View style={styles.tutorText}>
            <Text style={[styles.tutorTitle, { color: colors.foreground }]}>Chat with AI Tutor</Text>
            <Text style={[styles.tutorSubtitle, { color: colors.muted }]}>
              Get personalized lessons and grammar help
            </Text>
          </View>
          <IconSymbol name="chevron.right" size={20} color={colors.muted} />
        </Pressable>

        {/* Recent Achievements */}
        {achievements.length > 0 && (
          <>
            <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Recent Achievements</Text>
            <View style={styles.achievementsRow}>
              {achievements.map((ach) => (
                <View
                  key={ach.id}
                  style={[styles.achievementBadge, { backgroundColor: colors.surface, borderColor: colors.border }]}
                >
                  <Text style={styles.achievementIcon}>{ach.icon}</Text>
                  <Text style={[styles.achievementTitle, { color: colors.foreground }]} numberOfLines={1}>
                    {ach.title}
                  </Text>
                </View>
              ))}
            </View>
          </>
        )}
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  scrollContent: {
    padding: 20,
    paddingBottom: 32,
    gap: 16,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  greeting: {
    fontSize: 14,
    fontWeight: "500",
  },
  userName: {
    fontSize: 24,
    fontWeight: "700",
    letterSpacing: -0.5,
  },
  streakBadge: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    gap: 4,
  },
  streakFire: {
    fontSize: 18,
  },
  streakCount: {
    fontSize: 16,
    fontWeight: "700",
  },
  languageBanner: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    borderRadius: 16,
    gap: 12,
  },
  languageBannerFlag: {
    fontSize: 32,
  },
  languageBannerText: {
    flex: 1,
  },
  languageBannerTitle: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
  },
  languageBannerSubtitle: {
    color: "rgba(255,255,255,0.75)",
    fontSize: 13,
    marginTop: 2,
  },
  xpBadge: {
    backgroundColor: "rgba(255,255,255,0.2)",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 20,
  },
  xpBadgeText: {
    color: "#fff",
    fontSize: 13,
    fontWeight: "700",
  },
  card: {
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    gap: 10,
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: "600",
  },
  cardSubtitle: {
    fontSize: 13,
    fontWeight: "500",
  },
  progressBar: {
    height: 8,
    borderRadius: 4,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    borderRadius: 4,
  },
  progressLabel: {
    fontSize: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    letterSpacing: -0.3,
  },
  quickActionsGrid: {
    flexDirection: "row",
    gap: 12,
  },
  quickActionCard: {
    flex: 1,
    aspectRatio: 1,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    padding: 12,
  },
  quickActionLabel: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "700",
    textAlign: "center",
  },
  statsRow: {
    flexDirection: "row",
    gap: 12,
  },
  statCard: {
    flex: 1,
    padding: 12,
    borderRadius: 14,
    borderWidth: 1,
    alignItems: "center",
    gap: 4,
  },
  statIcon: {
    fontSize: 20,
  },
  statValue: {
    fontSize: 18,
    fontWeight: "700",
  },
  statLabel: {
    fontSize: 11,
    fontWeight: "500",
  },
  tipCard: {
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    gap: 8,
  },
  tipHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  tipIcon: {
    fontSize: 18,
  },
  tipTitle: {
    fontSize: 14,
    fontWeight: "700",
  },
  tipText: {
    fontSize: 14,
    lineHeight: 21,
  },
  tutorCard: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    gap: 12,
  },
  tutorEmoji: {
    fontSize: 28,
  },
  tutorText: {
    flex: 1,
  },
  tutorTitle: {
    fontSize: 15,
    fontWeight: "600",
  },
  tutorSubtitle: {
    fontSize: 13,
    marginTop: 2,
  },
  achievementsRow: {
    flexDirection: "row",
    gap: 10,
  },
  achievementBadge: {
    flex: 1,
    padding: 12,
    borderRadius: 14,
    borderWidth: 1,
    alignItems: "center",
    gap: 6,
  },
  achievementIcon: {
    fontSize: 24,
  },
  achievementTitle: {
    fontSize: 11,
    fontWeight: "600",
    textAlign: "center",
  },
});

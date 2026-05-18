import React, { useCallback, useState } from "react";
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Dimensions,
} from "react-native";
import { useFocusEffect } from "expo-router";
import { ScreenContainer } from "@/components/screen-container";
import { useColors } from "@/hooks/use-colors";
import {
  getProfile,
  getLessonProgress,
  getQuizAttempts,
  getDailyActivity,
  getTotalXP,
  getStreak,
  type DailyActivity,
  type QuizAttempt,
} from "@/lib/store";
import { LANGUAGES } from "@/lib/content";

const { width: SCREEN_WIDTH } = Dimensions.get("window");
const CHART_WIDTH = SCREEN_WIDTH - 40;

function WeeklyBar({ day, value, max, color }: { day: string; value: number; max: number; color: string }) {
  const colors = useColors();
  const height = max > 0 ? Math.max(4, (value / max) * 80) : 4;
  return (
    <View style={styles.barItem}>
      <View style={[styles.barBg, { backgroundColor: colors.border }]}>
        <View style={[styles.barFill, { backgroundColor: color, height }]} />
      </View>
      <Text style={[styles.barLabel, { color: colors.muted }]}>{day}</Text>
      {value > 0 && <Text style={[styles.barValue, { color: colors.primary }]}>{value}</Text>}
    </View>
  );
}

export default function ProgressScreen() {
  const colors = useColors();
  const [language, setLanguage] = useState("es");
  const [langName, setLangName] = useState("Spanish");
  const [langFlag, setLangFlag] = useState("🇪🇸");
  const [totalLessons, setTotalLessons] = useState(0);
  const [totalXP, setTotalXP] = useState(0);
  const [streak, setStreak] = useState(0);
  const [quizAttempts, setQuizAttempts] = useState<QuizAttempt[]>([]);
  const [weeklyMinutes, setWeeklyMinutes] = useState<number[]>([0, 0, 0, 0, 0, 0, 0]);
  const [totalMinutes, setTotalMinutes] = useState(0);
  const [avgQuizScore, setAvgQuizScore] = useState(0);
  const [wordsLearned, setWordsLearned] = useState(0);

  useFocusEffect(
    useCallback(() => {
      async function load() {
        const profile = await getProfile();
        const lang = profile?.targetLanguage ?? "es";
        setLanguage(lang);
        const langInfo = LANGUAGES.find((l) => l.code === lang);
        setLangName(langInfo?.name ?? "Spanish");
        setLangFlag(langInfo?.flag ?? "🇪🇸");
        const xp = await getTotalXP();
        setTotalXP(xp);
        const currentStreak = await getStreak();
        setStreak(currentStreak);

        const lessonProgress = await getLessonProgress();
        const completedCount = Object.values(lessonProgress).filter((p) => p.completed).length;
        setTotalLessons(completedCount);

        const attempts = await getQuizAttempts();
        setQuizAttempts(attempts);
        if (attempts.length > 0) {
          const avg = attempts.reduce((sum, a) => sum + (a.score / a.total) * 100, 0) / attempts.length;
          setAvgQuizScore(Math.round(avg));
        }

        const activity = await getDailyActivity();
        const totalMins = activity.reduce((sum: number, a: DailyActivity) => sum + (a.minutesStudied ?? 0), 0);
        setTotalMinutes(totalMins);
        const totalWords = activity.reduce((sum: number, a: DailyActivity) => sum + (a.wordsReviewed ?? 0), 0);
        setWordsLearned(totalWords);

        // Build weekly minutes (last 7 days)
        const now = new Date();
        const weekly = [0, 0, 0, 0, 0, 0, 0];
        activity.forEach((entry: DailyActivity) => {
          const entryDate = new Date(entry.date);
          const diffDays = Math.floor((now.getTime() - entryDate.getTime()) / (1000 * 60 * 60 * 24));
          if (diffDays >= 0 && diffDays < 7) {
            weekly[6 - diffDays] += entry.minutesStudied ?? 0;
          }
        });
        setWeeklyMinutes(weekly);
      }
      load();
    }, [])
  );

  const weekDays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const today = new Date().getDay();
  // Reorder days so today is last
  const orderedDays = weekDays.map((_, i) => weekDays[(today - 6 + i + 7) % 7]);
  const maxMinutes = Math.max(...weeklyMinutes, 1);

  const levelInfo = [
    { min: 0, max: 100, name: "Beginner", color: "#10B981" },
    { min: 100, max: 300, name: "Elementary", color: "#4F46E5" },
    { min: 300, max: 700, name: "Intermediate", color: "#F59E0B" },
    { min: 700, max: 1500, name: "Advanced", color: "#EF4444" },
    { min: 1500, max: Infinity, name: "Expert", color: "#8B5CF6" },
  ];
  const currentLevel = levelInfo.find((l) => totalXP >= l.min && totalXP < l.max) ?? levelInfo[0];
  const levelProgress = currentLevel.max === Infinity
    ? 100
    : Math.round(((totalXP - currentLevel.min) / (currentLevel.max - currentLevel.min)) * 100);

  return (
    <ScreenContainer>
      <View style={styles.header}>
        <Text style={[styles.headerTitle, { color: colors.foreground }]}>Progress</Text>
        <Text style={[styles.headerSubtitle, { color: colors.muted }]}>
          {langFlag} {langName}
        </Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Level card */}
        <View style={[styles.levelCard, { backgroundColor: `${currentLevel.color}10`, borderColor: `${currentLevel.color}30` }]}>
          <View style={styles.levelHeader}>
            <View>
              <Text style={[styles.levelName, { color: currentLevel.color }]}>{currentLevel.name}</Text>
              <Text style={[styles.levelXP, { color: colors.foreground }]}>{totalXP} XP total</Text>
            </View>
            <View style={[styles.levelBadge, { backgroundColor: currentLevel.color }]}>
              <Text style={styles.levelBadgeText}>
                {levelInfo.findIndex((l) => l === currentLevel) + 1}
              </Text>
            </View>
          </View>
          <View style={[styles.levelProgressBg, { backgroundColor: colors.border }]}>
            <View
              style={[styles.levelProgressFill, { backgroundColor: currentLevel.color, width: `${levelProgress}%` }]}
            />
          </View>
          <Text style={[styles.levelProgressText, { color: colors.muted }]}>
            {currentLevel.max === Infinity
              ? "Max level reached!"
              : `${currentLevel.max - totalXP} XP to ${levelInfo[levelInfo.findIndex((l) => l === currentLevel) + 1]?.name ?? "next level"}`}
          </Text>
        </View>

        {/* Stats grid */}
        <View style={styles.statsGrid}>
          {[
            { label: "Streak", value: `${streak}🔥`, color: colors.warning },
            { label: "Lessons", value: String(totalLessons), color: colors.primary },
            { label: "Words", value: String(wordsLearned), color: "#10B981" },
            { label: "Minutes", value: String(totalMinutes), color: "#8B5CF6" },
          ].map((stat) => (
            <View
              key={stat.label}
              style={[styles.statCard, { backgroundColor: colors.surface, borderColor: colors.border }]}
            >
              <Text style={[styles.statValue, { color: stat.color }]}>{stat.value}</Text>
              <Text style={[styles.statLabel, { color: colors.muted }]}>{stat.label}</Text>
            </View>
          ))}
        </View>

        {/* Weekly activity chart */}
        <View style={[styles.chartCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <Text style={[styles.chartTitle, { color: colors.foreground }]}>Weekly Activity</Text>
          <Text style={[styles.chartSubtitle, { color: colors.muted }]}>Minutes studied per day</Text>
          <View style={styles.barsContainer}>
            {orderedDays.map((day, i) => (
              <WeeklyBar
                key={day}
                day={day}
                value={weeklyMinutes[i]}
                max={maxMinutes}
                color={colors.primary}
              />
            ))}
          </View>
        </View>

        {/* Quiz performance */}
        <View style={[styles.quizCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <Text style={[styles.chartTitle, { color: colors.foreground }]}>Quiz Performance</Text>
          {quizAttempts.length === 0 ? (
            <Text style={[styles.emptyText, { color: colors.muted }]}>
              No quizzes taken yet. Complete a quiz to see your performance!
            </Text>
          ) : (
            <>
              <View style={styles.quizStats}>
                <View style={styles.quizStat}>
                  <Text style={[styles.quizStatValue, { color: colors.primary }]}>{quizAttempts.length}</Text>
                  <Text style={[styles.quizStatLabel, { color: colors.muted }]}>Quizzes</Text>
                </View>
                <View style={styles.quizStat}>
                  <Text style={[styles.quizStatValue, { color: colors.success }]}>{avgQuizScore}%</Text>
                  <Text style={[styles.quizStatLabel, { color: colors.muted }]}>Avg Score</Text>
                </View>
                <View style={styles.quizStat}>
                  <Text style={[styles.quizStatValue, { color: colors.warning }]}>
                    {Math.max(...quizAttempts.map((a) => Math.round((a.score / a.total) * 100)))}%
                  </Text>
                  <Text style={[styles.quizStatLabel, { color: colors.muted }]}>Best Score</Text>
                </View>
              </View>

              {/* Recent attempts */}
              <Text style={[styles.recentTitle, { color: colors.foreground }]}>Recent Attempts</Text>
              {quizAttempts.slice(-5).reverse().map((attempt, idx) => {
                const pct = Math.round((attempt.score / attempt.total) * 100);
                const barColor = pct >= 80 ? colors.success : pct >= 60 ? colors.warning : colors.error;
                return (
                  <View key={idx} style={styles.attemptRow}>
                    <View style={styles.attemptInfo}>
                      <Text style={[styles.attemptDate, { color: colors.muted }]}>
                        {new Date(attempt.completedAt).toLocaleDateString()}
                      </Text>
                      <Text style={[styles.attemptScore, { color: colors.foreground }]}>
                        {attempt.score}/{attempt.total}
                      </Text>
                    </View>
                    <View style={[styles.attemptBarBg, { backgroundColor: colors.border }]}>
                      <View style={[styles.attemptBarFill, { backgroundColor: barColor, width: `${pct}%` }]} />
                    </View>
                    <Text style={[styles.attemptPct, { color: barColor }]}>{pct}%</Text>
                  </View>
                );
              })}
            </>
          )}
        </View>

        {/* Achievements */}
        <View style={[styles.achievementsCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <Text style={[styles.chartTitle, { color: colors.foreground }]}>Achievements</Text>
          <View style={styles.achievementsList}>
            {[
              { emoji: "🎯", title: "First Lesson", desc: "Complete your first lesson", unlocked: totalLessons >= 1 },
              { emoji: "📚", title: "Scholar", desc: "Complete 5 lessons", unlocked: totalLessons >= 5 },
              { emoji: "🔥", title: "On Fire", desc: "3-day streak", unlocked: streak >= 3 },
              { emoji: "⚡", title: "XP Hunter", desc: "Earn 100 XP", unlocked: totalXP >= 100 },
              { emoji: "🧠", title: "Vocabulary Master", desc: "Review 50 words", unlocked: wordsLearned >= 50 },
              { emoji: "🏆", title: "Quiz Champion", desc: "Score 90%+ on a quiz", unlocked: quizAttempts.some((a) => (a.score / a.total) >= 0.9) },
            ].map((ach) => (
              <View
                key={ach.title}
                style={[
                  styles.achievementItem,
                  {
                    backgroundColor: ach.unlocked ? `${colors.primary}10` : colors.background,
                    borderColor: ach.unlocked ? `${colors.primary}30` : colors.border,
                    opacity: ach.unlocked ? 1 : 0.5,
                  },
                ]}
              >
                <Text style={[styles.achievementEmoji, { opacity: ach.unlocked ? 1 : 0.4 }]}>{ach.emoji}</Text>
                <View style={styles.achievementInfo}>
                  <Text style={[styles.achievementTitle, { color: colors.foreground }]}>{ach.title}</Text>
                  <Text style={[styles.achievementDesc, { color: colors.muted }]}>{ach.desc}</Text>
                </View>
                {ach.unlocked && <Text style={styles.achievementCheck}>✓</Text>}
              </View>
            ))}
          </View>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  header: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 12,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: "700",
    letterSpacing: -0.5,
  },
  headerSubtitle: {
    fontSize: 14,
    marginTop: 2,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 40,
    gap: 16,
  },
  levelCard: {
    padding: 20,
    borderRadius: 20,
    borderWidth: 1,
    gap: 12,
  },
  levelHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  levelName: {
    fontSize: 20,
    fontWeight: "800",
  },
  levelXP: {
    fontSize: 14,
    fontWeight: "500",
    marginTop: 2,
  },
  levelBadge: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: "center",
    justifyContent: "center",
  },
  levelBadgeText: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "800",
  },
  levelProgressBg: {
    height: 10,
    borderRadius: 5,
    overflow: "hidden",
  },
  levelProgressFill: {
    height: "100%",
    borderRadius: 5,
  },
  levelProgressText: {
    fontSize: 12,
  },
  statsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
  },
  statCard: {
    flex: 1,
    minWidth: "44%",
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    alignItems: "center",
    gap: 4,
  },
  statValue: {
    fontSize: 24,
    fontWeight: "800",
  },
  statLabel: {
    fontSize: 12,
    fontWeight: "500",
  },
  chartCard: {
    padding: 20,
    borderRadius: 20,
    borderWidth: 1,
    gap: 12,
  },
  chartTitle: {
    fontSize: 17,
    fontWeight: "700",
  },
  chartSubtitle: {
    fontSize: 13,
    marginTop: -8,
  },
  barsContainer: {
    flexDirection: "row",
    alignItems: "flex-end",
    justifyContent: "space-between",
    height: 110,
    paddingTop: 16,
  },
  barItem: {
    flex: 1,
    alignItems: "center",
    gap: 4,
  },
  barBg: {
    width: 28,
    height: 80,
    borderRadius: 6,
    justifyContent: "flex-end",
    overflow: "hidden",
  },
  barFill: {
    width: "100%",
    borderRadius: 6,
  },
  barLabel: {
    fontSize: 10,
    fontWeight: "500",
  },
  barValue: {
    fontSize: 9,
    fontWeight: "700",
  },
  quizCard: {
    padding: 20,
    borderRadius: 20,
    borderWidth: 1,
    gap: 12,
  },
  emptyText: {
    fontSize: 14,
    lineHeight: 20,
  },
  quizStats: {
    flexDirection: "row",
    justifyContent: "space-around",
  },
  quizStat: {
    alignItems: "center",
    gap: 4,
  },
  quizStatValue: {
    fontSize: 24,
    fontWeight: "800",
  },
  quizStatLabel: {
    fontSize: 12,
  },
  recentTitle: {
    fontSize: 14,
    fontWeight: "600",
  },
  attemptRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  attemptInfo: {
    width: 80,
  },
  attemptDate: {
    fontSize: 10,
  },
  attemptScore: {
    fontSize: 12,
    fontWeight: "600",
  },
  attemptBarBg: {
    flex: 1,
    height: 8,
    borderRadius: 4,
    overflow: "hidden",
  },
  attemptBarFill: {
    height: "100%",
    borderRadius: 4,
  },
  attemptPct: {
    fontSize: 12,
    fontWeight: "700",
    minWidth: 36,
    textAlign: "right",
  },
  achievementsCard: {
    padding: 20,
    borderRadius: 20,
    borderWidth: 1,
    gap: 12,
  },
  achievementsList: {
    gap: 8,
  },
  achievementItem: {
    flexDirection: "row",
    alignItems: "center",
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    gap: 12,
  },
  achievementEmoji: {
    fontSize: 24,
  },
  achievementInfo: {
    flex: 1,
  },
  achievementTitle: {
    fontSize: 14,
    fontWeight: "600",
  },
  achievementDesc: {
    fontSize: 12,
    marginTop: 2,
  },
  achievementCheck: {
    fontSize: 16,
    color: "#4F46E5",
    fontWeight: "700",
  },
});

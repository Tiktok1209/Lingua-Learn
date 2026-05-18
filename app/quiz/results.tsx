import React, { useEffect, useRef } from "react";
import {
  View,
  Text,
  ScrollView,
  Pressable,
  StyleSheet,
  Platform,
  Animated,
} from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import * as Haptics from "expo-haptics";
import { ScreenContainer } from "@/components/screen-container";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { useColors } from "@/hooks/use-colors";
import { LANGUAGES } from "@/lib/content";

type AnswerRecord = {
  question: string;
  answer: string;
  selected: string | null;
  correct: boolean;
  explanation: string;
};

function getGrade(percent: number): { grade: string; color: string; emoji: string; message: string } {
  if (percent >= 90) return { grade: "A+", color: "#10B981", emoji: "🏆", message: "Outstanding!" };
  if (percent >= 80) return { grade: "A", color: "#10B981", emoji: "🌟", message: "Excellent work!" };
  if (percent >= 70) return { grade: "B", color: "#4F46E5", emoji: "👍", message: "Great job!" };
  if (percent >= 60) return { grade: "C", color: "#F59E0B", emoji: "📚", message: "Good effort!" };
  if (percent >= 50) return { grade: "D", color: "#F59E0B", emoji: "💪", message: "Keep practicing!" };
  return { grade: "F", color: "#EF4444", emoji: "🔄", message: "Try again!" };
}

export default function QuizResultsScreen() {
  const colors = useColors();
  const params = useLocalSearchParams<{
    score: string;
    total: string;
    language: string;
    answersJson: string;
  }>();

  const score = parseInt(params.score ?? "0");
  const total = parseInt(params.total ?? "10");
  const lang = params.language ?? "es";
  const langInfo = LANGUAGES.find((l) => l.code === lang);

  let answers: AnswerRecord[] = [];
  try {
    answers = JSON.parse(params.answersJson ?? "[]");
  } catch {}

  const percent = total > 0 ? Math.round((score / total) * 100) : 0;
  const { grade, color: gradeColor, emoji, message } = getGrade(percent);
  const xpEarned = Math.round((score / total) * 30);

  const scoreAnim = useRef(new Animated.Value(0)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (Platform.OS !== "web") {
      if (percent >= 70) Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      else Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
    }
    Animated.parallel([
      Animated.spring(scoreAnim, { toValue: 1, friction: 6, tension: 40, useNativeDriver: true }),
      Animated.timing(fadeAnim, { toValue: 1, duration: 600, useNativeDriver: true }),
    ]).start();
  }, []);

  return (
    <ScreenContainer>
      {/* Header */}
      <View style={[styles.header, { borderBottomColor: colors.border }]}>
        <Pressable onPress={() => router.replace("/(tabs)" as any)} style={({ pressed }) => ({ opacity: pressed ? 0.6 : 1 })}>
          <IconSymbol name="xmark" size={22} color={colors.foreground} />
        </Pressable>
        <Text style={[styles.headerTitle, { color: colors.foreground }]}>Quiz Results</Text>
        <View style={{ width: 22 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Score card */}
        <Animated.View
          style={[
            styles.scoreCard,
            { backgroundColor: `${gradeColor}10`, borderColor: `${gradeColor}30` },
            { transform: [{ scale: scoreAnim.interpolate({ inputRange: [0, 1], outputRange: [0.8, 1] }) }], opacity: scoreAnim },
          ]}
        >
          <Text style={styles.scoreEmoji}>{emoji}</Text>
          <Text style={[styles.gradeText, { color: gradeColor }]}>{grade}</Text>
          <Text style={[styles.scorePercent, { color: colors.foreground }]}>{percent}%</Text>
          <Text style={[styles.scoreMessage, { color: colors.muted }]}>{message}</Text>
          <Text style={[styles.scoreFraction, { color: colors.foreground }]}>
            {score} / {total} correct
          </Text>
          <View style={[styles.xpBadge, { backgroundColor: `${colors.primary}15` }]}>
            <Text style={[styles.xpText, { color: colors.primary }]}>+{xpEarned} XP earned ⚡</Text>
          </View>
        </Animated.View>

        {/* Stats row */}
        <Animated.View style={[styles.statsRow, { opacity: fadeAnim }]}>
          {[
            { label: "Correct", value: score, color: colors.success, icon: "✅" },
            { label: "Wrong", value: total - score, color: colors.error, icon: "❌" },
            { label: "Accuracy", value: `${percent}%`, color: colors.primary, icon: "🎯" },
          ].map((stat) => (
            <View
              key={stat.label}
              style={[styles.statCard, { backgroundColor: colors.surface, borderColor: colors.border }]}
            >
              <Text style={styles.statIcon}>{stat.icon}</Text>
              <Text style={[styles.statValue, { color: stat.color }]}>{stat.value}</Text>
              <Text style={[styles.statLabel, { color: colors.muted }]}>{stat.label}</Text>
            </View>
          ))}
        </Animated.View>

        {/* Answer review */}
        <Animated.View style={{ opacity: fadeAnim }}>
          <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Answer Review</Text>
          <View style={styles.answerList}>
            {answers.map((answer, idx) => (
              <View
                key={idx}
                style={[
                  styles.answerCard,
                  {
                    backgroundColor: colors.surface,
                    borderColor: answer.correct ? `${colors.success}40` : `${colors.error}40`,
                    borderLeftColor: answer.correct ? colors.success : colors.error,
                    borderLeftWidth: 4,
                  },
                ]}
              >
                <View style={styles.answerHeader}>
                  <Text style={styles.answerEmoji}>{answer.correct ? "✅" : "❌"}</Text>
                  <Text style={[styles.answerQuestion, { color: colors.foreground }]} numberOfLines={2}>
                    {answer.question}
                  </Text>
                </View>
                {!answer.correct && (
                  <View style={styles.answerDetails}>
                    {answer.selected && (
                      <Text style={[styles.answerWrong, { color: colors.error }]}>
                        Your answer: {answer.selected}
                      </Text>
                    )}
                    <Text style={[styles.answerCorrect, { color: colors.success }]}>
                      Correct: {answer.answer}
                    </Text>
                  </View>
                )}
                <Text style={[styles.answerExplanation, { color: colors.muted }]}>
                  {answer.explanation}
                </Text>
              </View>
            ))}
          </View>
        </Animated.View>

        {/* Action buttons */}
        <View style={styles.actionButtons}>
          <Pressable
            onPress={() => {
              if (Platform.OS !== "web") Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
              router.replace(`/quiz/${lang}` as any);
            }}
            style={[styles.retryButton, { borderColor: colors.border }]}
          >
            <IconSymbol name="arrow.clockwise" size={16} color={colors.foreground} />
            <Text style={[styles.retryButtonText, { color: colors.foreground }]}>Try Again</Text>
          </Pressable>
          <Pressable
            onPress={() => {
              if (Platform.OS !== "web") Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
              router.replace("/(tabs)" as any);
            }}
            style={[styles.homeButton, { backgroundColor: colors.primary }]}
          >
            <Text style={styles.homeButtonText}>Back to Home</Text>
          </Pressable>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 0.5,
  },
  headerTitle: {
    fontSize: 17,
    fontWeight: "700",
  },
  scrollContent: {
    padding: 20,
    gap: 20,
    paddingBottom: 40,
  },
  scoreCard: {
    padding: 28,
    borderRadius: 24,
    borderWidth: 1,
    alignItems: "center",
    gap: 8,
  },
  scoreEmoji: {
    fontSize: 56,
  },
  gradeText: {
    fontSize: 48,
    fontWeight: "800",
    letterSpacing: -1,
  },
  scorePercent: {
    fontSize: 22,
    fontWeight: "700",
  },
  scoreMessage: {
    fontSize: 16,
  },
  scoreFraction: {
    fontSize: 15,
    fontWeight: "600",
  },
  xpBadge: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginTop: 4,
  },
  xpText: {
    fontSize: 14,
    fontWeight: "700",
  },
  statsRow: {
    flexDirection: "row",
    gap: 12,
  },
  statCard: {
    flex: 1,
    padding: 14,
    borderRadius: 14,
    borderWidth: 1,
    alignItems: "center",
    gap: 4,
  },
  statIcon: {
    fontSize: 20,
  },
  statValue: {
    fontSize: 20,
    fontWeight: "800",
  },
  statLabel: {
    fontSize: 11,
    fontWeight: "500",
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 4,
  },
  answerList: {
    gap: 10,
  },
  answerCard: {
    padding: 14,
    borderRadius: 14,
    borderWidth: 1,
    gap: 8,
  },
  answerHeader: {
    flexDirection: "row",
    gap: 8,
    alignItems: "flex-start",
  },
  answerEmoji: {
    fontSize: 16,
    marginTop: 2,
  },
  answerQuestion: {
    flex: 1,
    fontSize: 14,
    fontWeight: "600",
    lineHeight: 20,
  },
  answerDetails: {
    gap: 4,
    paddingLeft: 24,
  },
  answerWrong: {
    fontSize: 13,
    fontWeight: "500",
  },
  answerCorrect: {
    fontSize: 13,
    fontWeight: "600",
  },
  answerExplanation: {
    fontSize: 12,
    lineHeight: 18,
    paddingLeft: 24,
  },
  actionButtons: {
    flexDirection: "row",
    gap: 12,
  },
  retryButton: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    paddingVertical: 14,
    borderRadius: 14,
    borderWidth: 1.5,
  },
  retryButtonText: {
    fontSize: 15,
    fontWeight: "600",
  },
  homeButton: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 14,
    borderRadius: 14,
  },
  homeButtonText: {
    color: "#fff",
    fontSize: 15,
    fontWeight: "700",
  },
});

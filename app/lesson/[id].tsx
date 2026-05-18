import React, { useEffect, useState } from "react";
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
import { markLessonComplete, getLessonProgress } from "@/lib/store";
import { LESSON_CONTENT, type Lesson } from "@/lib/content";

const STEP_COLORS = {
  phrase: "#4F46E5",
  grammar: "#10B981",
  example: "#F59E0B",
  tip: "#8B5CF6",
};

const STEP_ICONS: Record<string, string> = {
  phrase: "💬",
  grammar: "📖",
  example: "✏️",
  tip: "💡",
};

export default function LessonDetailScreen() {
  const colors = useColors();
  const { id } = useLocalSearchParams<{ id: string }>();
  const [lesson, setLesson] = useState<Lesson | null>(null);
  const [currentStep, setCurrentStep] = useState(0);
  const [completed, setCompleted] = useState(false);
  const [alreadyDone, setAlreadyDone] = useState(false);
  const [xpAnim] = useState(new Animated.Value(0));
  const [showXP, setShowXP] = useState(false);

  useEffect(() => {
    // Find lesson across all languages and categories
    for (const langCats of Object.values(LESSON_CONTENT)) {
      for (const cat of langCats) {
        const found = cat.lessons.find((l) => l.id === id);
        if (found) {
          setLesson(found);
          break;
        }
      }
    }
    getLessonProgress().then((progress) => {
      if (progress[id as string]?.completed) setAlreadyDone(true);
    });
  }, [id]);

  async function handleComplete() {
    if (!lesson) return;
    if (Platform.OS !== "web") Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    await markLessonComplete(lesson.id);
    setCompleted(true);
    setShowXP(true);
    Animated.sequence([
      Animated.timing(xpAnim, { toValue: 1, duration: 400, useNativeDriver: true }),
      Animated.delay(1500),
      Animated.timing(xpAnim, { toValue: 0, duration: 300, useNativeDriver: true }),
    ]).start();
  }

  if (!lesson) {
    return (
      <ScreenContainer>
        <View style={styles.center}>
          <Text style={[styles.loadingText, { color: colors.muted }]}>Loading lesson...</Text>
        </View>
      </ScreenContainer>
    );
  }

  const totalSteps = lesson.steps.length;
  const progress = ((currentStep + 1) / totalSteps) * 100;

  const difficultyColor =
    lesson.difficulty === "beginner"
      ? colors.success
      : lesson.difficulty === "intermediate"
      ? colors.warning
      : colors.error;

  return (
    <ScreenContainer>
      {/* Header */}
      <View style={[styles.header, { borderBottomColor: colors.border }]}>
        <Pressable
          onPress={() => router.back()}
          style={({ pressed }) => [styles.backButton, { opacity: pressed ? 0.6 : 1 }]}
        >
          <IconSymbol name="arrow.left" size={22} color={colors.foreground} />
        </Pressable>
        <View style={styles.headerCenter}>
          <Text style={[styles.headerTitle, { color: colors.foreground }]} numberOfLines={1}>
            {lesson.title}
          </Text>
          <View style={styles.headerMeta}>
            <View style={[styles.difficultyBadge, { backgroundColor: `${difficultyColor}20` }]}>
              <Text style={[styles.difficultyText, { color: difficultyColor }]}>
                {lesson.difficulty}
              </Text>
            </View>
            <Text style={[styles.metaText, { color: colors.muted }]}>
              {lesson.estimatedMinutes} min · ⚡{lesson.xpReward} XP
            </Text>
          </View>
        </View>
        <View style={styles.stepCounter}>
          <Text style={[styles.stepCountText, { color: colors.muted }]}>
            {currentStep + 1}/{totalSteps}
          </Text>
        </View>
      </View>

      {/* Progress bar */}
      <View style={[styles.progressBar, { backgroundColor: colors.border }]}>
        <View style={[styles.progressFill, { backgroundColor: colors.primary, width: `${progress}%` }]} />
      </View>

      {/* Step content */}
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {lesson.steps.map((step, idx) => {
          const isActive = idx === currentStep;
          const isPast = idx < currentStep;
          const stepColor = STEP_COLORS[step.type] ?? colors.primary;

          return (
            <View
              key={idx}
              style={[
                styles.stepCard,
                {
                  backgroundColor: colors.surface,
                  borderColor: isActive ? stepColor : colors.border,
                  borderWidth: isActive ? 2 : 1,
                  opacity: isPast ? 0.6 : isActive ? 1 : 0.4,
                },
              ]}
            >
              <View style={styles.stepHeader}>
                <View style={[styles.stepIconBadge, { backgroundColor: `${stepColor}20` }]}>
                  <Text style={styles.stepEmoji}>{STEP_ICONS[step.type]}</Text>
                </View>
                <Text style={[styles.stepType, { color: stepColor }]}>
                  {step.type.charAt(0).toUpperCase() + step.type.slice(1)}
                </Text>
                {isPast && <Text style={styles.doneCheck}>✓</Text>}
              </View>

              <Text style={[styles.stepContent, { color: colors.foreground }]}>
                {step.content}
              </Text>

              {step.translation && (
                <Text style={[styles.stepTranslation, { color: colors.muted }]}>
                  {step.translation}
                </Text>
              )}

              {step.note && (
                <View style={[styles.noteBox, { backgroundColor: `${stepColor}10`, borderColor: `${stepColor}30` }]}>
                  <Text style={[styles.noteText, { color: stepColor }]}>{step.note}</Text>
                </View>
              )}
            </View>
          );
        })}
      </ScrollView>

      {/* XP popup */}
      {showXP && (
        <Animated.View
          style={[
            styles.xpPopup,
            {
              backgroundColor: colors.success,
              opacity: xpAnim,
              transform: [{ scale: xpAnim.interpolate({ inputRange: [0, 0.5, 1], outputRange: [0.8, 1.1, 1] }) }],
            },
          ]}
        >
          <Text style={styles.xpPopupText}>+{lesson.xpReward} XP 🎉</Text>
        </Animated.View>
      )}

      {/* Navigation buttons */}
      <View style={[styles.footer, { borderTopColor: colors.border }]}>
        {currentStep > 0 && (
          <Pressable
            onPress={() => setCurrentStep((s) => s - 1)}
            style={[styles.navButton, { backgroundColor: colors.surface, borderColor: colors.border }]}
          >
            <IconSymbol name="arrow.left" size={18} color={colors.foreground} />
            <Text style={[styles.navButtonText, { color: colors.foreground }]}>Back</Text>
          </Pressable>
        )}

        {currentStep < totalSteps - 1 ? (
          <Pressable
            onPress={() => {
              if (Platform.OS !== "web") Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
              setCurrentStep((s) => s + 1);
            }}
            style={[styles.primaryButton, { backgroundColor: colors.primary, flex: currentStep > 0 ? 1 : undefined }]}
          >
            <Text style={styles.primaryButtonText}>Next</Text>
            <IconSymbol name="arrow.right" size={18} color="#fff" />
          </Pressable>
        ) : (
          <Pressable
            onPress={completed || alreadyDone ? () => router.back() : handleComplete}
            style={[
              styles.primaryButton,
              {
                backgroundColor: completed || alreadyDone ? colors.success : colors.primary,
                flex: currentStep > 0 ? 1 : undefined,
              },
            ]}
          >
            <Text style={styles.primaryButtonText}>
              {completed || alreadyDone ? "✓ Completed!" : "Complete Lesson"}
            </Text>
          </Pressable>
        )}
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  loadingText: {
    fontSize: 16,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 0.5,
    gap: 12,
  },
  backButton: {
    padding: 4,
  },
  headerCenter: {
    flex: 1,
    gap: 4,
  },
  headerTitle: {
    fontSize: 17,
    fontWeight: "700",
  },
  headerMeta: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  difficultyBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
  },
  difficultyText: {
    fontSize: 11,
    fontWeight: "700",
    textTransform: "capitalize",
  },
  metaText: {
    fontSize: 12,
  },
  stepCounter: {
    alignItems: "center",
  },
  stepCountText: {
    fontSize: 13,
    fontWeight: "600",
  },
  progressBar: {
    height: 4,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
  },
  scrollContent: {
    padding: 20,
    gap: 12,
    paddingBottom: 32,
  },
  stepCard: {
    padding: 16,
    borderRadius: 16,
    gap: 10,
  },
  stepHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  stepIconBadge: {
    width: 32,
    height: 32,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  stepEmoji: {
    fontSize: 16,
  },
  stepType: {
    fontSize: 12,
    fontWeight: "700",
    flex: 1,
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  doneCheck: {
    fontSize: 16,
    color: "#10B981",
    fontWeight: "700",
  },
  stepContent: {
    fontSize: 20,
    fontWeight: "600",
    lineHeight: 28,
  },
  stepTranslation: {
    fontSize: 16,
    lineHeight: 22,
    fontStyle: "italic",
  },
  noteBox: {
    padding: 10,
    borderRadius: 10,
    borderWidth: 1,
  },
  noteText: {
    fontSize: 13,
    lineHeight: 19,
  },
  xpPopup: {
    position: "absolute",
    top: "40%",
    alignSelf: "center",
    paddingHorizontal: 24,
    paddingVertical: 14,
    borderRadius: 30,
    zIndex: 100,
  },
  xpPopupText: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "800",
  },
  footer: {
    flexDirection: "row",
    gap: 12,
    padding: 16,
    borderTopWidth: 0.5,
  },
  navButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderRadius: 14,
    borderWidth: 1,
  },
  navButtonText: {
    fontSize: 15,
    fontWeight: "600",
  },
  primaryButton: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingVertical: 14,
    borderRadius: 14,
  },
  primaryButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
  },
});

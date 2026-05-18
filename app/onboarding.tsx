import React, { useState, useRef } from "react";
import {
  View,
  Text,
  ScrollView,
  Pressable,
  Dimensions,
  StyleSheet,
  Platform,
} from "react-native";
import { router } from "expo-router";
import * as Haptics from "expo-haptics";
import { saveProfile } from "@/lib/store";
import { LANGUAGES } from "@/lib/content";
import { useColors } from "@/hooks/use-colors";
import { ScreenContainer } from "@/components/screen-container";

const { width: SCREEN_WIDTH } = Dimensions.get("window");

const SLIDES = [
  {
    id: 0,
    emoji: "🌍",
    title: "Speak the World",
    subtitle:
      "Learn any language with interactive lessons, AI-powered speech practice, and personalized learning paths.",
  },
  {
    id: 1,
    emoji: "🤖",
    title: "AI-Powered Learning",
    subtitle:
      "Our AI adapts to your progress, identifies your weak spots, and creates personalized lessons just for you.",
  },
  {
    id: 2,
    emoji: "🏆",
    title: "Stay Motivated",
    subtitle:
      "Build daily streaks, earn XP, unlock achievements, and track your progress with beautiful charts.",
  },
];

const DAILY_GOALS = [
  { minutes: 5, label: "Casual", description: "5 min / day", emoji: "🌱" },
  { minutes: 10, label: "Regular", description: "10 min / day", emoji: "📚" },
  { minutes: 15, label: "Serious", description: "15 min / day", emoji: "🎯" },
  { minutes: 20, label: "Intensive", description: "20 min / day", emoji: "🚀" },
];

export default function OnboardingScreen() {
  const colors = useColors();
  const [step, setStep] = useState<"slides" | "language" | "goal">("slides");
  const [slideIndex, setSlideIndex] = useState(0);
  const [selectedLanguage, setSelectedLanguage] = useState<string | null>(null);
  const [selectedGoal, setSelectedGoal] = useState<number>(10);
  const scrollRef = useRef<ScrollView>(null);

  function goToSlide(idx: number) {
    scrollRef.current?.scrollTo({ x: idx * SCREEN_WIDTH, animated: true });
    setSlideIndex(idx);
  }

  function handleSlideNext() {
    if (slideIndex < SLIDES.length - 1) {
      goToSlide(slideIndex + 1);
    } else {
      setStep("language");
    }
    if (Platform.OS !== "web") Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  }

  async function handleFinish() {
    if (!selectedLanguage) return;
    if (Platform.OS !== "web") Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    await saveProfile({
      name: "Learner",
      targetLanguage: selectedLanguage,
      dailyGoalMinutes: selectedGoal,
      onboardingComplete: true,
      createdAt: new Date().toISOString(),
    });
    router.replace("/(tabs)");
  }

  if (step === "language") {
    return (
      <ScreenContainer edges={["top", "bottom", "left", "right"]}>
        <View style={styles.stepContainer}>
          <Text style={[styles.stepTitle, { color: colors.foreground }]}>
            What language do you want to learn?
          </Text>
          <Text style={[styles.stepSubtitle, { color: colors.muted }]}>
            Choose your target language to get started
          </Text>
          <ScrollView
            contentContainerStyle={styles.languageGrid}
            showsVerticalScrollIndicator={false}
          >
            {LANGUAGES.map((lang) => {
              const isSelected = selectedLanguage === lang.code;
              return (
                <Pressable
                  key={lang.code}
                  onPress={() => {
                    setSelectedLanguage(lang.code);
                    if (Platform.OS !== "web") Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                  }}
                  style={[
                    styles.languageCard,
                    {
                      backgroundColor: isSelected ? colors.primary : colors.surface,
                      borderColor: isSelected ? colors.primary : colors.border,
                    },
                  ]}
                >
                  <Text style={styles.languageFlag}>{lang.flag}</Text>
                  <Text
                    style={[
                      styles.languageName,
                      { color: isSelected ? "#fff" : colors.foreground },
                    ]}
                  >
                    {lang.name}
                  </Text>
                  <Text
                    style={[
                      styles.languageNative,
                      { color: isSelected ? "rgba(255,255,255,0.8)" : colors.muted },
                    ]}
                  >
                    {lang.nativeName}
                  </Text>
                </Pressable>
              );
            })}
          </ScrollView>
          <Pressable
            onPress={() => selectedLanguage && setStep("goal")}
            style={[
              styles.primaryButton,
              {
                backgroundColor: selectedLanguage ? colors.primary : colors.border,
              },
            ]}
          >
            <Text style={styles.primaryButtonText}>Continue</Text>
          </Pressable>
        </View>
      </ScreenContainer>
    );
  }

  if (step === "goal") {
    return (
      <ScreenContainer edges={["top", "bottom", "left", "right"]}>
        <View style={styles.stepContainer}>
          <Text style={[styles.stepTitle, { color: colors.foreground }]}>
            Set your daily goal
          </Text>
          <Text style={[styles.stepSubtitle, { color: colors.muted }]}>
            Consistency is the key to language learning
          </Text>
          <View style={styles.goalList}>
            {DAILY_GOALS.map((goal) => {
              const isSelected = selectedGoal === goal.minutes;
              return (
                <Pressable
                  key={goal.minutes}
                  onPress={() => {
                    setSelectedGoal(goal.minutes);
                    if (Platform.OS !== "web") Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                  }}
                  style={[
                    styles.goalCard,
                    {
                      backgroundColor: isSelected ? colors.primary : colors.surface,
                      borderColor: isSelected ? colors.primary : colors.border,
                    },
                  ]}
                >
                  <Text style={styles.goalEmoji}>{goal.emoji}</Text>
                  <View style={styles.goalTextContainer}>
                    <Text
                      style={[
                        styles.goalLabel,
                        { color: isSelected ? "#fff" : colors.foreground },
                      ]}
                    >
                      {goal.label}
                    </Text>
                    <Text
                      style={[
                        styles.goalDescription,
                        { color: isSelected ? "rgba(255,255,255,0.8)" : colors.muted },
                      ]}
                    >
                      {goal.description}
                    </Text>
                  </View>
                  {isSelected && (
                    <Text style={styles.checkmark}>✓</Text>
                  )}
                </Pressable>
              );
            })}
          </View>
          <Pressable
            onPress={handleFinish}
            style={[styles.primaryButton, { backgroundColor: colors.primary }]}
          >
            <Text style={styles.primaryButtonText}>Start Learning! 🚀</Text>
          </Pressable>
        </View>
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer
      edges={["top", "bottom", "left", "right"]}
      containerClassName="bg-background"
    >
      <View style={styles.slidesContainer}>
        <ScrollView
          ref={scrollRef}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          scrollEnabled={false}
          style={styles.slideScroll}
        >
          {SLIDES.map((slide) => (
            <View key={slide.id} style={[styles.slide, { width: SCREEN_WIDTH }]}>
              <Text style={styles.slideEmoji}>{slide.emoji}</Text>
              <Text style={[styles.slideTitle, { color: colors.foreground }]}>
                {slide.title}
              </Text>
              <Text style={[styles.slideSubtitle, { color: colors.muted }]}>
                {slide.subtitle}
              </Text>
            </View>
          ))}
        </ScrollView>

        {/* Dots */}
        <View style={styles.dotsContainer}>
          {SLIDES.map((_, idx) => (
            <View
              key={idx}
              style={[
                styles.dot,
                {
                  backgroundColor:
                    idx === slideIndex ? colors.primary : colors.border,
                  width: idx === slideIndex ? 24 : 8,
                },
              ]}
            />
          ))}
        </View>

        <Pressable
          onPress={handleSlideNext}
          style={[styles.primaryButton, { backgroundColor: colors.primary }]}
        >
          <Text style={styles.primaryButtonText}>
            {slideIndex === SLIDES.length - 1 ? "Get Started" : "Next"}
          </Text>
        </Pressable>

        {slideIndex < SLIDES.length - 1 && (
          <Pressable
            onPress={() => setStep("language")}
            style={styles.skipButton}
          >
            <Text style={[styles.skipText, { color: colors.muted }]}>Skip</Text>
          </Pressable>
        )}
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  slidesContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingBottom: 40,
  },
  slideScroll: {
    flex: 1,
  },
  slide: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 32,
  },
  slideEmoji: {
    fontSize: 80,
    marginBottom: 32,
  },
  slideTitle: {
    fontSize: 30,
    fontWeight: "700",
    textAlign: "center",
    marginBottom: 16,
    letterSpacing: -0.5,
  },
  slideSubtitle: {
    fontSize: 16,
    textAlign: "center",
    lineHeight: 24,
  },
  dotsContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginBottom: 32,
  },
  dot: {
    height: 8,
    borderRadius: 4,
  },
  primaryButton: {
    paddingHorizontal: 48,
    paddingVertical: 16,
    borderRadius: 100,
    marginHorizontal: 24,
    alignSelf: "stretch",
    alignItems: "center",
    marginBottom: 12,
  },
  primaryButtonText: {
    color: "#fff",
    fontSize: 17,
    fontWeight: "700",
  },
  skipButton: {
    paddingVertical: 8,
  },
  skipText: {
    fontSize: 15,
  },
  stepContainer: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 24,
    paddingBottom: 24,
  },
  stepTitle: {
    fontSize: 26,
    fontWeight: "700",
    marginBottom: 8,
    letterSpacing: -0.5,
  },
  stepSubtitle: {
    fontSize: 15,
    marginBottom: 24,
    lineHeight: 22,
  },
  languageGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
    paddingBottom: 16,
  },
  languageCard: {
    width: (SCREEN_WIDTH - 60) / 2,
    padding: 16,
    borderRadius: 16,
    borderWidth: 1.5,
    alignItems: "center",
    gap: 6,
  },
  languageFlag: {
    fontSize: 36,
  },
  languageName: {
    fontSize: 15,
    fontWeight: "600",
  },
  languageNative: {
    fontSize: 12,
  },
  goalList: {
    gap: 12,
    flex: 1,
    marginBottom: 16,
  },
  goalCard: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    borderRadius: 16,
    borderWidth: 1.5,
    gap: 12,
  },
  goalEmoji: {
    fontSize: 28,
  },
  goalTextContainer: {
    flex: 1,
  },
  goalLabel: {
    fontSize: 16,
    fontWeight: "600",
  },
  goalDescription: {
    fontSize: 13,
    marginTop: 2,
  },
  checkmark: {
    fontSize: 18,
    color: "#fff",
    fontWeight: "700",
  },
});

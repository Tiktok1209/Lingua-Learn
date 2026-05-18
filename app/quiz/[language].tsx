import React, { useState, useEffect, useRef } from "react";
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  Platform,
  Animated,
  ScrollView,
} from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import * as Haptics from "expo-haptics";
import { ScreenContainer } from "@/components/screen-container";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { useColors } from "@/hooks/use-colors";
import { saveQuizAttempt } from "@/lib/store";
import { QUIZ_DATA, LANGUAGES, type QuizQuestion } from "@/lib/content";

const QUESTION_TIME = 30;

export default function QuizScreen() {
  const colors = useColors();
  const { language, difficulty } = useLocalSearchParams<{ language: string; difficulty: string }>();
  const lang = language ?? "es";
  const diff = difficulty ?? "easy";
  const langInfo = LANGUAGES.find((l) => l.code === lang);
  const allQuestions = QUIZ_DATA[lang] ?? QUIZ_DATA["es"];

  // Filter questions by difficulty and pick up to 15 questions
  const [questions] = useState<QuizQuestion[]>(() => {
    const filtered = allQuestions.filter((q) => q.difficulty === diff);
    const shuffled = [...filtered].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, Math.min(15, shuffled.length));
  });

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [answers, setAnswers] = useState<Array<{ question: QuizQuestion; selected: string | null; correct: boolean }>>([]);
  const [timeLeft, setTimeLeft] = useState(QUESTION_TIME);
  const [quizDone, setQuizDone] = useState(false);

  const timerAnim = useRef(new Animated.Value(1)).current;
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const answerAnim = useRef(new Animated.Value(0)).current;

  function startTimer() {
    timerRef.current && clearInterval(timerRef.current);
    setTimeLeft(QUESTION_TIME);
    Animated.timing(timerAnim, { toValue: 1, duration: 0, useNativeDriver: false }).start();
    Animated.timing(timerAnim, { toValue: 0, duration: QUESTION_TIME * 1000, useNativeDriver: false }).start();

    timerRef.current = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          clearInterval(timerRef.current!);
          handleAnswer(null); // Time up
          return 0;
        }
        return t - 1;
      });
    }, 1000);
  }

  useEffect(() => {
    startTimer();
    return () => {
      timerRef.current && clearInterval(timerRef.current);
    };
  }, [currentIndex]);

  function handleAnswer(answer: string | null) {
    if (isAnswered) return;
    timerRef.current && clearInterval(timerRef.current);

    const question = questions[currentIndex];
    const isCorrect = answer === question.answer;

    if (Platform.OS !== "web") {
      if (isCorrect) Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      else Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
    }

    setSelectedAnswer(answer);
    setIsAnswered(true);
    if (isCorrect) setScore((s) => s + 1);

    setAnswers((prev) => [...prev, { question, selected: answer, correct: isCorrect }]);

    Animated.spring(answerAnim, { toValue: 1, friction: 6, useNativeDriver: true }).start();
  }

  async function handleNext() {
    if (Platform.OS !== "web") Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    answerAnim.setValue(0);

    if (currentIndex + 1 >= questions.length) {
      // Quiz done
      setQuizDone(true);
      const attempt = {
        id: Date.now().toString(),
        quizId: `quiz_${lang}`,
        score,
        total: questions.length,
        completedAt: new Date().toISOString(),
        language: lang,
      };
      await saveQuizAttempt(attempt);
      router.replace({
        pathname: "/quiz/results" as any,
        params: {
          score: String(score),
          total: String(questions.length),
          language: lang,
          answersJson: JSON.stringify(
            answers.map((a) => ({
              question: a.question.question,
              answer: a.question.answer,
              selected: a.selected,
              correct: a.correct,
              explanation: a.question.explanation,
            }))
          ),
        },
      });
    } else {
      setCurrentIndex((i) => i + 1);
      setSelectedAnswer(null);
      setIsAnswered(false);
    }
  }

  if (quizDone) {
    return (
      <ScreenContainer>
        <View style={styles.center}>
          <Text style={[styles.loadingText, { color: colors.muted }]}>Loading results...</Text>
        </View>
      </ScreenContainer>
    );
  }

  const question = questions[currentIndex];
  const progress = ((currentIndex) / questions.length) * 100;
  const timerColor = timeLeft > 15 ? colors.success : timeLeft > 7 ? colors.warning : colors.error;

  return (
    <ScreenContainer>
      {/* Header */}
      <View style={[styles.header, { borderBottomColor: colors.border }]}>
        <Pressable onPress={() => router.back()} style={({ pressed }) => ({ opacity: pressed ? 0.6 : 1 })}>
          <IconSymbol name="xmark" size={22} color={colors.foreground} />
        </Pressable>
        <View style={styles.headerCenter}>
          <Text style={[styles.headerTitle, { color: colors.foreground }]}>Quiz</Text>
          <Text style={[styles.headerSubtitle, { color: colors.muted }]}>
            {langInfo?.flag} {langInfo?.name}
          </Text>
        </View>
        <View style={[styles.timerBadge, { backgroundColor: `${timerColor}15`, borderColor: `${timerColor}30` }]}>
          <Text style={[styles.timerText, { color: timerColor }]}>{timeLeft}s</Text>
        </View>
      </View>

      {/* Progress */}
      <View style={[styles.progressBar, { backgroundColor: colors.border }]}>
        <View style={[styles.progressFill, { backgroundColor: colors.primary, width: `${progress}%` }]} />
      </View>

      {/* Timer bar */}
      <View style={[styles.timerBar, { backgroundColor: colors.border }]}>
        <Animated.View
          style={[
            styles.timerFill,
            {
              backgroundColor: timerColor,
              width: timerAnim.interpolate({ inputRange: [0, 1], outputRange: ["0%", "100%"] }),
            },
          ]}
        />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Question counter */}
        <View style={styles.questionCounter}>
          <Text style={[styles.questionCountText, { color: colors.muted }]}>
            Question {currentIndex + 1} of {questions.length}
          </Text>
          <View style={[styles.scoreBadge, { backgroundColor: `${colors.primary}15` }]}>
            <Text style={[styles.scoreText, { color: colors.primary }]}>⚡ {score} correct</Text>
          </View>
        </View>

        {/* Difficulty badge */}
        <View style={styles.difficultyRow}>
          <View
            style={[
              styles.difficultyBadge,
              {
                backgroundColor:
                  question.difficulty === "easy"
                    ? `${colors.success}15`
                    : question.difficulty === "medium"
                    ? `${colors.warning}15`
                    : question.difficulty === "hard"
                    ? `${colors.error}15`
                    : `${colors.error}15`,
              },
            ]}
          >
            <Text
              style={[
                styles.difficultyText,
                {
                  color:
                    question.difficulty === "easy"
                      ? colors.success
                      : question.difficulty === "medium"
                      ? colors.warning
                      : question.difficulty === "hard"
                      ? colors.error
                      : colors.error,
                },
              ]}
            >
              {question.difficulty === "easy" ? "Easy" : question.difficulty === "medium" ? "Medium" : question.difficulty === "hard" ? "Hard" : "Expert"}
            </Text>
          </View>
        </View>

        {/* Question */}
        <View style={[styles.questionCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <Text style={[styles.questionText, { color: colors.foreground }]}>{question.question}</Text>
        </View>

        {/* Options */}
        {question.options?.map((option) => {
          const isSelected = selectedAnswer === option;
          const isCorrect = option === question.answer;
          let bgColor = colors.surface;
          let borderColor = colors.border;
          let textColor = colors.foreground;

          if (isAnswered) {
            if (isCorrect) {
              bgColor = `${colors.success}15`;
              borderColor = colors.success;
              textColor = colors.success;
            } else if (isSelected && !isCorrect) {
              bgColor = `${colors.error}15`;
              borderColor = colors.error;
              textColor = colors.error;
            }
          } else if (isSelected) {
            bgColor = `${colors.primary}15`;
            borderColor = colors.primary;
            textColor = colors.primary;
          }

          return (
            <Pressable
              key={option}
              onPress={() => handleAnswer(option)}
              disabled={isAnswered}
              style={({ pressed }) => [
                styles.optionButton,
                {
                  backgroundColor: bgColor,
                  borderColor,
                  opacity: pressed && !isAnswered ? 0.8 : 1,
                },
              ]}
            >
              <Text style={[styles.optionText, { color: textColor }]}>{option}</Text>
              {isAnswered && isCorrect && <Text style={styles.optionCheck}>✓</Text>}
              {isAnswered && isSelected && !isCorrect && <Text style={styles.optionX}>✗</Text>}
            </Pressable>
          );
        })}

        {/* Explanation */}
        {isAnswered && (
          <Animated.View
            style={[
              styles.explanationCard,
              {
                backgroundColor: selectedAnswer === question.answer
                  ? `${colors.success}10`
                  : `${colors.error}10`,
                borderColor: selectedAnswer === question.answer
                  ? `${colors.success}30`
                  : `${colors.error}30`,
                transform: [{ scale: answerAnim.interpolate({ inputRange: [0, 1], outputRange: [0.95, 1] }) }],
                opacity: answerAnim,
              },
            ]}
          >
            <Text style={styles.explanationEmoji}>
              {selectedAnswer === question.answer ? "✅" : "❌"}
            </Text>
            <View style={styles.explanationContent}>
              <Text style={[styles.explanationTitle, { color: colors.foreground }]}>
                {selectedAnswer === question.answer ? "Correct!" : `Correct answer: ${question.answer}`}
              </Text>
              <Text style={[styles.explanationText, { color: colors.muted }]}>
                {question.explanation}
              </Text>
            </View>
          </Animated.View>
        )}

        {/* Time up message */}
        {isAnswered && selectedAnswer === null && (
          <View style={[styles.timeUpCard, { backgroundColor: `${colors.warning}15`, borderColor: `${colors.warning}30` }]}>
            <Text style={[styles.timeUpText, { color: colors.warning }]}>⏰ Time's up!</Text>
          </View>
        )}
      </ScrollView>

      {/* Next button */}
      {isAnswered && (
        <View style={[styles.footer, { borderTopColor: colors.border }]}>
          <Pressable
            onPress={handleNext}
            style={[styles.nextButton, { backgroundColor: colors.primary }]}
          >
            <Text style={styles.nextButtonText}>
              {currentIndex + 1 >= questions.length ? "See Results" : "Next Question"}
            </Text>
            <IconSymbol name="arrow.right" size={18} color="#fff" />
          </Pressable>
        </View>
      )}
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
  headerCenter: {
    flex: 1,
    alignItems: "center",
  },
  headerTitle: {
    fontSize: 17,
    fontWeight: "700",
  },
  headerSubtitle: {
    fontSize: 13,
  },
  timerBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    borderWidth: 1,
    minWidth: 44,
    alignItems: "center",
  },
  timerText: {
    fontSize: 14,
    fontWeight: "700",
  },
  progressBar: {
    height: 4,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
  },
  timerBar: {
    height: 3,
    overflow: "hidden",
  },
  timerFill: {
    height: "100%",
  },
  scrollContent: {
    padding: 20,
    gap: 12,
    paddingBottom: 32,
  },
  questionCounter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  questionCountText: {
    fontSize: 14,
    fontWeight: "500",
  },
  scoreBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  scoreText: {
    fontSize: 13,
    fontWeight: "700",
  },
  difficultyRow: {
    alignItems: "flex-start",
  },
  difficultyBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  difficultyText: {
    fontSize: 12,
    fontWeight: "600",
  },
  questionCard: {
    padding: 20,
    borderRadius: 16,
    borderWidth: 1,
  },
  questionText: {
    fontSize: 18,
    fontWeight: "600",
    lineHeight: 26,
  },
  optionButton: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    borderRadius: 14,
    borderWidth: 1.5,
    gap: 8,
  },
  optionText: {
    flex: 1,
    fontSize: 15,
    fontWeight: "500",
    lineHeight: 22,
  },
  optionCheck: {
    fontSize: 18,
    color: "#10B981",
    fontWeight: "700",
  },
  optionX: {
    fontSize: 18,
    color: "#EF4444",
    fontWeight: "700",
  },
  explanationCard: {
    flexDirection: "row",
    padding: 14,
    borderRadius: 14,
    borderWidth: 1,
    gap: 10,
    alignItems: "flex-start",
  },
  explanationEmoji: {
    fontSize: 20,
    marginTop: 2,
  },
  explanationContent: {
    flex: 1,
    gap: 4,
  },
  explanationTitle: {
    fontSize: 15,
    fontWeight: "700",
  },
  explanationText: {
    fontSize: 13,
    lineHeight: 19,
  },
  timeUpCard: {
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: "center",
  },
  timeUpText: {
    fontSize: 15,
    fontWeight: "700",
  },
  footer: {
    padding: 16,
    borderTopWidth: 0.5,
  },
  nextButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingVertical: 16,
    borderRadius: 14,
  },
  nextButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
  },
});

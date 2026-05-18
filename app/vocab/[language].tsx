import React, { useEffect, useState, useRef } from "react";
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  Platform,
  Animated,
  Dimensions,
  PanResponder,
} from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import * as Haptics from "expo-haptics";
import { ScreenContainer } from "@/components/screen-container";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { useColors } from "@/hooks/use-colors";
import { recordActivity } from "@/lib/store";
import { VOCAB_DATA, LANGUAGES } from "@/lib/content";

const { width: SCREEN_WIDTH } = Dimensions.get("window");

export default function VocabScreen() {
  const colors = useColors();
  const { language } = useLocalSearchParams<{ language: string }>();
  const lang = language ?? "es";

  const langInfo = LANGUAGES.find((l) => l.code === lang);
  const cards = VOCAB_DATA[lang] ?? VOCAB_DATA["es"];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [known, setKnown] = useState(0);
  const [review, setReview] = useState(0);
  const [sessionDone, setSessionDone] = useState(false);

  const flipAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(0)).current;
  const swipeX = useRef(new Animated.Value(0)).current;
  const swipeOpacity = useRef(new Animated.Value(1)).current;

  const frontInterpolate = flipAnim.interpolate({
    inputRange: [0, 180],
    outputRange: ["0deg", "180deg"],
  });
  const backInterpolate = flipAnim.interpolate({
    inputRange: [0, 180],
    outputRange: ["180deg", "360deg"],
  });

  function flipCard() {
    if (Platform.OS !== "web") Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    const toValue = isFlipped ? 0 : 180;
    Animated.spring(flipAnim, {
      toValue,
      friction: 8,
      tension: 10,
      useNativeDriver: true,
    }).start();
    setIsFlipped(!isFlipped);
  }

  function nextCard(wasKnown: boolean) {
    if (Platform.OS !== "web") {
      Haptics.impactAsync(
        wasKnown ? Haptics.ImpactFeedbackStyle.Medium : Haptics.ImpactFeedbackStyle.Light
      );
    }

    if (wasKnown) setKnown((k) => k + 1);
    else setReview((r) => r + 1);

    const direction = wasKnown ? 1 : -1;
    Animated.parallel([
      Animated.timing(swipeX, { toValue: direction * SCREEN_WIDTH, duration: 250, useNativeDriver: true }),
      Animated.timing(swipeOpacity, { toValue: 0, duration: 200, useNativeDriver: true }),
    ]).start(() => {
      swipeX.setValue(0);
      swipeOpacity.setValue(1);
      flipAnim.setValue(0);
      setIsFlipped(false);
      if (currentIndex + 1 >= cards.length) {
        setSessionDone(true);
        recordActivity({ wordsReviewed: cards.length, xpEarned: 20, minutesStudied: 5 });
      } else {
        setCurrentIndex((i) => i + 1);
      }
    });
  }

  const panResponder = PanResponder.create({
    onMoveShouldSetPanResponder: (_, g) => Math.abs(g.dx) > 10,
    onPanResponderMove: (_, g) => {
      swipeX.setValue(g.dx);
      swipeOpacity.setValue(1 - Math.abs(g.dx) / (SCREEN_WIDTH * 0.8));
    },
    onPanResponderRelease: (_, g) => {
      if (g.dx > 80) {
        nextCard(true);
      } else if (g.dx < -80) {
        nextCard(false);
      } else {
        Animated.spring(swipeX, { toValue: 0, useNativeDriver: true }).start();
        Animated.spring(swipeOpacity, { toValue: 1, useNativeDriver: true }).start();
      }
    },
  });

  if (sessionDone) {
    const accuracy = cards.length > 0 ? Math.round((known / cards.length) * 100) : 0;
    return (
      <ScreenContainer>
        <View style={[styles.header, { borderBottomColor: colors.border }]}>
          <Pressable onPress={() => router.back()} style={({ pressed }) => ({ opacity: pressed ? 0.6 : 1 })}>
            <IconSymbol name="xmark" size={22} color={colors.foreground} />
          </Pressable>
          <Text style={[styles.headerTitle, { color: colors.foreground }]}>Session Complete</Text>
          <View style={{ width: 22 }} />
        </View>
        <View style={styles.resultsContainer}>
          <Text style={styles.resultsEmoji}>🎉</Text>
          <Text style={[styles.resultsTitle, { color: colors.foreground }]}>Great work!</Text>
          <Text style={[styles.resultsSubtitle, { color: colors.muted }]}>
            You reviewed {cards.length} vocabulary cards
          </Text>

          <View style={styles.resultsGrid}>
            <View style={[styles.resultStat, { backgroundColor: `${colors.success}15`, borderColor: `${colors.success}30` }]}>
              <Text style={[styles.resultStatValue, { color: colors.success }]}>{known}</Text>
              <Text style={[styles.resultStatLabel, { color: colors.muted }]}>Known ✓</Text>
            </View>
            <View style={[styles.resultStat, { backgroundColor: `${colors.warning}15`, borderColor: `${colors.warning}30` }]}>
              <Text style={[styles.resultStatValue, { color: colors.warning }]}>{review}</Text>
              <Text style={[styles.resultStatLabel, { color: colors.muted }]}>Review</Text>
            </View>
            <View style={[styles.resultStat, { backgroundColor: `${colors.primary}15`, borderColor: `${colors.primary}30` }]}>
              <Text style={[styles.resultStatValue, { color: colors.primary }]}>{accuracy}%</Text>
              <Text style={[styles.resultStatLabel, { color: colors.muted }]}>Accuracy</Text>
            </View>
          </View>

          <View style={styles.resultsButtons}>
            <Pressable
              onPress={() => {
                setCurrentIndex(0);
                setKnown(0);
                setReview(0);
                setSessionDone(false);
                setIsFlipped(false);
                flipAnim.setValue(0);
              }}
              style={[styles.secondaryButton, { borderColor: colors.border }]}
            >
              <Text style={[styles.secondaryButtonText, { color: colors.foreground }]}>Practice Again</Text>
            </Pressable>
            <Pressable
              onPress={() => router.back()}
              style={[styles.primaryButton, { backgroundColor: colors.primary }]}
            >
              <Text style={styles.primaryButtonText}>Done</Text>
            </Pressable>
          </View>
        </View>
      </ScreenContainer>
    );
  }

  const card = cards[currentIndex];
  const swipeHint = swipeX.interpolate({
    inputRange: [-100, 0, 100],
    outputRange: [-5, 0, 5],
    extrapolate: "clamp",
  });

  return (
    <ScreenContainer>
      {/* Header */}
      <View style={[styles.header, { borderBottomColor: colors.border }]}>
        <Pressable onPress={() => router.back()} style={({ pressed }) => ({ opacity: pressed ? 0.6 : 1 })}>
          <IconSymbol name="xmark" size={22} color={colors.foreground} />
        </Pressable>
        <View style={styles.headerCenter}>
          <Text style={[styles.headerTitle, { color: colors.foreground }]}>Vocabulary</Text>
          <Text style={[styles.headerSubtitle, { color: colors.muted }]}>
            {langInfo?.flag} {langInfo?.name}
          </Text>
        </View>
        <Text style={[styles.cardCounter, { color: colors.muted }]}>
          {currentIndex + 1}/{cards.length}
        </Text>
      </View>

      {/* Progress */}
      <View style={[styles.progressBar, { backgroundColor: colors.border }]}>
        <View
          style={[
            styles.progressFill,
            { backgroundColor: colors.primary, width: `${((currentIndex) / cards.length) * 100}%` },
          ]}
        />
      </View>

      {/* Category badge - removed as VocabWord doesn't have category */}

      {/* Flashcard */}
      <View style={styles.cardContainer} {...panResponder.panHandlers}>
        <Animated.View
          style={[
            styles.cardWrapper,
            {
              transform: [
                { translateX: swipeX },
                { rotate: swipeHint.interpolate({ inputRange: [-5, 5], outputRange: ["-5deg", "5deg"] }) },
              ],
              opacity: swipeOpacity,
            },
          ]}
        >
          <Pressable onPress={flipCard} style={styles.cardPressable}>
            {/* Front */}
            <Animated.View
              style={[
                styles.flashcard,
                styles.flashcardFront,
                { backgroundColor: colors.primary, transform: [{ rotateY: frontInterpolate }] },
              ]}
            >
              <Text style={styles.flashcardWord}>{card.word}</Text>
              <Text style={styles.flashcardHint}>Tap to reveal</Text>
            </Animated.View>

            {/* Back */}
            <Animated.View
              style={[
                styles.flashcard,
                styles.flashcardBack,
                { backgroundColor: colors.surface, borderColor: colors.border, transform: [{ rotateY: backInterpolate }] },
              ]}
            >
              <Text style={[styles.flashcardTranslation, { color: colors.foreground }]}>
                {card.translation}
              </Text>
              {card.example && (
                <View style={[styles.exampleBox, { backgroundColor: `${colors.primary}10` }]}>
                  <Text style={[styles.exampleText, { color: colors.foreground }]}>{card.example}</Text>
                </View>
              )}
            </Animated.View>
          </Pressable>
        </Animated.View>
      </View>

      {/* Swipe hint */}
      <View style={styles.swipeHintRow}>
        <Text style={[styles.swipeHintText, { color: colors.error }]}>← Review</Text>
        <Text style={[styles.swipeHintCenter, { color: colors.muted }]}>Swipe to decide</Text>
        <Text style={[styles.swipeHintText, { color: colors.success }]}>Know it →</Text>
      </View>

      {/* Action buttons */}
      <View style={styles.actionButtons}>
        <Pressable
          onPress={() => nextCard(false)}
          style={[styles.reviewButton, { backgroundColor: `${colors.error}15`, borderColor: `${colors.error}30` }]}
        >
          <Text style={[styles.reviewButtonText, { color: colors.error }]}>← Review</Text>
        </Pressable>
        <Pressable
          onPress={() => nextCard(true)}
          style={[styles.knownButton, { backgroundColor: `${colors.success}15`, borderColor: `${colors.success}30` }]}
        >
          <Text style={[styles.knownButtonText, { color: colors.success }]}>Know it →</Text>
        </Pressable>
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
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
  cardCounter: {
    fontSize: 14,
    fontWeight: "600",
    minWidth: 40,
    textAlign: "right",
  },
  progressBar: {
    height: 4,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
  },
  categoryBadgeRow: {
    alignItems: "center",
    paddingTop: 16,
  },
  categoryBadge: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
  },
  categoryBadgeText: {
    fontSize: 13,
    fontWeight: "600",
  },
  cardContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 24,
  },
  cardWrapper: {
    width: "100%",
    aspectRatio: 0.75,
    maxHeight: 380,
  },
  cardPressable: {
    flex: 1,
  },
  flashcard: {
    position: "absolute",
    width: "100%",
    height: "100%",
    borderRadius: 24,
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
    backfaceVisibility: "hidden",
  },
  flashcardFront: {
    gap: 12,
  },
  flashcardBack: {
    borderWidth: 1.5,
    gap: 16,
  },
  flashcardWord: {
    color: "#fff",
    fontSize: 36,
    fontWeight: "800",
    textAlign: "center",
  },
  flashcardHint: {
    color: "rgba(255,255,255,0.7)",
    fontSize: 14,
  },
  flashcardTranslation: {
    fontSize: 30,
    fontWeight: "700",
    textAlign: "center",
  },
  exampleBox: {
    width: "100%",
    padding: 14,
    borderRadius: 14,
    gap: 6,
  },
  exampleText: {
    fontSize: 15,
    fontWeight: "500",
    textAlign: "center",
  },
  exampleTranslation: {
    fontSize: 13,
    textAlign: "center",
    fontStyle: "italic",
  },
  swipeHintRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 24,
    paddingVertical: 8,
  },
  swipeHintText: {
    fontSize: 13,
    fontWeight: "600",
  },
  swipeHintCenter: {
    fontSize: 13,
  },
  actionButtons: {
    flexDirection: "row",
    gap: 12,
    paddingHorizontal: 24,
    paddingBottom: 24,
  },
  reviewButton: {
    flex: 1,
    paddingVertical: 16,
    borderRadius: 16,
    borderWidth: 1.5,
    alignItems: "center",
  },
  reviewButtonText: {
    fontSize: 16,
    fontWeight: "700",
  },
  knownButton: {
    flex: 1,
    paddingVertical: 16,
    borderRadius: 16,
    borderWidth: 1.5,
    alignItems: "center",
  },
  knownButtonText: {
    fontSize: 16,
    fontWeight: "700",
  },
  resultsContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 24,
    gap: 16,
  },
  resultsEmoji: {
    fontSize: 64,
  },
  resultsTitle: {
    fontSize: 28,
    fontWeight: "700",
  },
  resultsSubtitle: {
    fontSize: 15,
    textAlign: "center",
  },
  resultsGrid: {
    flexDirection: "row",
    gap: 12,
    width: "100%",
    marginTop: 8,
  },
  resultStat: {
    flex: 1,
    padding: 14,
    borderRadius: 16,
    borderWidth: 1,
    alignItems: "center",
    gap: 4,
  },
  resultStatValue: {
    fontSize: 24,
    fontWeight: "800",
  },
  resultStatLabel: {
    fontSize: 12,
    fontWeight: "500",
  },
  resultsButtons: {
    flexDirection: "row",
    gap: 12,
    width: "100%",
    marginTop: 8,
  },
  secondaryButton: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 14,
    borderWidth: 1.5,
    alignItems: "center",
  },
  secondaryButtonText: {
    fontSize: 15,
    fontWeight: "600",
  },
  primaryButton: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: "center",
  },
  primaryButtonText: {
    color: "#fff",
    fontSize: 15,
    fontWeight: "700",
  },
});

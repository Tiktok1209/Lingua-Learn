import React, { useCallback, useState } from "react";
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
import { getProfile } from "@/lib/store";
import { LANGUAGES } from "@/lib/content";

type PracticeCard = {
  id: string;
  title: string;
  description: string;
  icon: "mic.fill" | "book.fill" | "brain" | "bubble.left.fill" | "sparkles" | "text.bubble.fill";
  color: string;
  badge?: string;
  route: string;
};

export default function PracticeScreen() {
  const colors = useColors();
  const [language, setLanguage] = useState("es");
  const [langName, setLangName] = useState("Spanish");
  const [langFlag, setLangFlag] = useState("🇪🇸");

  useFocusEffect(
    useCallback(() => {
      async function load() {
        const profile = await getProfile();
        const lang = profile?.targetLanguage ?? "es";
        setLanguage(lang);
        const langInfo = LANGUAGES.find((l) => l.code === lang);
        setLangName(langInfo?.name ?? "Spanish");
        setLangFlag(langInfo?.flag ?? "🇪🇸");
      }
      load();
    }, [])
  );

  const practiceCards: PracticeCard[] = [
    {
      id: "vocab",
      title: "Vocabulary Flashcards",
      description: "Master words with spaced repetition. Flip cards to reveal translations and track your memory.",
      icon: "book.fill",
      color: "#4F46E5",
      badge: "SRS",
      route: `/vocab/${language}`,
    },
    {
      id: "speech",
      title: "Speech Practice",
      description: "Practice pronunciation with AI feedback. Record yourself and get instant analysis.",
      icon: "mic.fill",
      color: "#10B981",
      badge: "AI",
      route: `/speech/${language}`,
    },
    {
      id: "quiz",
      title: "Knowledge Quiz",
      description: "Test your knowledge with adaptive questions. Beat the timer and earn XP!",
      icon: "brain",
      color: "#F59E0B",
      badge: "Timed",
      route: `/quiz/difficulty?language=${language}`,
    },
    {
      id: "ai-tutor",
      title: "AI Tutor Chat",
      description: "Chat with your personal AI tutor. Ask questions, get explanations, and practice conversations.",
      icon: "sparkles",
      color: "#8B5CF6",
      badge: "AI",
      route: "/ai-tutor",
    },
  ];

  function handlePress(card: PracticeCard) {
    if (Platform.OS !== "web") Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    router.push(card.route as any);
  }

  return (
    <ScreenContainer>
      <View style={styles.header}>
        <Text style={[styles.headerTitle, { color: colors.foreground }]}>Practice</Text>
        <Text style={[styles.headerSubtitle, { color: colors.muted }]}>
          {langFlag} {langName}
        </Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Hero banner */}
        <View style={[styles.heroBanner, { backgroundColor: `${colors.primary}10`, borderColor: `${colors.primary}20` }]}>
          <View style={styles.heroContent}>
            <Text style={[styles.heroTitle, { color: colors.foreground }]}>Ready to practice?</Text>
            <Text style={[styles.heroSubtitle, { color: colors.muted }]}>
              Choose a practice mode to sharpen your {langName} skills
            </Text>
          </View>
          <Text style={styles.heroEmoji}>🎯</Text>
        </View>

        {/* Practice cards */}
        {practiceCards.map((card) => (
          <Pressable
            key={card.id}
            onPress={() => handlePress(card)}
            style={({ pressed }) => [
              styles.practiceCard,
              {
                backgroundColor: colors.surface,
                borderColor: colors.border,
                opacity: pressed ? 0.9 : 1,
                transform: [{ scale: pressed ? 0.98 : 1 }],
              },
            ]}
          >
            <View style={[styles.cardIconContainer, { backgroundColor: `${card.color}15` }]}>
              <IconSymbol name={card.icon} size={28} color={card.color} />
            </View>
            <View style={styles.cardContent}>
              <View style={styles.cardHeader}>
                <Text style={[styles.cardTitle, { color: colors.foreground }]}>{card.title}</Text>
                {card.badge && (
                  <View style={[styles.cardBadge, { backgroundColor: `${card.color}15` }]}>
                    <Text style={[styles.cardBadgeText, { color: card.color }]}>{card.badge}</Text>
                  </View>
                )}
              </View>
              <Text style={[styles.cardDescription, { color: colors.muted }]}>{card.description}</Text>
            </View>
            <IconSymbol name="chevron.right" size={18} color={colors.muted} />
          </Pressable>
        ))}

        {/* Daily challenge */}
        <View style={[styles.challengeCard, { backgroundColor: "#1e1b4b", borderColor: "#4F46E5" }]}>
          <View style={styles.challengeHeader}>
            <Text style={styles.challengeTitle}>Daily Challenge 🏆</Text>
            <View style={styles.challengeBadge}>
              <Text style={styles.challengeBadgeText}>+50 XP</Text>
            </View>
          </View>
          <Text style={styles.challengeDesc}>
            Complete all 4 practice modes today to earn bonus XP and extend your streak!
          </Text>
          <View style={styles.challengeProgress}>
            {practiceCards.map((card, i) => (
              <View
                key={card.id}
                style={[
                  styles.challengeDot,
                  { backgroundColor: i === 0 ? card.color : "rgba(255,255,255,0.2)" },
                ]}
              />
            ))}
          </View>
        </View>

        {/* Tips section */}
        <View style={[styles.tipsCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <Text style={[styles.tipsTitle, { color: colors.foreground }]}>💡 Learning Tips</Text>
          {[
            "Practice for at least 10 minutes daily for best results",
            "Use speech practice to improve your accent and pronunciation",
            "Review vocabulary flashcards before bed to boost memory retention",
            "Ask the AI tutor to explain grammar rules you find confusing",
          ].map((tip, i) => (
            <View key={i} style={styles.tipRow}>
              <View style={[styles.tipDot, { backgroundColor: colors.primary }]} />
              <Text style={[styles.tipText, { color: colors.muted }]}>{tip}</Text>
            </View>
          ))}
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
    gap: 14,
  },
  heroBanner: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    gap: 12,
  },
  heroContent: {
    flex: 1,
    gap: 4,
  },
  heroTitle: {
    fontSize: 17,
    fontWeight: "700",
  },
  heroSubtitle: {
    fontSize: 13,
    lineHeight: 18,
  },
  heroEmoji: {
    fontSize: 40,
  },
  practiceCard: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    borderRadius: 18,
    borderWidth: 1,
    gap: 14,
  },
  cardIconContainer: {
    width: 56,
    height: 56,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  cardContent: {
    flex: 1,
    gap: 6,
  },
  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    flexWrap: "wrap",
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: "700",
  },
  cardBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 8,
  },
  cardBadgeText: {
    fontSize: 11,
    fontWeight: "700",
  },
  cardDescription: {
    fontSize: 13,
    lineHeight: 18,
  },
  challengeCard: {
    padding: 20,
    borderRadius: 18,
    borderWidth: 1,
    gap: 10,
  },
  challengeHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  challengeTitle: {
    color: "#fff",
    fontSize: 17,
    fontWeight: "700",
  },
  challengeBadge: {
    backgroundColor: "#4F46E5",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 10,
  },
  challengeBadgeText: {
    color: "#fff",
    fontSize: 13,
    fontWeight: "700",
  },
  challengeDesc: {
    color: "rgba(255,255,255,0.7)",
    fontSize: 13,
    lineHeight: 19,
  },
  challengeProgress: {
    flexDirection: "row",
    gap: 8,
    marginTop: 4,
  },
  challengeDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  tipsCard: {
    padding: 16,
    borderRadius: 18,
    borderWidth: 1,
    gap: 10,
  },
  tipsTitle: {
    fontSize: 16,
    fontWeight: "700",
  },
  tipRow: {
    flexDirection: "row",
    gap: 10,
    alignItems: "flex-start",
  },
  tipDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginTop: 6,
    flexShrink: 0,
  },
  tipText: {
    flex: 1,
    fontSize: 13,
    lineHeight: 19,
  },
});

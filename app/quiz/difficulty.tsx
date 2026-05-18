import { useRouter, useLocalSearchParams } from "expo-router";
import { ScrollView, Text, View, Pressable } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { useColors } from "@/hooks/use-colors";
import { LANGUAGES } from "@/lib/content";
import { StyleSheet } from "react-native";

export default function QuizDifficultyScreen() {
  const router = useRouter();
  const colors = useColors();
  const { language } = useLocalSearchParams<{ language: string }>();

  const difficulties = [
    {
      level: "easy",
      label: "Easy",
      description: "Perfect for beginners. Basic vocabulary and simple grammar.",
      icon: "⭐",
      color: "#10B981",
      xpReward: 50,
    },
    {
      level: "medium",
      label: "Medium",
      description: "Intermediate level. Mix of vocabulary and grammar concepts.",
      icon: "⭐⭐",
      color: "#F59E0B",
      xpReward: 100,
    },
    {
      level: "hard",
      label: "Hard",
      description: "Advanced level. Complex grammar and nuanced vocabulary.",
      icon: "⭐⭐⭐",
      color: "#EF4444",
      xpReward: 150,
    },
    {
      level: "expert",
      label: "Expert",
      description: "Master level. Subjunctive, passive voice, and advanced concepts.",
      icon: "⭐⭐⭐⭐",
      color: "#8B5CF6",
      xpReward: 200,
    },
  ];

  const handleSelectDifficulty = (difficulty: string) => {
    router.push({
      pathname: "/quiz/[language]",
      params: { language, difficulty },
    });
  };

  const langName = LANGUAGES.find((l) => l.code === language)?.name || "Quiz";

  return (
    <ScreenContainer className="p-4">
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        <View style={styles.container}>
          {/* Header */}
          <View style={styles.header}>
            <Text style={[styles.title, { color: colors.foreground }]}>
              Select Difficulty
            </Text>
            <Text style={[styles.subtitle, { color: colors.muted }]}>
              {langName} Quiz
            </Text>
          </View>

          {/* Difficulty Cards */}
          <View style={styles.cardsContainer}>
            {difficulties.map((diff) => (
              <Pressable
                key={diff.level}
                onPress={() => handleSelectDifficulty(diff.level)}
                style={({ pressed }) => [
                  styles.difficultyCard,
                  {
                    backgroundColor: colors.surface,
                    borderColor: diff.color,
                    borderWidth: 2,
                    opacity: pressed ? 0.7 : 1,
                  },
                ]}
              >
                <View style={styles.cardContent}>
                  {/* Icon and Level */}
                  <View style={styles.cardHeader}>
                    <Text style={styles.icon}>{diff.icon}</Text>
                    <View style={styles.levelInfo}>
                      <Text style={[styles.levelLabel, { color: colors.foreground }]}>
                        {diff.label}
                      </Text>
                      <Text style={[styles.xpText, { color: diff.color }]}>
                        +{diff.xpReward} XP
                      </Text>
                    </View>
                  </View>

                  {/* Description */}
                  <Text style={[styles.description, { color: colors.muted }]}>
                    {diff.description}
                  </Text>

                  {/* Arrow */}
                  <View style={styles.arrow}>
                    <Text style={{ fontSize: 20, color: diff.color }}>→</Text>
                  </View>
                </View>
              </Pressable>
            ))}
          </View>

          {/* Info Box */}
          <View
            style={[
              styles.infoBox,
              { backgroundColor: `${colors.primary}10`, borderColor: colors.primary },
            ]}
          >
            <Text style={[styles.infoText, { color: colors.foreground }]}>
              💡 <Text style={{ fontWeight: "600" }}>Tip:</Text> Choose a difficulty that challenges you without being overwhelming. You can always try again!
            </Text>
          </View>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    gap: 24,
  },
  header: {
    gap: 8,
    marginTop: 8,
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
  },
  subtitle: {
    fontSize: 16,
  },
  cardsContainer: {
    gap: 12,
  },
  difficultyCard: {
    borderRadius: 16,
    padding: 16,
    minHeight: 120,
  },
  cardContent: {
    gap: 12,
  },
  cardHeader: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 12,
  },
  icon: {
    fontSize: 32,
  },
  levelInfo: {
    flex: 1,
    gap: 4,
  },
  levelLabel: {
    fontSize: 18,
    fontWeight: "600",
  },
  xpText: {
    fontSize: 14,
    fontWeight: "600",
  },
  description: {
    fontSize: 14,
    lineHeight: 20,
  },
  arrow: {
    alignSelf: "flex-end",
    marginTop: 8,
  },
  infoBox: {
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    marginTop: 8,
  },
  infoText: {
    fontSize: 14,
    lineHeight: 20,
  },
});

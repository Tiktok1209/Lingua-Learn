import React, { useState, useCallback } from "react";
import {
  View,
  Text,
  FlatList,
  Pressable,
  StyleSheet,
  Platform,
} from "react-native";
import { router, useFocusEffect } from "expo-router";
import * as Haptics from "expo-haptics";
import { ScreenContainer } from "@/components/screen-container";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { useColors } from "@/hooks/use-colors";
import { getProfile, getLessonProgress } from "@/lib/store";
import { LESSON_CONTENT, LANGUAGES, type Category } from "@/lib/content";

export default function LessonsScreen() {
  const colors = useColors();
  const [language, setLanguage] = useState("es");
  const [langName, setLangName] = useState("Spanish");
  const [langFlag, setLangFlag] = useState("🇪🇸");
  const [categories, setCategories] = useState<Category[]>([]);
  const [completedIds, setCompletedIds] = useState<Set<string>>(new Set());

  useFocusEffect(
    useCallback(() => {
      async function load() {
        const profile = await getProfile();
        const lang = profile?.targetLanguage ?? "es";
        setLanguage(lang);
        const langInfo = LANGUAGES.find((l) => l.code === lang);
        setLangName(langInfo?.name ?? "Spanish");
        setLangFlag(langInfo?.flag ?? "🇪🇸");
        const cats = LESSON_CONTENT[lang] ?? LESSON_CONTENT["es"];
        setCategories(cats);
        const progress = await getLessonProgress();
        setCompletedIds(new Set(Object.keys(progress).filter((k) => progress[k].completed)));
      }
      load();
    }, [])
  );

  function getCategoryProgress(cat: Category) {
    const total = cat.lessons.length;
    const done = cat.lessons.filter((l) => completedIds.has(l.id)).length;
    return { total, done, percent: total > 0 ? (done / total) * 100 : 0 };
  }

  function renderCategory({ item }: { item: Category }) {
    const { total, done, percent } = getCategoryProgress(item);
    const isUnlocked = item.id === "basics" || done > 0 || (categories.indexOf(item) === 0);
    const prevCat = categories[categories.indexOf(item) - 1];
    const prevDone = prevCat ? getCategoryProgress(prevCat).done : 1;
    const actuallyUnlocked = categories.indexOf(item) === 0 || prevDone > 0;

    return (
      <View style={[styles.categoryCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <View style={styles.categoryHeader}>
          <View style={[styles.categoryIcon, { backgroundColor: `${item.color}20` }]}>
            <Text style={styles.categoryEmoji}>{item.icon}</Text>
          </View>
          <View style={styles.categoryInfo}>
            <Text style={[styles.categoryTitle, { color: colors.foreground }]}>{item.title}</Text>
            <Text style={[styles.categoryMeta, { color: colors.muted }]}>
              {done}/{total} lessons completed
            </Text>
          </View>
          {!actuallyUnlocked && (
            <IconSymbol name="lock.fill" size={18} color={colors.muted} />
          )}
        </View>

        {/* Progress bar */}
        <View style={[styles.progressBar, { backgroundColor: colors.border }]}>
          <View
            style={[
              styles.progressFill,
              { backgroundColor: item.color, width: `${percent}%` },
            ]}
          />
        </View>

        {/* Lesson list */}
        {item.lessons.map((lesson, idx) => {
          const isDone = completedIds.has(lesson.id);
          const isAvailable = actuallyUnlocked && (idx === 0 || completedIds.has(item.lessons[idx - 1].id) || isDone);
          return (
            <Pressable
              key={lesson.id}
              onPress={() => {
                if (!isAvailable) return;
                if (Platform.OS !== "web") Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                router.push(`/lesson/${lesson.id}` as any);
              }}
              style={({ pressed }) => [
                styles.lessonRow,
                {
                  backgroundColor: pressed && isAvailable ? `${item.color}10` : "transparent",
                  opacity: isAvailable ? 1 : 0.5,
                },
              ]}
            >
              <View
                style={[
                  styles.lessonDot,
                  {
                    backgroundColor: isDone ? item.color : isAvailable ? `${item.color}30` : colors.border,
                    borderColor: isDone ? item.color : isAvailable ? item.color : colors.border,
                  },
                ]}
              >
                {isDone ? (
                  <Text style={styles.lessonDotCheck}>✓</Text>
                ) : (
                  <Text style={[styles.lessonDotNumber, { color: isAvailable ? item.color : colors.muted }]}>
                    {idx + 1}
                  </Text>
                )}
              </View>
              <View style={styles.lessonInfo}>
                <Text style={[styles.lessonTitle, { color: colors.foreground }]}>{lesson.title}</Text>
                <Text style={[styles.lessonMeta, { color: colors.muted }]}>
                  {lesson.difficulty} · {lesson.estimatedMinutes} min · {lesson.xpReward} XP
                </Text>
              </View>
              {isAvailable && !isDone && (
                <IconSymbol name="chevron.right" size={16} color={colors.muted} />
              )}
            </Pressable>
          );
        })}
      </View>
    );
  }

  return (
    <ScreenContainer>
      <View style={styles.header}>
        <View>
          <Text style={[styles.headerTitle, { color: colors.foreground }]}>Lessons</Text>
          <Text style={[styles.headerSubtitle, { color: colors.muted }]}>
            {langFlag} {langName}
          </Text>
        </View>
        <View style={[styles.xpBadge, { backgroundColor: `${colors.primary}15` }]}>
          <Text style={[styles.xpText, { color: colors.primary }]}>
            {completedIds.size} done
          </Text>
        </View>
      </View>

      <FlatList
        data={categories}
        keyExtractor={(item) => item.id}
        renderItem={renderCategory}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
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
  xpBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  xpText: {
    fontSize: 13,
    fontWeight: "700",
  },
  listContent: {
    paddingHorizontal: 20,
    paddingBottom: 32,
    gap: 16,
  },
  categoryCard: {
    borderRadius: 20,
    borderWidth: 1,
    overflow: "hidden",
    padding: 16,
    gap: 12,
  },
  categoryHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  categoryIcon: {
    width: 48,
    height: 48,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  categoryEmoji: {
    fontSize: 24,
  },
  categoryInfo: {
    flex: 1,
  },
  categoryTitle: {
    fontSize: 17,
    fontWeight: "700",
  },
  categoryMeta: {
    fontSize: 13,
    marginTop: 2,
  },
  progressBar: {
    height: 6,
    borderRadius: 3,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    borderRadius: 3,
  },
  lessonRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingVertical: 10,
    paddingHorizontal: 4,
    borderRadius: 10,
  },
  lessonDot: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 2,
    alignItems: "center",
    justifyContent: "center",
  },
  lessonDotCheck: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "700",
  },
  lessonDotNumber: {
    fontSize: 13,
    fontWeight: "700",
  },
  lessonInfo: {
    flex: 1,
  },
  lessonTitle: {
    fontSize: 15,
    fontWeight: "600",
  },
  lessonMeta: {
    fontSize: 12,
    marginTop: 2,
    textTransform: "capitalize",
  },
});

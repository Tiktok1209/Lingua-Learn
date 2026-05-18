import React, { useCallback, useState } from "react";
import {
  View,
  Text,
  ScrollView,
  Pressable,
  StyleSheet,
  Platform,
  Switch,
  Alert,
} from "react-native";
import { router, useFocusEffect } from "expo-router";
import * as Haptics from "expo-haptics";
import { ScreenContainer } from "@/components/screen-container";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { useColors } from "@/hooks/use-colors";
import {
  getProfile,
  saveProfile,
  getTotalXP,
  getStreak,
  getLessonProgress,
  type UserProfile,
} from "@/lib/store";
import { LANGUAGES } from "@/lib/content";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { useThemeContext } from "@/lib/theme-provider";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function ProfileScreen() {
  const colors = useColors();
  const colorScheme = useColorScheme();
  const { setColorScheme } = useThemeContext();

  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [totalXP, setTotalXP] = useState(0);
  const [streak, setStreak] = useState(0);
  const [lessonsCompleted, setLessonsCompleted] = useState(0);
  const [langName, setLangName] = useState("Spanish");
  const [langFlag, setLangFlag] = useState("🇪🇸");

  useFocusEffect(
    useCallback(() => {
      async function load() {
        const p = await getProfile();
        setProfile(p);
        if (p) {
          const langInfo = LANGUAGES.find((l) => l.code === p.targetLanguage);
          setLangName(langInfo?.name ?? "Spanish");
          setLangFlag(langInfo?.flag ?? "🇪🇸");
        }
        const xp = await getTotalXP();
        setTotalXP(xp);
        const s = await getStreak();
        setStreak(s);
        const progress = await getLessonProgress();
        setLessonsCompleted(Object.values(progress).filter((p) => p.completed).length);
      }
      load();
    }, [])
  );

  async function handleLanguageChange(langCode: string) {
    if (!profile) return;
    if (Platform.OS !== "web") Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    const updated = { ...profile, targetLanguage: langCode };
    await saveProfile(updated);
    setProfile(updated);
    const langInfo = LANGUAGES.find((l) => l.code === langCode);
    setLangName(langInfo?.name ?? "Spanish");
    setLangFlag(langInfo?.flag ?? "🇪🇸");
  }

  async function handleGoalChange(minutes: number) {
    if (!profile) return;
    if (Platform.OS !== "web") Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    const updated = { ...profile, dailyGoalMinutes: minutes };
    await saveProfile(updated);
    setProfile(updated);
  }

  function handleReset() {
    Alert.alert(
      "Reset Progress",
      "Are you sure you want to reset all your progress? This cannot be undone.",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Reset",
          style: "destructive",
          onPress: async () => {
            await AsyncStorage.clear();
            router.replace("/onboarding" as any);
          },
        },
      ]
    );
  }

  async function handleLogout() {
    Alert.alert(
      "Sign Out",
      "Are you sure you want to sign out?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Sign Out",
          style: "destructive",
          onPress: async () => {
            await AsyncStorage.clear();
            router.replace("/auth/login" as any);
          },
        },
      ]
    );
  }

  const levelInfo = [
    { min: 0, max: 100, name: "Beginner" },
    { min: 100, max: 300, name: "Elementary" },
    { min: 300, max: 700, name: "Intermediate" },
    { min: 700, max: 1500, name: "Advanced" },
    { min: 1500, max: Infinity, name: "Expert" },
  ];
  const currentLevel = levelInfo.find((l) => totalXP >= l.min && totalXP < l.max) ?? levelInfo[0];

  return (
    <ScreenContainer>
      <View style={styles.header}>
        <Text style={[styles.headerTitle, { color: colors.foreground }]}>Profile</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Profile card */}
        <View style={[styles.profileCard, { backgroundColor: colors.primary }]}>
          <View style={styles.avatarCircle}>
            <Text style={styles.avatarEmoji}>👤</Text>
          </View>
          <Text style={styles.profileName}>{profile?.name ?? "Language Learner"}</Text>
          <Text style={styles.profileLevel}>{currentLevel.name} · {totalXP} XP</Text>
          <View style={styles.profileStats}>
            <View style={styles.profileStat}>
              <Text style={styles.profileStatValue}>{streak}🔥</Text>
              <Text style={styles.profileStatLabel}>Streak</Text>
            </View>
            <View style={styles.profileStatDivider} />
            <View style={styles.profileStat}>
              <Text style={styles.profileStatValue}>{lessonsCompleted}</Text>
              <Text style={styles.profileStatLabel}>Lessons</Text>
            </View>
            <View style={styles.profileStatDivider} />
            <View style={styles.profileStat}>
              <Text style={styles.profileStatValue}>{totalXP}</Text>
              <Text style={styles.profileStatLabel}>XP</Text>
            </View>
          </View>
        </View>

        {/* Language selection */}
        <View style={[styles.section, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Learning Language</Text>
          <View style={styles.languageGrid}>
            {LANGUAGES.map((lang) => {
              const isSelected = profile?.targetLanguage === lang.code;
              return (
                <Pressable
                  key={lang.code}
                  onPress={() => handleLanguageChange(lang.code)}
                  style={[
                    styles.languageChip,
                    {
                      backgroundColor: isSelected ? `${colors.primary}15` : colors.background,
                      borderColor: isSelected ? colors.primary : colors.border,
                    },
                  ]}
                >
                  <Text style={styles.languageFlag}>{lang.flag}</Text>
                  <Text style={[styles.languageName, { color: isSelected ? colors.primary : colors.foreground }]}>
                    {lang.name}
                  </Text>
                  {isSelected && <Text style={[styles.languageCheck, { color: colors.primary }]}>✓</Text>}
                </Pressable>
              );
            })}
          </View>
        </View>

        {/* Daily goal */}
        <View style={[styles.section, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Daily Goal</Text>
          <View style={styles.goalOptions}>
            {[5, 10, 15, 20, 30].map((mins) => {
              const isSelected = profile?.dailyGoalMinutes === mins;
              return (
                <Pressable
                  key={mins}
                  onPress={() => handleGoalChange(mins)}
                  style={[
                    styles.goalChip,
                    {
                      backgroundColor: isSelected ? colors.primary : colors.background,
                      borderColor: isSelected ? colors.primary : colors.border,
                    },
                  ]}
                >
                  <Text style={[styles.goalChipText, { color: isSelected ? "#fff" : colors.foreground }]}>
                    {mins} min
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </View>

        {/* Appearance */}
        <View style={[styles.section, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Appearance</Text>
          <View style={styles.settingRow}>
            <View style={styles.settingInfo}>
              <Text style={[styles.settingLabel, { color: colors.foreground }]}>Dark Mode</Text>
              <Text style={[styles.settingDesc, { color: colors.muted }]}>Switch between light and dark theme</Text>
            </View>
            <Switch
              value={colorScheme === "dark"}
              onValueChange={(val) => {
                if (Platform.OS !== "web") Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
                setColorScheme(val ? "dark" : "light");
              }}
              trackColor={{ false: colors.border, true: colors.primary }}
              thumbColor="#fff"
            />
          </View>
        </View>

        {/* Quick actions */}
        <View style={[styles.section, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Quick Actions</Text>
          {[
            {
              icon: "book.fill" as const,
              label: "Continue Learning",
              desc: "Go to your lessons",
              color: colors.primary,
              onPress: () => router.push("/(tabs)/lessons" as any),
            },
            {
              icon: "waveform" as const,
              label: "Speech Practice",
              desc: "Practice pronunciation",
              color: "#10B981",
              onPress: () => router.push(`/speech/${profile?.targetLanguage ?? "es"}` as any),
            },
            {
              icon: "brain" as const,
              label: "AI Tutor Chat",
              desc: "Get personalized help",
              color: "#8B5CF6",
              onPress: () => router.push("/ai-tutor" as any),
            },
          ].map((action) => (
            <Pressable
              key={action.label}
              onPress={action.onPress}
              style={({ pressed }) => [
                styles.actionRow,
                { borderTopColor: colors.border, opacity: pressed ? 0.7 : 1 },
              ]}
            >
              <View style={[styles.actionIcon, { backgroundColor: `${action.color}15` }]}>
                <IconSymbol name={action.icon} size={20} color={action.color} />
              </View>
              <View style={styles.actionInfo}>
                <Text style={[styles.actionLabel, { color: colors.foreground }]}>{action.label}</Text>
                <Text style={[styles.actionDesc, { color: colors.muted }]}>{action.desc}</Text>
              </View>
              <IconSymbol name="chevron.right" size={16} color={colors.muted} />
            </Pressable>
          ))}
        </View>

        {/* Danger zone */}
        <Pressable
          onPress={handleReset}
          style={[styles.resetButton, { borderColor: colors.error }]}
        >
          <Text style={[styles.resetButtonText, { color: colors.error }]}>Reset All Progress</Text>
        </Pressable>

        {/* Logout Button */}
        <Pressable
          onPress={handleLogout}
          style={[styles.logoutButton, { backgroundColor: colors.error }]}
        >
          <IconSymbol name="arrow.left" size={18} color="#fff" />
          <Text style={styles.logoutButtonText}>Sign Out</Text>
        </Pressable>

        <Text style={[styles.versionText, { color: colors.muted }]}>InnovaTech Language Learn v1.0.0</Text>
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
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 40,
    gap: 16,
  },
  profileCard: {
    padding: 24,
    borderRadius: 24,
    alignItems: "center",
    gap: 8,
  },
  avatarCircle: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: "rgba(255,255,255,0.2)",
    alignItems: "center",
    justifyContent: "center",
  },
  avatarEmoji: {
    fontSize: 36,
  },
  profileName: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "700",
  },
  profileLevel: {
    color: "rgba(255,255,255,0.8)",
    fontSize: 14,
  },
  profileStats: {
    flexDirection: "row",
    marginTop: 8,
    gap: 24,
    alignItems: "center",
  },
  profileStat: {
    alignItems: "center",
    gap: 2,
  },
  profileStatValue: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "800",
  },
  profileStatLabel: {
    color: "rgba(255,255,255,0.7)",
    fontSize: 12,
  },
  profileStatDivider: {
    width: 1,
    height: 32,
    backgroundColor: "rgba(255,255,255,0.3)",
  },
  section: {
    padding: 16,
    borderRadius: 20,
    borderWidth: 1,
    gap: 12,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "700",
  },
  languageGrid: {
    gap: 8,
  },
  languageChip: {
    flexDirection: "row",
    alignItems: "center",
    padding: 12,
    borderRadius: 12,
    borderWidth: 1.5,
    gap: 10,
  },
  languageFlag: {
    fontSize: 22,
  },
  languageName: {
    flex: 1,
    fontSize: 15,
    fontWeight: "500",
  },
  languageCheck: {
    fontSize: 16,
    fontWeight: "700",
  },
  goalOptions: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  goalChip: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 12,
    borderWidth: 1.5,
  },
  goalChipText: {
    fontSize: 14,
    fontWeight: "600",
  },
  settingRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  settingInfo: {
    flex: 1,
    gap: 2,
  },
  settingLabel: {
    fontSize: 15,
    fontWeight: "600",
  },
  settingDesc: {
    fontSize: 12,
  },
  actionRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingTop: 12,
    borderTopWidth: 0.5,
  },
  actionIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  actionInfo: {
    flex: 1,
  },
  actionLabel: {
    fontSize: 15,
    fontWeight: "600",
  },
  actionDesc: {
    fontSize: 12,
    marginTop: 2,
  },
  resetButton: {
    padding: 16,
    borderRadius: 14,
    borderWidth: 1.5,
    alignItems: "center",
  },
  resetButtonText: {
    fontSize: 15,
    fontWeight: "600",
  },
  logoutButton: {
    flexDirection: "row",
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    marginTop: 12,
  },
  logoutButtonText: {
    fontSize: 15,
    fontWeight: "700",
    color: "#fff",
  },
  versionText: {
    textAlign: "center",
    fontSize: 12,
  },
});

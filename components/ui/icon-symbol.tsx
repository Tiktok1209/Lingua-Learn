import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { SymbolWeight, SymbolViewProps } from "expo-symbols";
import { ComponentProps } from "react";
import { OpaqueColorValue, type StyleProp, type TextStyle } from "react-native";

type IconMapping = Record<SymbolViewProps["name"], ComponentProps<typeof MaterialIcons>["name"]>;
type IconSymbolName = keyof typeof MAPPING;

const MAPPING = {
  // Navigation
  "house.fill": "home",
  "book.fill": "menu-book",
  "mic.fill": "mic",
  "chart.bar.fill": "bar-chart",
  "person.fill": "person",
  // Actions
  "paperplane.fill": "send",
  "chevron.left.forwardslash.chevron.right": "code",
  "chevron.right": "chevron-right",
  "chevron.left": "chevron-left",
  "xmark": "close",
  "checkmark": "check",
  "checkmark.circle.fill": "check-circle",
  "star.fill": "star",
  "flame.fill": "local-fire-department",
  "bolt.fill": "bolt",
  "trophy.fill": "emoji-events",
  "lock.fill": "lock",
  "lock.open.fill": "lock-open",
  "play.fill": "play-arrow",
  "pause.fill": "pause",
  "arrow.clockwise": "refresh",
  "arrow.left": "arrow-back",
  "arrow.right": "arrow-forward",
  "waveform": "graphic-eq",
  "brain.head.profile": "psychology",
  "sparkles": "auto-awesome",
  "gear": "settings",
  "bell.fill": "notifications",
  "moon.fill": "dark-mode",
  "sun.max.fill": "light-mode",
  "info.circle": "info",
  "questionmark.circle": "help",
  "pencil": "edit",
  "trash.fill": "delete",
  "plus": "add",
  "minus": "remove",
  "magnifyingglass": "search",
  "globe": "language",
  "target": "track-changes",
  "calendar": "calendar-today",
  "clock.fill": "schedule",
  "repeat": "repeat",
  "shuffle": "shuffle",
  "volume.3.fill": "volume-up",
  "volume.slash.fill": "volume-off",
  "mic.slash.fill": "mic-off",
  "bubble.left.fill": "chat-bubble",
  "text.bubble.fill": "chat",
  "lightbulb.fill": "lightbulb",
  "exclamationmark.circle.fill": "error",
  "xmark.circle.fill": "cancel",
  "brain": "psychology",
  "person.crop.circle.fill": "account-circle",
} as unknown as IconMapping;

export function IconSymbol({
  name,
  size = 24,
  color,
  style,
}: {
  name: IconSymbolName;
  size?: number;
  color: string | OpaqueColorValue;
  style?: StyleProp<TextStyle>;
  weight?: SymbolWeight;
}) {
  return <MaterialIcons color={color} size={size} name={MAPPING[name]} style={style} />;
}

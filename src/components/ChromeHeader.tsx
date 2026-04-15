import { Image } from "expo-image";
import {
  Pressable,
  StyleSheet,
  Text,
  View,
  type StyleProp,
  type ViewStyle,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

type Props = {
  style?: StyleProp<ViewStyle>;
  backUri?: string;
  mailFillUri: string;
  showBack?: boolean;
  onBack?: () => void;
  onMail?: () => void;
  onAdd?: () => void;
};

/** Top-right pill + FAB; optional back — aligned with Figma chrome across screens. */
export function ChromeHeader({
  style,
  backUri,
  mailFillUri,
  showBack = true,
  onBack,
  onMail,
  onAdd,
}: Props) {
  const insets = useSafeAreaInsets();
  return (
    <View style={[styles.row, { paddingTop: insets.top + 6 }, style]}>
      {showBack && backUri && onBack ? (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Go back"
          onPress={onBack}
          style={styles.backHit}
        >
          <Image source={{ uri: backUri }} style={styles.backIcon} contentFit="contain" />
        </Pressable>
      ) : (
        <View style={styles.backHit} />
      )}
      <View style={{ flex: 1 }} />
      <View style={styles.pillWrap}>
        <View style={styles.pillBg} />
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Mailbox"
          onPress={onMail}
          style={styles.mailHit}
        >
          <Image
            source={{ uri: mailFillUri }}
            style={styles.mailIcon}
            contentFit="contain"
          />
        </Pressable>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Add"
          onPress={onAdd}
          style={styles.fabHit}
        >
          <View style={styles.fabOuter}>
            <Text style={styles.plus}>+</Text>
          </View>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    zIndex: 20,
  },
  backHit: { width: 44, height: 44, justifyContent: "center" },
  backIcon: { width: 28, height: 28 },
  pillWrap: {
    flexDirection: "row",
    alignItems: "center",
    height: 44,
  },
  pillBg: {
    position: "absolute",
    left: 0,
    right: 58,
    top: 1,
    height: 42,
    borderRadius: 100,
    backgroundColor: "rgba(0,0,0,0.16)",
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: "rgba(255,255,255,0.2)",
  },
  mailHit: {
    width: 88,
    height: 44,
    justifyContent: "center",
    alignItems: "center",
  },
  mailIcon: { width: 35, height: 35 },
  fabHit: { marginLeft: -8 },
  fabOuter: {
    width: 70,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#f4f4f4",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 6,
    elevation: 4,
  },
  plus: {
    fontSize: 28,
    lineHeight: 32,
    fontWeight: "300",
    color: "#222",
    marginTop: -2,
  },
});

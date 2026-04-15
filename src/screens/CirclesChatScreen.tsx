import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useNavigation } from "@react-navigation/native";
import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { ChromeHeader } from "../components/ChromeHeader";
import { CHAT } from "../constants/figmaAssets";
import type { RootStackParamList } from "../navigation/types";
import { useDesignScale } from "../hooks/useDesignScale";

type Nav = NativeStackNavigationProp<RootStackParamList>;

const MESSAGES: { side: "in" | "out"; text: string; time?: string }[] = [
  { side: "in", text: "Do yall know a good hiking spot? Im itching to just be outside after being cooped up inside all day", time: "1 FEB 12:00" },
  { side: "out", text: "Oh ive heard ijams is pretty decent and its nearby, which is a win!" },
  { side: "in", text: "perf thx" },
  { side: "out", text: "hey i know that a lot of yalll went to the quarry, im going this weekend and was wondering if yall were free and wanted to go with???", time: "08:12" },
  { side: "in", text: "are y’all otw yet??", time: "08:43" },
  { side: "out", text: "ya sry im running late" },
];

export function CirclesChatScreen() {
  const navigation = useNavigation<Nav>();
  const { sx, width } = useDesignScale();
  const insets = useSafeAreaInsets();

  return (
    <View style={styles.root}>
      <Image source={{ uri: CHAT.noisyGradients }} style={StyleSheet.absoluteFill} contentFit="cover" />
      <LinearGradient
        colors={["rgba(167,234,195,0.4)", "rgba(44,181,232,0.35)"]}
        style={StyleSheet.absoluteFill}
      />
      <ChromeHeader
        backUri={CHAT.back}
        mailFillUri={CHAT.mailFill}
        onBack={() => navigation.goBack()}
        onMail={() => navigation.navigate("Mailbox")}
        onAdd={() => navigation.navigate("SendRec")}
        style={{ position: "absolute", top: 0, left: 0, right: 0, zIndex: 3 }}
      />
      <View style={[styles.clusterRow, { top: insets.top + 36 }]}>
        <View style={styles.miniCluster}>
          {[CHAT.clusterAva1, CHAT.clusterAva2, CHAT.clusterAva3, CHAT.clusterAva4].map((u, i) => (
            <Image key={i} source={{ uri: u }} style={styles.miniAva} />
          ))}
        </View>
      </View>
      <View style={[styles.chatShell, { width: width - 32 * sx, marginTop: 100 }]}>
        <Image source={{ uri: CHAT.overlay }} style={StyleSheet.absoluteFill} contentFit="cover" />
        <ScrollView
          style={styles.scroll}
          contentContainerStyle={{ padding: 14, paddingBottom: 100 }}
          showsVerticalScrollIndicator={false}
        >
          {MESSAGES.map((m, i) => (
            <View key={i} style={{ marginBottom: 12 }}>
              {m.time ? (
                <Text style={styles.time}>{m.time}</Text>
              ) : null}
              <View
                style={[
                  styles.bubble,
                  m.side === "out" ? styles.bubbleOut : styles.bubbleIn,
                ]}
              >
                <Text style={styles.bubbleText}>{m.text}</Text>
              </View>
            </View>
          ))}
        </ScrollView>
      </View>
      <View style={[styles.inputRow, { paddingBottom: insets.bottom + 10, paddingHorizontal: 16 }]}>
        <View style={styles.inputPill}>
          <Text style={styles.placeholder}>Write</Text>
        </View>
        <Image source={{ uri: CHAT.mic }} style={styles.iconBtn} contentFit="contain" />
        <View style={styles.sendBtn}>
          <Image source={{ uri: CHAT.sendIcon }} style={{ width: 22, height: 18 }} contentFit="contain" />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#5ec9b8" },
  clusterRow: { position: "absolute", left: 56, zIndex: 4, flexDirection: "row", alignItems: "center" },
  miniCluster: { flexDirection: "row", gap: 4, alignItems: "center" },
  miniAva: { width: 22, height: 22, borderRadius: 11 },
  chatShell: {
    alignSelf: "center",
    flex: 1,
    borderRadius: 24,
    overflow: "hidden",
    backgroundColor: "rgba(0,0,0,0.12)",
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: "rgba(255,255,255,0.2)",
  },
  scroll: { flex: 1 },
  time: {
    alignSelf: "center",
    color: "rgba(255,255,255,0.85)",
    fontSize: 12,
    marginBottom: 6,
    letterSpacing: 1,
  },
  bubble: {
    maxWidth: "92%",
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 20,
  },
  bubbleIn: { alignSelf: "flex-start", backgroundColor: "#373e4e" },
  bubbleOut: { alignSelf: "flex-end", backgroundColor: "#272a35" },
  bubbleText: { color: "#fff", fontSize: 13, lineHeight: 18, letterSpacing: 0.3 },
  inputRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
  },
  inputPill: {
    flex: 1,
    height: 40,
    borderRadius: 10,
    backgroundColor: "rgba(0,0,0,0.25)",
    justifyContent: "center",
    paddingHorizontal: 12,
  },
  placeholder: { color: "rgba(255,255,255,0.55)", fontSize: 14, letterSpacing: 1 },
  iconBtn: { width: 40, height: 40 },
  sendBtn: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: "#00ac83",
    alignItems: "center",
    justifyContent: "center",
  },
});

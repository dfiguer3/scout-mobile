import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useNavigation } from "@react-navigation/native";
import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { ChromeHeader } from "../components/ChromeHeader";
import { MAILBOX } from "../constants/figmaAssets";
import type { RootStackParamList } from "../navigation/types";
import { useDesignScale } from "../hooks/useDesignScale";

type Nav = NativeStackNavigationProp<RootStackParamList>;

const RECS = [
  { title: "Knoxville Museum...", from: "John-John", note: "“I saw this near you!”", photo: 0 },
  { title: "Kern’s Food Hall", from: "Liberty", note: "“there’s so much variety...”", photo: 1 },
  { title: "World’s Fair Park", from: "Jen", note: "“Lovely walk & so close...”", photo: 2 },
  { title: "Jack’s Coffee", from: "M", note: "“the chai reminded me...”", photo: 3 },
] as const;

export function MailboxScreen() {
  const navigation = useNavigation<Nav>();
  const { sx, width } = useDesignScale();

  return (
    <View style={styles.root}>
      <Image source={{ uri: MAILBOX.noisyGradients }} style={StyleSheet.absoluteFill} contentFit="cover" />
      <LinearGradient
        colors={["rgba(167,234,195,0.45)", "rgba(44,181,232,0.4)"]}
        style={StyleSheet.absoluteFill}
      />
      <Image
        source={{ uri: MAILBOX.overlay }}
        style={[StyleSheet.absoluteFill, { opacity: 0.2 }]}
        contentFit="cover"
      />
      <ChromeHeader
        backUri={MAILBOX.back}
        mailFillUri={MAILBOX.mailFill}
        onBack={() => navigation.goBack()}
        onMail={() => {}}
        onAdd={() => navigation.navigate("SendRec")}
        style={{ position: "absolute", top: 0, left: 0, right: 0, zIndex: 2 }}
      />
      <ScrollView
        contentContainerStyle={{ paddingTop: 96, paddingHorizontal: 16, paddingBottom: 32, width }}
        showsVerticalScrollIndicator={false}
      >
        <Text style={[styles.title, { fontSize: 48 * sx }]}>Incoming Recs</Text>
        <View style={[styles.listShell, { borderRadius: 24 * sx, marginTop: 16, paddingVertical: 16 }]}>
          {RECS.map((r, i) => (
            <View key={i} style={[styles.card, { marginHorizontal: 10, marginBottom: 14 }]}>
              <Image
                source={{ uri: MAILBOX.ticket }}
                style={styles.stub}
                contentFit="cover"
              />
              <View style={{ flex: 1, paddingHorizontal: 10 }}>
                <Text style={[styles.tTitle, { fontSize: 14 * sx }]}>{r.title}</Text>
                <Text style={[styles.tFrom, { fontSize: 12 * sx, marginTop: 4 }]}>From: {r.from}</Text>
                <Text style={[styles.tNote, { fontSize: 12 * sx, marginTop: 8 }]}>{r.note}</Text>
              </View>
              <Image
                source={{ uri: MAILBOX.photos[r.photo] }}
                style={styles.thumb}
                contentFit="cover"
              />
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#5ec9b8" },
  title: {
    color: "#fff",
    fontWeight: "900",
    lineHeight: 48,
    letterSpacing: -0.9,
    maxWidth: 300,
  },
  listShell: {
    backgroundColor: "rgba(0,0,0,0.16)",
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: "rgba(255,255,255,0.2)",
  },
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 14,
    paddingVertical: 8,
    paddingRight: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 2,
  },
  stub: { width: 36, height: 96, borderTopLeftRadius: 12, borderBottomLeftRadius: 12 },
  thumb: { width: 76, height: 76, borderRadius: 12 },
  tTitle: { fontWeight: "600", color: "#444" },
  tFrom: { color: "#555" },
  tNote: { fontStyle: "italic", color: "#2a52e8" },
});

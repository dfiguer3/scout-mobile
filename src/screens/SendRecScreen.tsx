import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useNavigation } from "@react-navigation/native";
import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { StyleSheet, Text, View } from "react-native";
import { ChromeHeader } from "../components/ChromeHeader";
import { SEND_REC } from "../constants/figmaAssets";
import type { RootStackParamList } from "../navigation/types";
import { useDesignScale } from "../hooks/useDesignScale";

type Nav = NativeStackNavigationProp<RootStackParamList>;

export function SendRecScreen() {
  const navigation = useNavigation<Nav>();
  const { sx } = useDesignScale();

  return (
    <View style={styles.root}>
      <Image source={{ uri: SEND_REC.noisyGradients }} style={StyleSheet.absoluteFill} contentFit="cover" />
      <LinearGradient
        colors={["rgba(167,234,195,0.45)", "rgba(44,181,232,0.35)"]}
        style={StyleSheet.absoluteFill}
      />
      <Image
        source={{ uri: SEND_REC.overlay }}
        style={[StyleSheet.absoluteFill, { opacity: 0.25 }]}
        contentFit="cover"
      />
      <ChromeHeader
        backUri={SEND_REC.back}
        mailFillUri={SEND_REC.mailFill}
        onBack={() => navigation.goBack()}
        onMail={() => navigation.navigate("Mailbox")}
        onAdd={() => {}}
        style={{ position: "absolute", top: 0, left: 0, right: 0, zIndex: 2 }}
      />
      <View style={[styles.card, { marginTop: 120, borderRadius: 20 * sx, padding: 16 * sx }]}>
        <Image
          source={{ uri: SEND_REC.ticketPhoto }}
          style={{ width: "100%", height: 220 * sx, borderRadius: 12 }}
          contentFit="cover"
        />
        <Text style={[styles.place, { fontSize: 15 * sx, marginTop: 12 }]}>Knoxville Museum of Art</Text>
        <Text style={[styles.meta, { fontSize: 13 * sx }]}>
          <Text style={styles.metaIt}>To: </Text>Mom{"   "}
          <Text style={styles.metaIt}>From: </Text>Me
        </Text>
        <Text style={[styles.quote, { fontSize: 12 * sx, marginTop: 8 }]}>
          “You’ll love it, there’s great art etc...”
        </Text>
      </View>
      <View style={[styles.bottomPanel, { marginHorizontal: 16, marginTop: 24, borderRadius: 24 * sx }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#5ec9b8" },
  card: {
    marginHorizontal: 20,
    backgroundColor: "rgba(255,255,255,0.92)",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius: 16,
    elevation: 6,
  },
  place: { fontWeight: "700", color: "#333" },
  meta: { color: "#333", marginTop: 6 },
  metaIt: { fontStyle: "italic", color: "rgba(27,70,7,0.8)" },
  quote: { fontStyle: "italic", color: "rgba(27,70,7,0.85)" },
  bottomPanel: {
    height: 200,
    backgroundColor: "rgba(0,0,0,0.16)",
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: "rgba(255,255,255,0.2)",
  },
});

import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import type { RouteProp } from "@react-navigation/native";
import { useNavigation, useRoute } from "@react-navigation/native";
import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { ChromeHeader } from "../components/ChromeHeader";
import { LOCATION } from "../constants/figmaAssets";
import type { RootStackParamList } from "../navigation/types";
import { useDesignScale } from "../hooks/useDesignScale";

type Nav = NativeStackNavigationProp<RootStackParamList>;
type LocRoute = RouteProp<RootStackParamList, "Location">;

const BODY =
  "Free entry, zero pretension. KMA is four floors of art sitting right next to World's Fair Park — rotating exhibits, a massive record-breaking glass sculpture, drop-in figure drawing nights, and a gift shop stocked with work from local artists that you'll actually want to buy. Whether you're there for the art or just need somewhere interesting to exist for a few hours, it delivers.";

const HOURS = "1050 World's Fair Park Dr · Always free · Tue–Sat 10–5, Sun 1–5";

const MORE = ["Ijams Nature Center", "Jacks Coffee", "Magpies Bakery", "Worlds Fair Park"] as const;

/** Location “alt 1” from Figma node 24:915. Alts 2–7 (31:453 … 31:837) share this shell; swap copy/assets from those nodes when refreshing MCP exports. */
export function LocationScreen() {
  const navigation = useNavigation<Nav>();
  const { params } = useRoute<LocRoute>();
  const variant = params?.variant ?? 1;
  const { sx, width } = useDesignScale();

  return (
    <View style={styles.root}>
      <Image source={{ uri: LOCATION.noisyGradients }} style={StyleSheet.absoluteFill} contentFit="cover" />
      <LinearGradient
        colors={["rgba(167,234,195,0.35)", "rgba(44,181,232,0.35)"]}
        style={StyleSheet.absoluteFill}
      />
      <Image
        source={{ uri: LOCATION.overlay }}
        style={[StyleSheet.absoluteFill, { opacity: 0.2 }]}
        contentFit="cover"
      />
      <ChromeHeader
        backUri={LOCATION.back}
        mailFillUri={LOCATION.mailFill}
        onBack={() => navigation.goBack()}
        onMail={() => navigation.navigate("Mailbox")}
        onAdd={() => navigation.navigate("SendRec")}
        style={{ position: "absolute", top: 0, left: 0, right: 0, zIndex: 3 }}
      />
      <ScrollView
        contentContainerStyle={{
          paddingTop: 88,
          paddingBottom: 32,
          width,
          paddingHorizontal: 14,
        }}
        showsVerticalScrollIndicator={false}
      >
        <Text style={[styles.screenTitle, { fontSize: 48 * sx }]}>
          On the Lookout
        </Text>
        <View style={styles.variantRow}>
          {[1, 2, 3, 4, 5, 6, 7].map((v) => (
            <Pressable
              key={v}
              onPress={() => navigation.navigate("Location", { variant: v })}
              style={[styles.variantChip, variant === v && styles.variantChipOn]}
            >
              <Text style={[styles.variantChipText, variant === v && styles.variantChipTextOn]}>{v}</Text>
            </Pressable>
          ))}
        </View>

        <View style={[styles.card, { borderRadius: 24 * sx, padding: 14 * sx, marginTop: 12 }]}>
          <Image
            source={{ uri: LOCATION.hero }}
            style={[styles.hero, { borderRadius: 24 * sx, height: 179 * sx }]}
            contentFit="cover"
          />
          <View style={styles.heroRow}>
            <Image
              source={{ uri: LOCATION.inset }}
              style={[styles.inset, { borderRadius: 16 * sx }]}
              contentFit="cover"
            />
            <View style={{ flex: 1, marginLeft: 10 }}>
              <Text style={[styles.placeTitle, { fontSize: 20 * sx }]}>Knoxville Museum of Art</Text>
              <View style={styles.ratingRow}>
                <Text style={styles.ratingText}>4.7</Text>
                <Text style={styles.star}>★★★★☆</Text>
                <Image source={{ uri: LOCATION.pinFill }} style={styles.smallIco} contentFit="contain" />
                <Image source={{ uri: LOCATION.sendFill }} style={styles.smallIco} contentFit="contain" />
              </View>
            </View>
          </View>
          <Text style={[styles.body, { fontSize: 12 * sx, marginTop: 14, lineHeight: 18 }]}>{BODY}</Text>
          <Image source={{ uri: LOCATION.line }} style={{ width: "100%", height: 2, marginVertical: 14 }} />
          <Text style={[styles.hours, { fontSize: 12 * sx }]}>{HOURS}</Text>
        </View>

        <View style={[styles.bottomCard, { borderRadius: 24 * sx, marginTop: 16, padding: 14 }]}>
          <Text style={[styles.moreTitle, { fontSize: 12 * sx }]}>More Locations in Your Circle:</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginTop: 12 }}>
            {[
              LOCATION.more1,
              LOCATION.more3,
              LOCATION.more2,
              LOCATION.more4,
            ].map((uri, i) => (
              <View key={i} style={{ marginRight: 10, alignItems: "center" }}>
                <Image source={{ uri }} style={styles.thumb} contentFit="cover" />
                <Text style={styles.caption}>{MORE[i]}</Text>
              </View>
            ))}
          </ScrollView>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#5ec9b8" },
  screenTitle: {
    color: "#fff",
    fontWeight: "900",
    lineHeight: 44,
    letterSpacing: -0.9,
    maxWidth: 320,
  },
  variantRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginTop: 10,
    marginBottom: 4,
  },
  variantChip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 100,
    backgroundColor: "rgba(255,255,255,0.2)",
  },
  variantChipOn: { backgroundColor: "rgba(255,255,255,0.95)" },
  variantChipText: { color: "#fff", fontSize: 12, fontWeight: "600" },
  variantChipTextOn: { color: "#1a7a8c" },
  card: {
    backgroundColor: "rgba(0,0,0,0.16)",
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: "rgba(255,255,255,0.2)",
  },
  hero: { width: "100%" },
  heroRow: { flexDirection: "row", marginTop: 12, alignItems: "flex-end" },
  inset: { width: 100, height: 136 },
  placeTitle: { color: "#fff", fontWeight: "700" },
  ratingRow: { flexDirection: "row", alignItems: "center", marginTop: 8, gap: 6 },
  ratingText: { color: "#f5f5f5", fontSize: 12 },
  star: { color: "#f5d742", fontSize: 12 },
  smallIco: { width: 18, height: 18, marginLeft: 4 },
  body: { color: "#fff" },
  hours: { color: "#fff" },
  bottomCard: {
    backgroundColor: "rgba(0,0,0,0.16)",
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: "rgba(255,255,255,0.2)",
  },
  moreTitle: { color: "#fff", fontWeight: "600" },
  thumb: { width: 60, height: 70, borderRadius: 8 },
  caption: { color: "#fff", fontSize: 8, marginTop: 4, maxWidth: 72, textAlign: "center" },
});

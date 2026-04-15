import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useNavigation } from "@react-navigation/native";
import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { ChromeHeader } from "../components/ChromeHeader";
import { HOME, MAP } from "../constants/figmaAssets";
import type { RootStackParamList } from "../navigation/types";
import { useDesignScale } from "../hooks/useDesignScale";

type Nav = NativeStackNavigationProp<RootStackParamList>;

export function HomeScreen() {
  const navigation = useNavigation<Nav>();
  const { sx, sy, width } = useDesignScale();
  const insets = useSafeAreaInsets();
  const h = 852 * sy;

  return (
    <View style={[styles.root, { minHeight: h }]}>
      <Image
        source={{ uri: HOME.noisyGradients }}
        style={StyleSheet.absoluteFill}
        contentFit="cover"
        pointerEvents="none"
      />
      <LinearGradient
        colors={["rgba(44,181,232,0.15)", "rgba(0,0,0,0.05)"]}
        style={StyleSheet.absoluteFill}
        pointerEvents="none"
      />
      <ChromeHeader
        showBack={false}
        mailFillUri={MAP.mailFill}
        onMail={() => navigation.navigate("Mailbox")}
        onAdd={() => navigation.navigate("SendRec")}
        style={{ position: "absolute", top: 0, left: 0, right: 0, zIndex: 10 }}
      />
      <Pressable
        accessibilityLabel="Menu"
        onPress={() => {}}
        style={[styles.menuBtn, { top: insets.top + 10, left: 16 }]}
      >
        <Image source={{ uri: HOME.menuDots }} style={styles.menuOuter} />
        <View style={styles.menuCol}>
          <Image source={{ uri: HOME.dot }} style={styles.menuDot} />
          <Image source={{ uri: HOME.dot }} style={styles.menuDot} />
          <Image source={{ uri: HOME.dot }} style={styles.menuDot} />
        </View>
      </Pressable>

      <ScrollView
        contentContainerStyle={{
          width,
          minHeight: h,
          paddingTop: insets.top + 52,
          paddingBottom: insets.bottom + 24,
        }}
        showsVerticalScrollIndicator={false}
      >
        <Text style={[styles.title, { fontSize: 48 * sx, marginLeft: 15 * sx, marginTop: 24 * sy }]}>
          Scout
        </Text>

        <Text
          style={[
            styles.sectionLabel,
            { fontSize: 16 * sx, marginLeft: 22 * sx, marginTop: 18 * sy },
          ]}
        >
          Upcoming Plans:
        </Text>

        <View style={[styles.plansRow, { marginTop: 8 * sy, paddingHorizontal: 11 * sx }]}>
          <View style={[styles.plansCard, { width: 190 * sx, borderRadius: 24 * sx }]}>
            <View style={[styles.planBlock, { backgroundColor: "#a9c7f0", height: 67 * sy }]}>
              <Text style={[styles.planTitle, { fontSize: 14 * sx }]}>Coffee Date w/Emily</Text>
              <Text style={[styles.planSub, { fontSize: 12 * sx }]}>@Those Guys Cafe</Text>
              <Text style={[styles.planNote, { fontSize: 10 * sx, marginTop: 4 }]}>
                “Jaz said to try the Blueberry Matcha”
              </Text>
            </View>
            <View style={[styles.planBlock, { backgroundColor: "#e9f0a9", height: 101 * sy }]}>
              <Text style={[styles.planTitle, { fontSize: 14 * sx }]}>Study Session</Text>
              <Text style={[styles.planSub, { fontSize: 12 * sx }]}>@Jacks</Text>
              <Text style={[styles.planNote, { fontSize: 10 * sx, marginTop: 4 }]}>
                Meet up w/ AI group @Jacks on Gay st
              </Text>
            </View>
            <View style={[styles.planBlock, { backgroundColor: "#a6e39a", height: 67 * sy }]}>
              <Text style={[styles.planTitle, { fontSize: 14 * sx }]}>Hike</Text>
              <Text style={[styles.planSub, { fontSize: 12 * sx }]}>@Ijams Nature Center</Text>
              <Text style={[styles.planNote, { fontSize: 10 * sx, marginTop: 4 }]}>
                “Cam said to go on trail 2 to see the river; very pretty”
              </Text>
            </View>
          </View>

          <View style={{ flex: 1, marginLeft: 8 * sx, alignItems: "flex-end" }}>
            <Pressable
              onPress={() => navigation.navigate("Map")}
              style={[styles.recsPill, { paddingHorizontal: 14 * sx, height: 40 * sy }]}
            >
              <Text style={[styles.recsPillText, { fontSize: 16 * sx }]}>Your Recs</Text>
              <Image
                source={{ uri: HOME.chevronSmall }}
                style={{ width: 14 * sx, height: 14 * sy, marginLeft: 6 }}
              />
            </Pressable>
            <Pressable onPress={() => navigation.navigate("Map")} style={{ marginTop: 12 * sy }}>
              <View style={[styles.mapThumb, { width: 157 * sx, height: 170 * sy, borderRadius: 37 * sx }]}>
                <Image
                  source={{ uri: HOME.mapThumb }}
                  style={StyleSheet.absoluteFill}
                  contentFit="cover"
                />
              </View>
            </Pressable>
          </View>
        </View>

        <Pressable
          onPress={() => navigation.navigate("Circles")}
          style={[
            styles.circlesCard,
            {
              marginHorizontal: 18 * sx,
              marginTop: 28 * sy,
              borderRadius: 24 * sx,
              padding: 16 * sx,
            },
          ]}
        >
          <Pressable
            onPress={() => navigation.navigate("Circles")}
            style={[styles.moreCirclesPill, { borderRadius: 100 }]}
          >
            <Text style={[styles.moreCirclesText, { fontSize: 24 * sx }]}>More Circles</Text>
            <Image source={{ uri: HOME.backChevron }} style={{ width: 18 * sx, height: 18 * sy }} />
          </Pressable>
          <Text style={[styles.circleTitle, { fontSize: 24 * sx, marginTop: 12 }]}>
            Devious explorers
          </Text>
          <Pressable onPress={() => navigation.navigate("CirclesChat")} style={{ alignSelf: "center", marginTop: 8 }}>
            <View style={[styles.avatarCluster, { width: 191 * sx, height: 191 * sx, borderRadius: 999 }]}>
              <Image source={{ uri: HOME.avatar1 }} style={[styles.ava, { top: "8%", left: "28%" }]} />
              <Image source={{ uri: HOME.avatar2 }} style={[styles.ava, { top: "8%", right: "28%" }]} />
              <Image source={{ uri: HOME.avatar3 }} style={[styles.ava, { bottom: "12%", left: "18%" }]} />
              <Image source={{ uri: HOME.avatar4 }} style={[styles.ava, { bottom: "12%", right: "18%" }]} />
            </View>
          </Pressable>
        </Pressable>

      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#2cb5e8" },
  menuBtn: { position: "absolute", zIndex: 12, width: 44, height: 44 },
  menuOuter: { width: 40, height: 40, position: "absolute" },
  menuCol: { position: "absolute", left: 18, top: 9, gap: 5 },
  menuDot: { width: 4, height: 4 },
  title: {
    color: "#fff",
    fontWeight: "900",
    letterSpacing: -0.9,
  },
  sectionLabel: { color: "#fff", fontWeight: "600", letterSpacing: -0.3 },
  plansRow: { flexDirection: "row", alignItems: "flex-start" },
  plansCard: {
    backgroundColor: "rgba(0,0,0,0.16)",
    padding: 11,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: "rgba(255,255,255,0.2)",
  },
  planBlock: {
    borderRadius: 16,
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginBottom: 8,
  },
  planTitle: { fontWeight: "600", color: "#111", textDecorationLine: "underline" },
  planSub: { color: "#111", marginTop: 2 },
  planNote: { color: "#111", fontStyle: "italic", marginTop: 4, lineHeight: 14 },
  recsPill: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.16)",
    borderRadius: 100,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: "rgba(255,255,255,0.2)",
  },
  recsPillText: { color: "#fff", fontWeight: "600" },
  mapThumb: { overflow: "hidden" },
  circlesCard: {
    backgroundColor: "rgba(0,0,0,0.16)",
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: "rgba(255,255,255,0.2)",
  },
  moreCirclesPill: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    backgroundColor: "rgba(255,255,255,0.08)",
    paddingVertical: 8,
    paddingHorizontal: 14,
    gap: 8,
  },
  moreCirclesText: { color: "#fff", fontWeight: "500" },
  circleTitle: { color: "#fff", fontWeight: "500", textAlign: "center" },
  avatarCluster: {
    backgroundColor: "rgba(255,255,255,0.08)",
    position: "relative",
    overflow: "hidden",
  },
  ava: {
    position: "absolute",
    width: 56,
    height: 56,
    borderRadius: 28,
  },
});

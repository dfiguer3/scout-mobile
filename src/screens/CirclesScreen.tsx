import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useNavigation } from "@react-navigation/native";
import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { ChromeHeader } from "../components/ChromeHeader";
import { CIRCLES } from "../constants/figmaAssets";
import type { RootStackParamList } from "../navigation/types";
import { useDesignScale } from "../hooks/useDesignScale";

type Nav = NativeStackNavigationProp<RootStackParamList>;

function CircleCluster({
  uris,
  sx,
  onPress,
}: {
  uris: readonly string[];
  sx: number;
  onPress: () => void;
}) {
  const size = 149 * sx;
  return (
    <Pressable onPress={onPress} style={{ alignItems: "center", marginVertical: 18 * sx }}>
      <Image
        source={{ uri: CIRCLES.logo }}
        style={{ width: 120 * sx, height: 100 * sx, opacity: 0.9 }}
        contentFit="contain"
      />
      <View
        style={[
          styles.clusterGlass,
          {
            width: size,
            height: size,
            borderRadius: size / 2,
            marginTop: -36 * sx,
          },
        ]}
      >
        <View style={styles.avatarGrid}>
          {uris.map((u, i) => (
            <Image key={i} source={{ uri: u }} style={styles.clusterAva} contentFit="cover" />
          ))}
        </View>
      </View>
      <Text style={[styles.arcLabel, { fontSize: 15 * sx, marginTop: 8 }]}>Devious Explorers</Text>
    </Pressable>
  );
}

export function CirclesScreen() {
  const navigation = useNavigation<Nav>();
  const { sx, width } = useDesignScale();

  return (
    <View style={styles.root}>
      <Image source={{ uri: CIRCLES.noisyGradients }} style={StyleSheet.absoluteFill} contentFit="cover" />
      <LinearGradient
        colors={["rgba(167,234,195,0.35)", "rgba(44,181,232,0.25)"]}
        style={StyleSheet.absoluteFill}
      />
      <Image
        source={{ uri: CIRCLES.overlay }}
        style={[StyleSheet.absoluteFill, { opacity: 0.2 }]}
        contentFit="cover"
      />
      <ChromeHeader
        backUri={CIRCLES.back}
        mailFillUri={CIRCLES.mailFill}
        onBack={() => navigation.goBack()}
        onMail={() => navigation.navigate("Mailbox")}
        onAdd={() => navigation.navigate("SendRec")}
        style={{ position: "absolute", top: 0, left: 0, right: 0, zIndex: 2 }}
      />
      <ScrollView
        contentContainerStyle={{
          width,
          paddingTop: 100,
          paddingBottom: 40,
          alignItems: "stretch",
        }}
      >
        <Text style={[styles.title, { fontSize: 48 * sx, paddingHorizontal: 15 }]}>
          Your{"\n"}Circles
        </Text>
        {CIRCLES.clusters.map((uris, idx) => (
          <CircleCluster
            key={idx}
            uris={uris}
            sx={sx}
            onPress={() => navigation.navigate("CirclesChat")}
          />
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#7ad4c8" },
  title: {
    color: "#fff",
    fontWeight: "900",
    lineHeight: 48,
    letterSpacing: -0.9,
  },
  clusterGlass: {
    backgroundColor: "rgba(0,0,0,0.08)",
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: "rgba(255,255,255,0.25)",
    alignItems: "center",
    justifyContent: "center",
  },
  avatarGrid: {
    width: "78%",
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: 8,
  },
  clusterAva: {
    width: 44,
    height: 44,
    borderRadius: 22,
  },
  arcLabel: { color: "#fff", fontWeight: "500", textAlign: "center" },
});

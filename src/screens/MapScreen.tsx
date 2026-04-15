import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useNavigation } from "@react-navigation/native";
import { Image } from "expo-image";
import {
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { ChromeHeader } from "../components/ChromeHeader";
import { MAP } from "../constants/figmaAssets";
import type { RootStackParamList } from "../navigation/types";
import { useDesignScale } from "../hooks/useDesignScale";

type Nav = NativeStackNavigationProp<RootStackParamList>;

export function MapScreen() {
  const navigation = useNavigation<Nav>();
  const { sx, sy, width, height } = useDesignScale();
  const insets = useSafeAreaInsets();

  return (
    <View style={styles.root}>
      <View style={[styles.mapWrap, { top: 62 * sy }]}>
        <Image
          source={{ uri: MAP.routeMap }}
          style={[styles.mapImg, { width: width * 1.05, height: height * 0.82 }]}
          contentFit="cover"
        />
      </View>
      <Image
        source={{ uri: MAP.overlay }}
        pointerEvents="none"
        style={[StyleSheet.absoluteFill, { opacity: 0.35 }]}
        contentFit="cover"
      />
      <ChromeHeader
        backUri={MAP.back}
        mailFillUri={MAP.mailFill}
        onBack={() => navigation.goBack()}
        onMail={() => navigation.navigate("Mailbox")}
        onAdd={() => navigation.navigate("SendRec")}
        style={{ position: "absolute", top: 0, left: 0, right: 0, zIndex: 5 }}
      />
      <View
        style={[
          styles.sheet,
          {
            width,
            paddingBottom: insets.bottom + 12,
            paddingTop: 12,
            paddingHorizontal: 16,
            borderTopLeftRadius: 25,
            borderTopRightRadius: 25,
          },
        ]}
      >
        <Text style={styles.sheetTitle}>
          John C. Hodges Library, Volunt... →{"\n"}
          Knoxville Museum of Art, World...
        </Text>
        <Pressable onPress={() => navigation.navigate("Location", { variant: 1 })}>
          <Image
            source={{ uri: MAP.photo }}
            style={[styles.sheetPhoto, { width: 163 * sx, height: 94 * sy }]}
            contentFit="cover"
          />
        </Pressable>
        <Text style={styles.sheetMeta}>0.7 miles • 16 min • walk</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#e8eef2" },
  mapWrap: {
    ...StyleSheet.absoluteFillObject,
    left: 0,
    right: 0,
    overflow: "hidden",
  },
  mapImg: { position: "absolute", left: -12, top: 0 },
  sheet: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "#fff",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 12,
  },
  sheetTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: "#333",
    marginBottom: 8,
  },
  sheetPhoto: { borderRadius: 8, marginVertical: 4 },
  sheetMeta: { fontSize: 12, color: "#666", marginTop: 4 },
});

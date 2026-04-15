import "react-native-gesture-handler";
import { NavigationContainer, DefaultTheme } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { CirclesChatScreen } from "./src/screens/CirclesChatScreen";
import { CirclesScreen } from "./src/screens/CirclesScreen";
import { HomeScreen } from "./src/screens/HomeScreen";
import { LocationScreen } from "./src/screens/LocationScreen";
import { MailboxScreen } from "./src/screens/MailboxScreen";
import { MapScreen } from "./src/screens/MapScreen";
import { SendRecScreen } from "./src/screens/SendRecScreen";
import type { RootStackParamList } from "./src/navigation/types";

const Stack = createNativeStackNavigator<RootStackParamList>();

const navTheme = {
  ...DefaultTheme,
  colors: { ...DefaultTheme.colors, background: "#ffffff" },
};

export default function App() {
  return (
    <SafeAreaProvider>
    <NavigationContainer theme={navTheme}>
      <StatusBar style="light" />
      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{ headerShown: false, animation: "slide_from_right" }}
      >
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Map" component={MapScreen} />
        <Stack.Screen name="Circles" component={CirclesScreen} />
        <Stack.Screen name="CirclesChat" component={CirclesChatScreen} />
        <Stack.Screen name="SendRec" component={SendRecScreen} />
        <Stack.Screen name="Mailbox" component={MailboxScreen} />
        <Stack.Screen name="Location" component={LocationScreen} />
      </Stack.Navigator>
    </NavigationContainer>
    </SafeAreaProvider>
  );
}

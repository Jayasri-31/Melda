////////////////////////////
import { Stack } from "expo-router";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { View } from "react-native";

export default function Layout() {
  return (
    <SafeAreaProvider>

      {/* FULL BACKGROUND */}
      <View style={{ flex: 1, backgroundColor: "#F0D9B5" }}>

        {/* STATUS BAR STYLE */}
        <StatusBar style="dark" backgroundColor="#F0D9B5" />

        {/* SAFE AREA ONLY IF NEEDED */}
        <SafeAreaView style={{ flex: 1 }} edges={["top","bottom"]}>
          <Stack screenOptions={{ headerShown: false }} />
        </SafeAreaView>

      </View>

    </SafeAreaProvider>
  );
}
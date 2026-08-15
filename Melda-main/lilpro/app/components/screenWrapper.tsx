import { View } from "react-native";
import { StatusBar } from "expo-status-bar";
import { SafeAreaView } from "react-native-safe-area-context";

export default function ScreenWrapper({ children, bg = "#fff", barStyle = "dark" }) {
  return (
    <View style={{ flex: 1, backgroundColor: bg }}>
      
      {/* top status bar color */}
      <StatusBar style={barStyle} backgroundColor={bg} />

      {/* page content */}
      <View style={{ flex: 1 }}>
        {children}
      </View>

      {/* 👇 bottom safe area (important) */}
      <SafeAreaView edges={["bottom"]} style={{ backgroundColor: bg }} />
    </View>
  );
}
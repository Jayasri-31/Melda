
import React from "react";
import { useRouter } from "expo-router";
import { ScrollView, StyleSheet, Text, View, TouchableOpacity } from "react-native";
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';
import SectionTwo from "./section2Home";
import SectionOne from "./sectionhome"; 
import ScreenWrapper from "../../components/screenWrapper";

export default function HomeScreen() {
  const router = useRouter(); // ✅ initialize router

  const onPressFeature = (feature) => {
    switch (feature) {
      case "profile":
        router.push("./profile"); // ✅ same folder navigation
        break;
      default:
        alert(`Clicked ${feature}`);
    }
  };

  return (
     <ScreenWrapper bg="#F0D9B5" barStyle="dark">
    <ScrollView contentContainerStyle={styles.scrollContainer}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.profileContainer}>

          <TouchableOpacity onPress={() => onPressFeature("profile")}>
            <FontAwesome6 name="user-circle" size={24} color="#000000" />
          </TouchableOpacity>

        </View>
      </View>

      {/* Sections */}
      <SectionOne />
      <SectionTwo />
    </ScrollView>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  scrollContainer: {
    padding: 10,
    backgroundColor: "#F0D9B5",
  },
  header: {
    flexDirection: "row",
    justifyContent: "flex-end",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 12,
    backgroundColor: "#B77466",
    borderRadius: 12,
    marginBottom: 15,
  },
  profileContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  profileName: {
    fontSize: 16,
    fontWeight: "600",
    color: "#59332d",
    marginRight: 8,
  },
});
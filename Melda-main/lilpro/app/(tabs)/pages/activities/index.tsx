import { router } from "expo-router";
import React, { useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const CBT_ACTIVITIES = [
  { id: "cognitive_restructuring", title: "Cognitive Restructuring / Reframing" },
  { id: "behavioral_activation", title: "Behavioral Activation" },
  { id: "thought_journaling", title: "Thought Records / Journaling" },
  { id: "exposure", title: "Exposure / Facing Fears" },
  { id: "gratitude_journaling", title: "Gratitude Journaling" },
  { id: "emotional_reasoning", title: "Emotional Reasoning" },
];

export default function ActivitiesPage() {
  const [activityStatus] = useState(() =>
    Object.fromEntries(CBT_ACTIVITIES.map((a) => [a.id, "not started"]))
  );

  const openActivity = (activityId: string) => {
    router.push({
      pathname: "/(tabs)/pages/activities/[activity]",
      params: { activity: activityId },
    });
  };

  return (
    <View style={styles.screen}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.header}>Daily CBT Activities</Text>
        <Text style={styles.subHeader}>
          Small steps daily → big mindset change
        </Text>

        {CBT_ACTIVITIES.map((activity, index) => (
          <TouchableOpacity
            key={activity.id}
            style={styles.card}
            activeOpacity={0.85}
            onPress={() => openActivity(activity.id)}
          >
            {/* Left accent */}
            <View style={styles.leftBar} />

            <View style={{ flex: 1 }}>
              <Text style={styles.text}>{activity.title}</Text>

              <View style={styles.status}>
                <Text style={styles.statusText}>
                  {activityStatus[activity.id]}
                </Text>
              </View>
            </View>

            {/* Right arrow */}
            <Text style={styles.arrow}>›</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

const theme = {
  background: "#F0D9B5",
  card: "#FFF8F0",
  primary: "#B77466",
  secondary: "#E2B59A",
  textPrimary: "#5A3E30",
  textSecondary: "#7D6C58",
  statusBg: "#F3E2C1",
  border: "#E2D0BC",
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: theme.background,
  },

  container: {
    padding: 20,
    paddingBottom: 40,
  },

  header: {
    fontSize: 28,
    fontWeight: "800",
    color: theme.textPrimary,
    marginBottom: 6,
  },

  subHeader: {
    fontSize: 14,
    color: theme.textSecondary,
    marginBottom: 24,
  },

  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: theme.card,
    borderRadius: 20,
    padding: 16,
    marginBottom: 14,

    shadowColor: "#5A4938",
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 3,
  },

  leftBar: {
    width: 6,
    height: "100%",
    backgroundColor: theme.primary,
    borderRadius: 10,
    marginRight: 12,
  },

  text: {
    fontSize: 16,
    fontWeight: "700",
    color: theme.textPrimary,
    marginBottom: 8,
  },

  status: {
    alignSelf: "flex-start",
    backgroundColor: theme.statusBg,
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: theme.border,
  },

  statusText: {
    fontSize: 12,
    fontWeight: "600",
    color: theme.primary,
    textTransform: "capitalize",
  },

  arrow: {
    fontSize: 26,
    color: theme.secondary,
    marginLeft: 10,
  },
});
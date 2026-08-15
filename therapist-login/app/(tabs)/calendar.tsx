import { useEffect, useState } from "react";
import { View, Text, ScrollView, Pressable, StyleSheet } from "react-native";

import AsyncStorage from "@react-native-async-storage/async-storage";
import axios from "axios";

import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

import { API_URL } from "@/services/api";
import { colors, radius } from "@/constants/theme";

type SessionType = {
  id: number;
  session_date: string;
  confirmed_slot: string;
  patient_name: string;
};

export default function CalendarScreen() {
  console.log("CALENDAR SCREEN RENDERED");
  const [selected, setSelected] = useState("2026-05-24");

  const [sessionsByDate, setSessionsByDate] = useState<
    Record<
      string,
      {
        time: string;
        patient: string;
      }[]
    >
  >({});

  const fetchSessions = async () => {
    try {
      console.log("========== FETCH SESSIONS ==========");

      const token = await AsyncStorage.getItem("token");

      console.log("TOKEN:");
      console.log(token);

      const response = await axios.get(`${API_URL}/calendar/sessions`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      console.log("FULL RESPONSE:");
      console.log(response.data);

      console.log("SESSIONS:");
      console.log(response.data.sessions);

      const sessions = response.data.sessions || [];

      const grouped: Record<
        string,
        {
          time: string;
          patient: string;
        }[]
      > = {};

      sessions.forEach((item: any) => {
        console.log("SESSION ITEM:");
        console.log(item);
        const formattedDate = item.session_date.split("T")[0];

        if (!grouped[formattedDate]) {
          grouped[formattedDate] = [];
        }

        grouped[formattedDate].push({
          time: item.confirmed_slot,
          patient: item.patient_name,
        });
      });

      console.log("GROUPED SESSIONS:");
      console.log(grouped);

      setSessionsByDate(grouped);

      console.log("STATE UPDATED");
    } catch (error: any) {
      console.log("FETCH SESSION ERROR:");

      if (error.response) {
        console.log(error.response.data);
        console.log(error.response.status);
      } else {
        console.log(error.message);
      }
    }
  };

  useEffect(() => {
    fetchSessions();
  }, []);

  const year = 2026;
  const month = 4;

  const monthName = new Date(year, month).toLocaleString("en-US", {
    month: "long",
    year: "numeric",
  });

  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const firstDay = new Date(year, month, 1).getDay();

  const blanks = Array.from({
    length: firstDay,
  });

  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);

  const sessions = sessionsByDate[selected] ?? [];

  return (
    <ScrollView
      contentContainerStyle={{
        padding: 20,
        gap: 16,
      }}
    >
      <View style={styles.headerRow}>
        <Text style={styles.h1}>{monthName}</Text>

        <Pressable
          style={styles.requestsBtn}
          onPress={() => router.push("/requests")}
        >
          <Ionicons
            name="mail-unread"
            size={14}
            color={colors.primaryForeground}
          />

          <Text style={styles.requestsBtnText}>Requests</Text>
        </Pressable>
      </View>

      <View style={styles.calCard}>
        <View style={styles.weekRow}>
          {["S", "M", "T", "W", "T", "F", "S"].map((d, i) => (
            <Text key={i} style={styles.weekDay}>
              {d}
            </Text>
          ))}
        </View>

        <View style={styles.daysGrid}>
          {blanks.map((_, i) => (
            <View key={`b${i}`} style={styles.dayCell} />
          ))}

          {days.map((d) => {
            const date = `2026-05-${String(d).padStart(2, "0")}`;

            const has = !!sessionsByDate[date];

            const isSel = date === selected;

            return (
              <Pressable
                key={d}
                style={styles.dayCell}
                onPress={() => setSelected(date)}
              >
                <View
                  style={[
                    styles.dayInner,

                    isSel && {
                      backgroundColor: colors.primary,
                    },
                  ]}
                >
                  <Text
                    style={[
                      styles.dayText,

                      isSel && {
                        color: colors.primaryForeground,
                        fontWeight: "600",
                      },
                    ]}
                  >
                    {d}
                  </Text>

                  {has && (
                    <View
                      style={[
                        styles.dot,

                        isSel && {
                          backgroundColor: colors.primaryForeground,
                        },
                      ]}
                    />
                  )}
                </View>
              </Pressable>
            );
          })}
        </View>
      </View>

      <View style={{ gap: 8 }}>
        <Text style={styles.section}>Sessions</Text>

        {sessions.length === 0 ? (
          <Text style={styles.empty}>No sessions on this day</Text>
        ) : (
          sessions.map((s, i) => (
            <View key={i} style={styles.sessionCard}>
              <View style={styles.timeBadge}>
                <Text style={styles.timeBadgeText}>{s.time}</Text>
              </View>

              <Text style={styles.patient}>{s.patient}</Text>
            </View>
          ))
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  h1: {
    fontSize: 20,
    fontWeight: "600",
    color: colors.foreground,
  },

  requestsBtn: {
    flexDirection: "row",
    gap: 6,
    alignItems: "center",
    backgroundColor: colors.primary,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: radius.lg,
  },

  requestsBtnText: {
    color: colors.primaryForeground,
    fontSize: 12,
    fontWeight: "600",
  },

  calCard: {
    backgroundColor: colors.card,
    borderRadius: radius["2xl"],
    padding: 12,
  },

  weekRow: {
    flexDirection: "row",
  },

  weekDay: {
    flex: 1,
    textAlign: "center",
    fontSize: 11,
    color: colors.mutedForeground,
    paddingVertical: 6,
  },

  daysGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
  },

  dayCell: {
    width: `${100 / 7}%`,
    aspectRatio: 1,
    padding: 2,
  },

  dayInner: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 999,
  },

  dayText: {
    fontSize: 13,
    color: colors.foreground,
  },

  dot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: colors.primary,
    marginTop: 2,
  },

  section: {
    fontSize: 12,
    fontWeight: "600",
    color: colors.mutedForeground,
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },

  empty: {
    fontSize: 13,
    color: colors.mutedForeground,
    textAlign: "center",
    paddingVertical: 24,
  },

  sessionCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    backgroundColor: colors.card,
    padding: 14,
    borderRadius: radius.xl,
  },

  timeBadge: {
    backgroundColor: colors.secondary,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: radius.md,
  },

  timeBadgeText: {
    color: colors.secondaryForeground,
    fontSize: 11,
    fontWeight: "600",
  },

  patient: {
    fontSize: 14,
    color: colors.foreground,
    fontWeight: "500",
  },
});

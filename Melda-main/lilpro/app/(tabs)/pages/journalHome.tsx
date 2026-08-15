
import React, { useEffect, useMemo, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";
import { useRouter } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";

import { Journal } from "../types";

const BASE_URL =
  "https://aleisha-undemonstrational-maryalice.ngrok-free.dev/melda/dairy";

const JournalHomeScreen = () => {
  const router = useRouter();

  const [year, setYear] = useState(2026);
  const [month, setMonth] = useState(4);
  const [journals, setJournals] = useState<Journal[]>([]);
  const [loading, setLoading] = useState(false);

  // ================= FORMAT MONTH =================
  const formatMonth = () =>
    `${year}-${String(month).padStart(2, "0")}`;

  // ================= NORMALIZE DATE =================
  const normalizeDate = (d: string) => d.split("T")[0];

  // ================= JOURNAL MAP (FIXED) =================
  const journalMap = useMemo(() => {
    return new Map(
      journals.map((j) => [
        normalizeDate(j.entry_date),
        j,
      ])
    );
  }, [journals]);

  // ================= LOAD JOURNALS =================
  const loadJournals = async () => {
    try {
      setLoading(true);

      const url = `${BASE_URL}/journals?month=${formatMonth()}`;
      console.log("REQUEST:", url);

      const token = await AsyncStorage.getItem("token");

      const res = await fetch(url, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });

      const text = await res.text();
      console.log("RAW:", text);

      const data = JSON.parse(text);

      setJournals(data?.journals || []);
    } catch (err) {
      console.log("LOAD ERROR:", err);
      setJournals([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadJournals();
  }, [year, month]);

  // ================= DAYS =================
  const getDaysInMonth = () =>
    new Date(year, month, 0).getDate();

  const days = Array.from(
    { length: getDaysInMonth() },
    (_, i) => i + 1
  );

  // ================= MONTH CHANGE =================
  const changeMonth = (dir: "prev" | "next") => {
    if (dir === "prev") {
      if (month === 1) {
        setYear(year - 1);
        setMonth(12);
      } else setMonth(month - 1);
    } else {
      if (month === 12) {
        setYear(year + 1);
        setMonth(1);
      } else setMonth(month + 1);
    }
  };

  // ================= OPEN JOURNAL =================
 const openJournal = (day: number) => {
  const date = `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;

  router.push(`/(tabs)/pages/journalDetailScreen?date=${date}`);
 // router.push('/(tabs)/pages/journalDetailScreen')
};
  // ================= COLORS =================
  const getColorValue = "#f1deae"; // your marker color
  // ================= UI =================
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Your Journal Space ✨</Text>
      <Text style={styles.subtitle}>
        Reflect • Release • Rebuild
      </Text>

      {/* MONTH NAV */}
      <View style={styles.monthRow}>
        <TouchableOpacity onPress={() => changeMonth("prev")}>
          <Text style={styles.arrow}>‹</Text>
        </TouchableOpacity>

        <Text style={styles.monthText}>{formatMonth()}</Text>

        <TouchableOpacity onPress={() => changeMonth("next")}>
          <Text style={styles.arrow}>›</Text>
        </TouchableOpacity>
      </View>

      {loading && (
        <ActivityIndicator color="#B77466" />
      )}

      {!loading && (
        <View style={styles.calendarBox}>
          {/* WEEK DAYS */}
          <View style={styles.weekRow}>
            {["S", "M", "T", "W", "T", "F", "S"].map((d, i) => (
              <Text key={i} style={styles.weekText}>
                {d}
              </Text>
            ))}
          </View>

          {/* GRID */}
          <View style={styles.grid}>
            {days.map((day) => {
              const date = `${formatMonth()}-${String(day).padStart(
                2,
                "0"
              )}`;

              const journal = journalMap.get(date);

              return (
                <TouchableOpacity
                  key={day}
                  onPress={() => openJournal(day)}
                  style={[
                    styles.dayBox,
                    journal && {
                      backgroundColor:getColorValue + "22",
                    },
                  ]}
                >
                  <Text style={styles.dayText}>{day}</Text>

                  {journal && (
                    <View
                      style={[
                        styles.dot,
                        {
                          backgroundColor: getColorValue,
                        },
                      ]}
                    />
                  )}
                </TouchableOpacity>
              );
            })}
          </View>
        </View>
      )}
    </View>
  );
};

export default JournalHomeScreen;

const styles = {
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: "#F0D9B5", // PURPLE stays
  },

  title: {
    fontSize: 26,
    fontWeight: "700",
    color: "#59332d",
    marginTop: 10,
  },

  subtitle: {
    color: "#59332d",
    marginBottom: 15,
  },

  monthRow: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginVertical: 15,
  },

  monthText: {
    marginHorizontal: 15,
    fontWeight: "600",
    fontSize: 16,
    color: "#59332d",
  },

  arrow: {
    fontSize: 28,
    color: "#59332d",
    paddingHorizontal: 10,
  },

  calendarBox: {
    backgroundColor: "#59332d", // IMPORTANT FIX
    padding: 12,
    borderRadius: 16,

    // THIS MAKES PURPLE VISIBLE AROUND CARD
    marginTop: 10,
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 5,
  },

  weekRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8,
  },

  weekText: {
    width: "14%",
    textAlign: "center",
    color: "#F0D9B5",
    fontWeight: "700",
  },

  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
  },

  dayBox: {
    width: "14.2%",
    height: 50,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 10,
    marginVertical: 3,
  },

  dayText: {
    color: "#F0D9B5",
    fontWeight: "500",
  },

  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginTop: 3,
  },

  loader: {
    marginTop: 20,
  },
};
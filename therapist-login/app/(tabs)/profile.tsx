import { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  Pressable,
  ScrollView,
  StyleSheet,
  Alert,
} from "react-native";
import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";

import { Ionicons } from "@expo/vector-icons";
import { colors, radius } from "@/constants/theme";
import { API_URL } from "@/services/api";

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export default function Profile() {
  const [edit, setEdit] = useState(false);

  const [loading, setLoading] = useState(true);

  // therapist fields
  const [name, setName] = useState("");
  const [spec, setSpec] = useState("");
  const [years, setYears] = useState("");
  const [rate, setRate] = useState("");
  const [duration, setDuration] = useState("");
  const [workStart, setWorkStart] = useState("");
  const [workEnd, setWorkEnd] = useState("");
  const [days, setDays] = useState<string[]>([]);

  const toggleDay = (d: string) =>
    setDays((prev) =>
      prev.includes(d) ? prev.filter((x) => x !== d) : [...prev, d],
    );

  // ---------------- FETCH PROFILE ----------------
  const fetchProfile = async () => {
    try {
      const token = await AsyncStorage.getItem("token");

      const res = await axios.get(`${API_URL}/therapist/profile`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = res.data.profile;

      setName(data.full_name || "");
      setSpec(data.specialization || "");
      setYears(String(data.years_experience || ""));
      setRate(String(data.session_price || ""));
      setDuration(String(data.session_duration || ""));

      setWorkStart(String(data.work_start || ""));
      setWorkEnd(String(data.work_end || ""));

      setDays(data.working_days || []);
    } catch (err: unknown) {
      if (axios.isAxiosError(err)) {
        console.log("PROFILE FETCH ERROR:", err.response?.data || err.message);
      } else if (err instanceof Error) {
        console.log("PROFILE FETCH ERROR:", err.message);
      } else {
        console.log("PROFILE FETCH ERROR:", err);
      }
    } finally {
      // 🔥 THIS IS THE MISSING PIECE
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  // ---------------- SAVE PROFILE ----------------
  const saveProfile = async () => {
    try {
      const token = await AsyncStorage.getItem("token");

      await axios.put(
        `${API_URL}/therapist/profile`,
        {
          full_name: name,
          specialization: spec,
          years_experience: Number(years),
          session_price: Number(rate),
          session_duration: Number(duration),
          working_days: JSON.stringify(days),
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      Alert.alert("Success", "Profile updated");
      setEdit(false);
    } catch (err: any) {
      console.log("PROFILE SAVE ERROR:", err.response?.data || err.message);
      Alert.alert("Error", "Failed to update profile");
    }
  };

  const Field = ({ label, value, onChange, suffix }: any) => (
    <View style={{ gap: 6 }}>
      <Text style={styles.label}>{label}</Text>
      {edit ? (
        <TextInput value={value} onChangeText={onChange} style={styles.input} />
      ) : (
        <Text style={styles.value}>
          {value}
          {suffix}
        </Text>
      )}
    </View>
  );

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <Text>Loading...</Text>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={{ padding: 20, gap: 16 }}>
      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.h1}>Profile</Text>

        <Pressable
          onPress={() => (edit ? saveProfile() : setEdit(true))}
          style={styles.editBtn}
        >
          <Ionicons
            name={edit ? "checkmark" : "create"}
            size={14}
            color={colors.primaryForeground}
          />
          <Text style={styles.editBtnText}>{edit ? "Save" : "Edit"}</Text>
        </Pressable>
      </View>

      {/* BASIC INFO */}
      <View style={styles.card}>
        <View style={{ gap: 6 }}>
          <Text style={styles.label}>NAME</Text>
          {edit ? (
            <TextInput
              value={name}
              onChangeText={setName}
              style={styles.input}
            />
          ) : (
            <Text style={styles.value}>{name}</Text>
          )}
        </View>

        <View style={{ gap: 6 }}>
          <Text style={styles.label}>SPECIALIZATION</Text>
          {edit ? (
            <TextInput
              value={spec}
              onChangeText={setSpec}
              style={styles.input}
            />
          ) : (
            <Text style={styles.value}>{spec}</Text>
          )}
        </View>

        <Field
          label="EXPERIENCE"
          value={years}
          onChange={setYears}
          suffix=" years"
        />
        <Field
          label="SESSION RATE"
          value={rate}
          onChange={setRate}
          suffix=" USD"
        />
        <Field
          label="SESSION DURATION"
          value={duration}
          onChange={setDuration}
          suffix=" min"
        />
      </View>

      {/* SCHEDULE */}
      <Text style={styles.section}>Schedule Settings</Text>

      <View style={styles.card}>
        <Text style={styles.label}>WORKING DAYS</Text>

        <View style={styles.daysWrap}>
          {DAYS.map((d) => {
            const active = days.includes(d);

            return (
              <Pressable
                key={d}
                onPress={() => edit && toggleDay(d)}
                style={[
                  styles.chip,
                  active && { backgroundColor: colors.primary },
                ]}
              >
                <Text
                  style={{
                    color: active
                      ? colors.primaryForeground
                      : colors.foreground,
                    fontSize: 12,
                  }}
                >
                  {d}
                </Text>
              </Pressable>
            );
          })}
        </View>
        {/* WORK HOURS */}
        <Field
          label="WORK START"
          value={workStart}
          onChange={setWorkStart}
          suffix=":00"
        />

        <Field
          label="WORK END"
          value={workEnd}
          onChange={setWorkEnd}
          suffix=":00"
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  h1: {
    fontSize: 20,
    fontWeight: "600",
    color: colors.foreground,
  },

  section: {
    fontSize: 11,
    fontWeight: "600",
    color: colors.mutedForeground,
    textTransform: "uppercase",
  },

  card: {
    backgroundColor: colors.card,
    borderRadius: radius["2xl"],
    padding: 16,
    gap: 14,
  },

  label: {
    fontSize: 10,
    fontWeight: "600",
    color: colors.mutedForeground,
    textTransform: "uppercase",
  },

  value: {
    fontSize: 14,
    color: colors.foreground,
    fontWeight: "500",
  },

  input: {
    height: 40,
    borderRadius: radius.md,
    backgroundColor: colors.background,
    paddingHorizontal: 12,
    color: colors.foreground,
    borderWidth: 1,
    borderColor: colors.border,
  },

  editBtn: {
    flexDirection: "row",
    gap: 6,
    alignItems: "center",
    backgroundColor: colors.primary,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: radius.lg,
  },

  editBtnText: {
    color: colors.primaryForeground,
    fontWeight: "600",
    fontSize: 12,
  },

  daysWrap: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },

  chip: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: radius.full,
    backgroundColor: colors.secondary,
  },
});

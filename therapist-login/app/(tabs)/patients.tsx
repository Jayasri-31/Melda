import { useEffect, useState } from "react";

import {
  View,
  Text,
  FlatList,
  Pressable,
  StyleSheet,
  ActivityIndicator,
  Alert,
} from "react-native";

import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

import AsyncStorage from "@react-native-async-storage/async-storage";
import axios from "axios";

import Avatar from "@/components/Avatar";

import { API_URL } from "@/services/api";
import { colors, radius } from "@/constants/theme";

export default function Patients() {
  const [patients, setPatients] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchPatients = async () => {
    try {
      setLoading(true);

      const token = await AsyncStorage.getItem("token");

      console.log("TOKEN:", token);

      // ✅ if no token
      if (!token) {
        Alert.alert("Session Expired", "Please login again");

        router.replace("/");

        return;
      }

      const response = await axios.get(`${API_URL}/patients`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      console.log("PATIENTS RESPONSE:", response.data);

      setPatients(response.data);
    } catch (error: any) {
      console.log(
        "PATIENT FETCH ERROR:",
        error.response?.data || error.message,
      );

      // ✅ invalid token / unauthorized
      if (error.response?.status === 401) {
        await AsyncStorage.removeItem("token");

        Alert.alert("Unauthorized", "Please login again");

        router.replace("/");
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPatients();
  }, []);

  // ✅ loading UI
  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Text style={styles.h1}>Patients</Text>

      {/* ✅ empty state */}
      {patients.length === 0 ? (
        <View style={styles.center}>
          <Text style={styles.emptyText}>No patients found</Text>
        </View>
      ) : (
        <FlatList
          data={patients}
          keyExtractor={(item: any) => item.id.toString()}
          ItemSeparatorComponent={() => <View style={{ height: 10 }} />}
          renderItem={({ item }: any) => (
            <Pressable
              style={styles.card}
              onPress={() => router.push(`/chat/${item.user_id}`)}
            >
              <Avatar name={item.name} />

              <View style={{ flex: 1 }}>
                <Text style={styles.name}>{item.name}</Text>

                <Text style={styles.sub}>{item.status}</Text>
              </View>

              <Ionicons
                name="chevron-forward"
                size={18}
                color={colors.mutedForeground}
              />
            </Pressable>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  h1: {
    fontSize: 22,
    fontWeight: "600",
    color: colors.foreground,
    marginBottom: 16,
  },

  card: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    backgroundColor: colors.card,
    padding: 14,
    borderRadius: radius["2xl"],
  },

  name: {
    fontSize: 14,
    fontWeight: "600",
    color: colors.foreground,
  },

  sub: {
    fontSize: 12,
    color: colors.mutedForeground,
    marginTop: 2,
    textTransform: "capitalize",
  },

  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  emptyText: {
    fontSize: 14,
    color: colors.mutedForeground,
  },
});

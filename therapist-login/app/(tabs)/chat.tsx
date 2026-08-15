import { useEffect, useState } from "react";

import {
  View,
  Text,
  FlatList,
  Pressable,
  StyleSheet,
  ActivityIndicator,
} from "react-native";

import { router } from "expo-router";

import AsyncStorage from "@react-native-async-storage/async-storage";
import axios from "axios";

import Avatar from "@/components/Avatar";

import { API_URL } from "@/services/api";
import { colors, radius } from "@/constants/theme";

export default function ChatList() {
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchChats = async () => {
    try {
      const token = await AsyncStorage.getItem("token");

      const response = await axios.get(`${API_URL}/patients`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      console.log("CHAT PATIENTS:", response.data);

      setPatients(response.data);
    } catch (error: any) {
      console.log("CHAT ERROR:", error.response?.data || error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchChats();
  }, []);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Text style={styles.h1}>Messages</Text>

      <FlatList
        data={patients}
        keyExtractor={(item: any) => item.id.toString()}
        ItemSeparatorComponent={() => <View style={{ height: 8 }} />}
        ListEmptyComponent={<Text style={styles.empty}>No chats found</Text>}
        renderItem={({ item }: any) => (
          <Pressable
            style={styles.row}
            onPress={() => router.push(`/chat/${item.user_id}`)}
          >
            <Avatar name={item.name} />

            <View style={{ flex: 1 }}>
              <Text style={styles.name}>{item.name}</Text>

              <Text style={styles.preview}>Tap to open conversation</Text>
            </View>

            <Text style={styles.time}>{item.status}</Text>
          </Pressable>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  empty: {
    textAlign: "center",
    marginTop: 40,
    color: colors.mutedForeground,
  },

  h1: {
    fontSize: 22,
    fontWeight: "600",
    color: colors.foreground,
    marginBottom: 16,
  },

  row: {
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

  preview: {
    fontSize: 12,
    color: colors.mutedForeground,
    marginTop: 2,
  },

  time: {
    fontSize: 11,
    color: colors.mutedForeground,
    textTransform: "capitalize",
  },
});

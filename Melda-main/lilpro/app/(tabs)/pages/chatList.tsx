import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

const BASE_URL =
  "https://aleisha-undemonstrational-maryalice.ngrok-free.dev/melda/therapist/chats";

export default function ChatList() {
  const router = useRouter();
  const [chats, setChats] = useState([]);

  useEffect(() => {
    fetchChats();
  }, []);

  const fetchChats = async () => {
    const token = await AsyncStorage.getItem("token");

    const res = await fetch(
      "https://aleisha-undemonstrational-maryalice.ngrok-free.dev/melda/therapist/chats/all",
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    const data = await res.json();

    if (data.success) {
      setChats(data.chats);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>My Chats</Text>

      <FlatList
        data={chats}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() =>
              router.push(
                `/(tabs)/pages/chatScreen?therapistId=${item.id}`
              )
            }
          >
            <Text style={styles.name}>{item.full_name}</Text>
            <Text numberOfLines={1}>
              {item.last_message || "No messages yet"}
            </Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F0D9B5",
    padding: 15,
  },

  loader: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F0D9B5",
  },

  title: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#5A4938",
    marginBottom: 15,
  },

  empty: {
    textAlign: "center",
    marginTop: 50,
    fontSize: 16,
    color: "#5A4938",
  },

  card: {
    backgroundColor: "#E2B59A",
    padding: 15,
    borderRadius: 12,
    marginBottom: 12,

    // shadow (Android + iOS)
    elevation: 2,
    shadowColor: "#5A4938",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
  },

  name: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#5A4938",
    marginBottom: 5,
  },

  message: {
    fontSize: 14,
    color: "#5A4938",
    marginBottom: 5,
  },

  time: {
    fontSize: 12,
    color: "#6B5B4A",
  },
});
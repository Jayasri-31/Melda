import { useEffect, useState } from "react";

import {
  View,
  Text,
  TextInput,
  Pressable,
  FlatList,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from "react-native";

import { useLocalSearchParams } from "expo-router";

import AsyncStorage from "@react-native-async-storage/async-storage";
import axios from "axios";

import { Ionicons } from "@expo/vector-icons";

import { API_URL } from "@/services/api";
import { colors, radius } from "@/constants/theme";

export default function Chat() {
  const { patientId } = useLocalSearchParams();

  const [messages, setMessages] = useState([]);

  const [text, setText] = useState("");

  const fetchMessages = async () => {
    try {
      const token = await AsyncStorage.getItem("token");

      const response = await axios.get(`${API_URL}/messages/${patientId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setMessages(response.data);
    } catch (error: any) {
      console.log(
        "FETCH MESSAGE ERROR:",
        error.response?.data || error.message,
      );
    }
  };

  const sendMessage = async () => {
    if (!text.trim()) return;

    try {
      const token = await AsyncStorage.getItem("token");

      await axios.post(
        `${API_URL}/messages`,
        {
          patientId,
          message: text,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      setText("");

      fetchMessages();
    } catch (error: any) {
      console.log("SEND MESSAGE ERROR:", error.response?.data || error.message);
    }
  };

  useEffect(() => {
    fetchMessages();
  }, []);

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <FlatList
        data={messages}
        keyExtractor={(item: any) => item.id.toString()}
        contentContainerStyle={{
          padding: 16,
          gap: 8,
        }}
        renderItem={({ item }: any) => {
          const mine = item.sender === "therapist";

          return (
            <View style={[styles.bubble, mine ? styles.mine : styles.theirs]}>
              <Text
                style={[
                  styles.msg,
                  {
                    color: mine ? colors.primaryForeground : colors.foreground,
                  },
                ]}
              >
                {item.message}
              </Text>
            </View>
          );
        }}
      />

      <View style={styles.inputBar}>
        <TextInput
          value={text}
          onChangeText={setText}
          placeholder="Type a message..."
          placeholderTextColor={colors.mutedForeground}
          style={styles.input}
        />

        <Pressable onPress={sendMessage} style={styles.sendBtn}>
          <Ionicons name="send" size={18} color={colors.primaryForeground} />
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  bubble: {
    maxWidth: "78%",
    padding: 12,
    borderRadius: radius.xl,
  },

  mine: {
    alignSelf: "flex-end",
    backgroundColor: colors.primary,
    borderBottomRightRadius: 6,
  },

  theirs: {
    alignSelf: "flex-start",
    backgroundColor: colors.card,
    borderBottomLeftRadius: 6,
  },

  msg: {
    fontSize: 14,
  },

  inputBar: {
    flexDirection: "row",
    gap: 8,
    padding: 12,
    backgroundColor: colors.card,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    alignItems: "center",
  },

  input: {
    flex: 1,
    height: 44,
    borderRadius: radius.lg,
    backgroundColor: colors.background,
    paddingHorizontal: 14,
    color: colors.foreground,
  },

  sendBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
  },
});

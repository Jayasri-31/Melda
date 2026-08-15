import React, { useEffect, useState } from "react";
import {
  SafeAreaView,
  View,
  Text,
  FlatList,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
} from "react-native";

import { useLocalSearchParams } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";

const BASE_URL =
  "https://aleisha-undemonstrational-maryalice.ngrok-free.dev/melda/therapist/chats";

type Message = {
  id: number;
  text: string;
  from: string;
};

export default function ChatScreen() {
  const { therapistId } = useLocalSearchParams();

  const [messages, setMessages] = useState<Message[]>([]);
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMessages();

    // optional auto refresh
    const interval = setInterval(fetchMessages, 3000);

    return () => clearInterval(interval);
  }, []);

  const fetchMessages = async () => {
    try {
      const token = await AsyncStorage.getItem("token");

      const res = await fetch(`${BASE_URL}/${therapistId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();

      if (data.success && Array.isArray(data.messages)) {
        setMessages(data.messages);
      }
    } catch (err) {
      console.log("FETCH CHAT ERROR:", err);
    } finally {
      setLoading(false);
    }
  };

  const sendMessage = async () => {
    if (!text.trim()) return;

    try {
      const token = await AsyncStorage.getItem("token");

      await fetch(`${BASE_URL}/send/${therapistId}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ text }),
      });

      setText("");

      fetchMessages();
    } catch (err) {
      console.log("SEND MESSAGE ERROR:", err);
    }
  };

  if (loading) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator size="large" color="#8B4B3E" />
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        keyboardVerticalOffset={90}
      >
        {/* CHAT LIST */}
        <FlatList
          data={messages}
          keyExtractor={(item, index) =>
            item?.id ? item.id.toString() : index.toString()
          }
          contentContainerStyle={{
            padding: 15,
            paddingBottom: 100,
          }}
          renderItem={({ item }) => {
            const isMine = item.from === "patient";

            return (
              <View
                style={[
                  styles.msgBox,
                  isMine ? styles.myMsg : styles.theirMsg,
                ]}
              >
                <Text
                  style={[
                    styles.msgText,
                    {
                      color: isMine ? "#fff" : "#59332d",
                    },
                  ]}
                >
                  {item.text}
                </Text>
              </View>
            );
          }}
        />

        {/* INPUT */}
        <View style={styles.inputBox}>
          <TextInput
            value={text}
            onChangeText={setText}
            placeholder="Type message..."
            placeholderTextColor="#8a6f5a"
            style={styles.input}
          />

          <TouchableOpacity
            style={styles.sendBtn}
            onPress={sendMessage}
          >
            <Text style={styles.sendText}>Send</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F0D9B5",
  },

  loader: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F0D9B5",
  },

  msgBox: {
    maxWidth: "80%",
    padding: 12,
    borderRadius: 14,
    marginBottom: 10,
  },

  myMsg: {
    alignSelf: "flex-end",
    backgroundColor: "#8B4B3E",
  },

  theirMsg: {
    alignSelf: "flex-start",
    backgroundColor: "#E8C9A7",
  },

  msgText: {
    fontSize: 15,
    lineHeight: 22,
  },

  inputBox: {
    flexDirection: "row",
    alignItems: "center",
    padding: 12,
    borderTopWidth: 1,
    borderTopColor: "#d7b08a",
    backgroundColor: "#F0D9B5",
  },

  input: {
    flex: 1,
    backgroundColor: "#fff",
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 10,
    marginRight: 10,
    color: "#59332d",
  },

  sendBtn: {
    backgroundColor: "#8B4B3E",
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderRadius: 12,
  },

  sendText: {
    color: "#fff",
    fontWeight: "700",
  },
});
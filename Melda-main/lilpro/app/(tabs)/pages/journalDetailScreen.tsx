import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
} from "react-native";
import { useLocalSearchParams } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";

const BASE_URL =
  "https://aleisha-undemonstrational-maryalice.ngrok-free.dev/melda/dairy";

export default function JournalDetailScreen() {
  // ✅ FIX: Expo Router params
  const { date } = useLocalSearchParams<{ date: string }>();

  const [text, setText] = useState("");
  const [journal, setJournal] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  // ================= LOAD =================
  const loadJournal = async () => {
    try {
      if (!date) return;

      setLoading(true);

      const token = await AsyncStorage.getItem("token");

      const res = await fetch(
        `${BASE_URL}/journals?month=${date.slice(0, 7)}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await res.json();

      const found = (data.journals || []).find(
        (j: any) => j.entry_date.split("T")[0] === date
      );

      if (found) {
        setJournal(found);
        setText(found.text);
      } else {
        setJournal(null);
        setText("");
      }
    } catch (err) {
      console.log(err);
      Alert.alert("Error", "Failed to load journal");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadJournal();
  }, [date]);

  // ================= SAVE =================
  const saveJournal = async () => {
    try {
      const token = await AsyncStorage.getItem("token");

      const res = await fetch(`${BASE_URL}/journals`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          entry_date: date,
          text,
          color: "coral",
        }),
      });

      if (!res.ok) {
        const data = await res.json();
        Alert.alert("Error", data.message);
        return;
      }

      Alert.alert("Saved ✔");
      loadJournal();
    } catch (err) {
      Alert.alert("Error", "Network error");
    }
  };

  // ================= DELETE =================
  const deleteJournal = async () => {
    try {
      const token = await AsyncStorage.getItem("token");

      await fetch(`${BASE_URL}/journals/by-date/${date}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setText("");
      setJournal(null);

      Alert.alert("Deleted");
    } catch (err) {
      Alert.alert("Error", "Network error");
    }
  };

  // ================= UI =================
  if (loading) {
    return (
      <View style={styles.container}>
        <ActivityIndicator color="#B77466" />
      </View>
    );
  }

  return (
    <View style={styles.container}>

      <Text style={styles.date}>{date}</Text>

      <TextInput
        value={text}
        onChangeText={setText}
        placeholder="Write your thoughts..."
        multiline
        style={styles.input}
      />

      <TouchableOpacity style={styles.saveBtn} onPress={saveJournal}>
        <Text style={styles.btnText}>Save</Text>
      </TouchableOpacity>

      {journal && (
        <TouchableOpacity style={styles.deleteBtn} onPress={deleteJournal}>
          <Text style={styles.btnText}>Delete</Text>
        </TouchableOpacity>
      )}

    </View>
  );
}

const styles = {
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: "#F0D9B5", // ✅ same as calendar screen
  },

  date: {
    fontSize: 20,
    fontWeight: "700",
    color: "#F0D9B5", // better contrast on dark bg
    marginBottom: 15,
  },

  input: {
    borderWidth: 1,
    borderColor: "#E2B59A",
    backgroundColor: "#E2B59A",
    borderRadius: 12,
    padding: 12,
    minHeight: 180,
    textAlignVertical: "top",
    fontSize: 16,
    color: "#59332d",
  },

  saveBtn: {
    backgroundColor: "#B77466",
    padding: 14,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 12,
  },

  deleteBtn: {
    backgroundColor: "#59332d",
    padding: 14,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 10,
  },

  btnText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 15,
  },
};
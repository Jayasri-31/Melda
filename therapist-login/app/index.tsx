import { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  Alert,
} from "react-native";

import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

import AsyncStorage from "@react-native-async-storage/async-storage";
import axios from "axios";

import { API_URL } from "@/services/api";
import { colors, radius } from "@/constants/theme";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    try {
      const response = await axios.post(
        "http://192.168.2.103:5000/api/auth/login",
        {
          email,
          password,
        },
      );

      console.log(response.data);

      await AsyncStorage.setItem("token", response.data.token);

      await AsyncStorage.setItem(
        "therapist",
        JSON.stringify(response.data.therapist),
      );

      router.replace("/(tabs)/patients");
    } catch (error: any) {
      console.log(error.response?.data || error.message);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.logoBox}>
        <Ionicons name="heart" size={28} color={colors.primaryForeground} />
      </View>

      <Text style={styles.title}>MindCare</Text>

      <Text style={styles.subtitle}>Therapist Dashboard</Text>

      <View style={{ marginTop: 32, gap: 16 }}>
        <View style={{ gap: 8 }}>
          <Text style={styles.label}>Email</Text>

          <TextInput
            value={email}
            onChangeText={setEmail}
            placeholder="you@example.com"
            placeholderTextColor={colors.mutedForeground}
            autoCapitalize="none"
            keyboardType="email-address"
            style={styles.input}
          />
        </View>

        <View style={{ gap: 8 }}>
          <Text style={styles.label}>Password</Text>

          <TextInput
            value={password}
            onChangeText={setPassword}
            placeholder="••••••••"
            placeholderTextColor={colors.mutedForeground}
            secureTextEntry
            style={styles.input}
          />
        </View>

        <Pressable style={styles.button} onPress={handleLogin}>
          <Text style={styles.buttonText}>
            {loading ? "Loading..." : "Login"}
          </Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: 32,
    justifyContent: "center",
  },

  logoBox: {
    width: 64,
    height: 64,
    borderRadius: 16,
    backgroundColor: colors.primary,
    alignSelf: "center",
    alignItems: "center",
    justifyContent: "center",
  },

  title: {
    fontSize: 24,
    fontWeight: "600",
    color: colors.foreground,
    textAlign: "center",
    marginTop: 12,
  },

  subtitle: {
    fontSize: 14,
    color: colors.mutedForeground,
    textAlign: "center",
    marginTop: 4,
  },

  label: {
    fontSize: 14,
    fontWeight: "500",
    color: colors.foreground,
  },

  input: {
    height: 48,
    borderRadius: radius.lg,
    backgroundColor: colors.card,
    paddingHorizontal: 14,
    color: colors.foreground,
    fontSize: 14,
  },

  button: {
    height: 48,
    borderRadius: radius.lg,
    backgroundColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 8,
  },

  buttonText: {
    color: colors.primaryForeground,
    fontWeight: "600",
    fontSize: 16,
  },
});

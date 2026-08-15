import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Text,
  TextInput,
  TouchableOpacity,
  View,
  StyleSheet,
  ActivityIndicator,
} from "react-native";

import AsyncStorage from "@react-native-async-storage/async-storage";
import { BASE_URL } from "../(tabs)/utils/api";

const LoginScreen = () => {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const loginUser = async () => {
    if (!email || !password) {
      setError("Please fill all fields");
      return;
    }

    try {
      setLoading(true);
      setError("");

      const response = await fetch(`${BASE_URL}/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (response.status === 404) {
        setError("User not found");
        return;
      }

      if (response.status === 400) {
        setError("Incorrect password");
        return;
      }

      if (!response.ok) {
        setError(data.message || "Something went wrong");
        return;
      }

      await AsyncStorage.setItem("token", data.token);

      router.replace("/(tabs)/pages/home");

    } catch (err) {
      console.log(err);
      setError("Network error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>

      {/* TITLE */}
      <Text style={styles.title}>Welcome Back</Text>
      <Text style={styles.subtitle}>Login to continue your journey</Text>

      {/* ERROR */}
      {error ? <Text style={styles.error}>{error}</Text> : null}

      {/* EMAIL */}
      <Text style={styles.label}>Email</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter email"
        placeholderTextColor="#8a6f5a"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
      />

      {/* PASSWORD */}
      <Text style={styles.label}>Password</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter password"
        placeholderTextColor="#8a6f5a"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />

      {/* FORGOT PASSWORD */}
      <TouchableOpacity onPress={() => router.push("/auth/forgetpassword")}>
        <Text style={styles.forgot}>Forgot Password?</Text>
      </TouchableOpacity>

      {/* LOGIN BUTTON */}
      <TouchableOpacity
        style={styles.button}
        onPress={loginUser}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color="#F0D9B5" />
        ) : (
          <Text style={styles.buttonText}>Login</Text>
        )}
      </TouchableOpacity>

      {/* REGISTER */}
      <TouchableOpacity onPress={() => router.replace("/auth/register")}>
        <Text style={styles.registerText}>
          Don’t have an account?{" "}
          <Text style={styles.registerLink}>Register now</Text>
        </Text>
      </TouchableOpacity>

    </View>
  );
};

export default LoginScreen;

/* ================= STYLES ================= */

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F0D9B5",
    justifyContent: "center",
    padding: 20,
  },

  title: {
    fontSize: 32,
    fontWeight: "800",
    color: "#5A4938",
    textAlign: "center",
  },

  subtitle: {
    fontSize: 14,
    color: "#684c37",
    textAlign: "center",
    marginBottom: 25,
  },

  error: {
    color: "#D64545",
    textAlign: "center",
    marginBottom: 10,
    fontWeight: "600",
  },

  label: {
    fontSize: 14,
    fontWeight: "600",
    color: "#5A4938",
    marginBottom: 6,
  },

  input: {
    backgroundColor: "#fff3e6",
    borderWidth: 1,
    borderColor: "#B77466",
    borderRadius: 10,
    paddingHorizontal: 12,
    height: 48,
    marginBottom: 15,
    color: "#5A4938",
  },

  forgot: {
    textAlign: "right",
    color: "#824f44",
    marginBottom: 20,
    fontWeight: "500",
  },

  button: {
    backgroundColor: "#b17063",
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
  },

  buttonText: {
    color: "#F0D9B5",
    fontSize: 16,
    fontWeight: "700",
  },

  registerText: {
    textAlign: "center",
    marginTop: 20,
    color: "#5A4938",
    fontSize: 14,
  },

  registerLink: {
    color: "#925c51",
    fontWeight: "700",
  },
});
import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
  StyleSheet,
  ActivityIndicator,
} from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";

const BASE_URL =
  "https://aleisha-undemonstrational-maryalice.ngrok-free.dev/melda/user";

export default function VerifyOTP() {
  const router = useRouter();
  const params = useLocalSearchParams();

  const email = Array.isArray(params.email)
    ? params.email[0]
    : params.email;

  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);

  const handleVerifyOTP = async () => {
    if (!otp) {
      Alert.alert("Error", "Please enter the OTP sent to your email");
      return;
    }

    try {
      setLoading(true);

      const res = await fetch(`${BASE_URL}/verifyOTP`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, otp }),
      });

      const data = await res.json();

      if (!res.ok) {
        Alert.alert("Error", data.message || "Invalid or expired OTP");
        return;
      }

      Alert.alert("Success", "OTP verified");

      router.replace({
        pathname: "/auth/resetPassword",
        params: { email },
      });

    } catch (err) {
      Alert.alert("Error", "Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.safeArea}>
      <View style={styles.container}>
        <Text style={styles.title}>Verify OTP</Text>
        <Text style={styles.subtitle}>
          Enter the 6-digit code sent to your registered email
        </Text>

        <TextInput
          style={styles.input}
          value={otp}
          onChangeText={setOtp}
          placeholder="Enter OTP"
          placeholderTextColor="#8a6f5a"
          keyboardType="numeric"
          maxLength={6}
          selectionColor="#B77466"
        />

        <TouchableOpacity
          style={[styles.button, loading && { opacity: 0.6 }]}
          onPress={handleVerifyOTP}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#F0D9B5" />
          ) : (
            <Text style={styles.buttonText}>Verify OTP</Text>
          )}
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#F0D9B5",
    justifyContent: "center",
    padding: 20,
  },

  container: {
    backgroundColor: "#F0D9B5",
  },

  title: {
    fontSize: 30,
    fontWeight: "700",
    color: "#5A4938",
    textAlign: "center",
    marginBottom: 8,
  },

  subtitle: {
    fontSize: 14,
    color: "#8a6f5a",
    textAlign: "center",
    marginBottom: 25,
  },

  input: {
    backgroundColor: "#fff3e6",
    borderWidth: 1,
    borderColor: "#B77466",
    borderRadius: 10,
    paddingHorizontal: 12,
    height: 50,
    marginBottom: 20,
    color: "#5A4938",
    textAlign: "center",
    fontSize: 18,
    letterSpacing: 5, // 🔥 nice OTP spacing
  },

  button: {
    backgroundColor: "#B77466",
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
  },

  buttonText: {
    color: "#F0D9B5",
    fontSize: 16,
    fontWeight: "700",
  },
});
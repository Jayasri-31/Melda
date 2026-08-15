import React, { useState } from "react";
import {
  View, Text, TextInput, TouchableOpacity, Alert, StyleSheet
} from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";

const BASE_URL =
  "https://aleisha-undemonstrational-maryalice.ngrok-free.dev/melda/user";

const ResetPassword = () => {
  const { email } = useLocalSearchParams(); // 👈 get email
  const [newPassword, setNewPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const resetPassword = async () => {
    if (!newPassword) {
      Alert.alert("Error", "Enter new password");
      return;
    }

    try {
      setLoading(true);

      const res = await fetch(`${BASE_URL}/reset-password`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,          // 👈 important
          newPassword,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        Alert.alert("Error", data.message);
        return;
      }

      Alert.alert("Success", "Password reset successful");

      router.replace("/auth/login");

    } catch (err) {
      console.log(err);
      Alert.alert("Error", "Network error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Set New Password</Text>

      <TextInput
        placeholder="Enter new password"
        value={newPassword}
        onChangeText={setNewPassword}
        secureTextEntry
        style={styles.input}
      />

      <TouchableOpacity style={styles.button} onPress={resetPassword}>
        <Text style={styles.buttonText}>
          {loading ? "Updating..." : "Update Password"}
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default ResetPassword;

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", padding: 20 },
  title: { fontSize: 24, marginBottom: 20, textAlign: "center" },
  input: { borderWidth: 1, padding: 12, marginBottom: 20 },
  button: { backgroundColor: "#528eef", padding: 15 },
  buttonText: { color: "#fff", textAlign: "center" },
});
import { useLocalSearchParams } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function TherapistProfile() {
  const { id } = useLocalSearchParams();

  const [therapist, setTherapist] = useState(null);
  const [loading, setLoading] = useState(true);
  const [requested, setRequested] = useState(false);

  useEffect(() => {
    fetchTherapistProfile();
  }, []);

  const fetchTherapistProfile = async () => {
    try {
      const response = await fetch(
        `https://aleisha-undemonstrational-maryalice.ngrok-free.dev/melda/therapist/${id}`
      );

      const data = await response.json();

      if (data.success) {
        setTherapist(data.therapist);
      }
    } catch (error) {
      console.log("Therapist Profile Error:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <View style={styles.loaderContainer}>
        <ActivityIndicator size="large" color="#8B4B3E" />
      </View>
    );
  }

  if (!therapist) {
    return (
      <View style={styles.loaderContainer}>
        <Text>Therapist not found</Text>
      </View>
    );
  }
  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={{ paddingBottom: 40 }}
    >
      {/* Name */}
      <Text style={styles.name}>{therapist.full_name}</Text>

      {/* Details */}
      <View style={styles.card}>
        <Text style={styles.label}>
          Specialization:
          <Text style={styles.value}> {therapist.specialization}</Text>
        </Text>

        <Text style={styles.label}>
          Therapy Type:
          <Text style={styles.value}> {therapist.therapy_type}</Text>
        </Text>

        <Text style={styles.label}>
          Experience:
          <Text style={styles.value}>
            {" "}
            {therapist.years_experience} years
          </Text>
        </Text>

        <Text style={styles.label}>
          Languages:
          <Text style={styles.value}> {therapist.languages}</Text>
        </Text>

        <Text style={styles.label}>
          Session Duration:
          <Text style={styles.value}>
            {" "}
            {therapist.session_duration} mins
          </Text>
        </Text>

        <Text style={styles.label}>
          Session Price:
          <Text style={styles.value}>
            {" "}
            ₹{therapist.session_price}
          </Text>
        </Text>

        <Text style={styles.label}>
          Country:
          <Text style={styles.value}> {therapist.country}</Text>
        </Text>

        <Text style={styles.label}>
          Gender:
          <Text style={styles.value}> {therapist.gender}</Text>
        </Text>
      </View>

      {/* About */}
      <View style={styles.card}>
        <Text style={styles.aboutTitle}>About</Text>

        <Text style={styles.aboutText}>
          {therapist.about || "No description available"}
        </Text>
      </View>

      {/* Book Now Button */}
      {/* <TouchableOpacity style={styles.bookBtn}>
        <Text style={styles.bookBtnText}>Book Now</Text>
      </TouchableOpacity> */}

      <TouchableOpacity
  style={styles.bookBtn}
  onPress={() => setRequested(true)}
>
  <Text style={styles.bookBtnText}>
    {requested
      ? "Request Sent • Check Later for Slot Availability"
      : "Book Now"}
  </Text>
</TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F0D9B5",
    padding: 20,
  },

  loaderContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F0D9B5",
  },

  name: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#5A4938",
    marginBottom: 20,
  },

  card: {
    backgroundColor: "#E2B59A",
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
  },

  label: {
    fontSize: 15,
    fontWeight: "700",
    color: "#5A4938",
    marginBottom: 10,
  },

  value: {
    fontWeight: "400",
  },

  aboutTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#5A4938",
    marginBottom: 10,
  },

  aboutText: {
    fontSize: 15,
    lineHeight: 22,
    color: "#5A4938",
  },

  bookBtn: {
    backgroundColor: "#8B4B3E",
    padding: 16,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 10,
  },

  bookBtnText: {
    color: "#F3E2C1",
    fontWeight: "bold",
    fontSize: 16,
  },
});
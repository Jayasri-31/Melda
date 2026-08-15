import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";
import { useRouter } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";

const BASE_URL =
  "https://aleisha-undemonstrational-maryalice.ngrok-free.dev/melda/assessments";

const AssessmentHome = () => {
  const router = useRouter();

  const [loading, setLoading] = useState(true);
  const [list, setList] = useState<any[]>([]);

  useEffect(() => {
    console.log("SCREEN MOUNTED"); // ✅ confirm component runs
    fetchAssessments();
  }, []);

  const fetchAssessments = async () => {
    console.log("FETCH STARTED");

    try {
      setLoading(true);

      const token = await AsyncStorage.getItem("token");
      console.log("TOKEN:", token);

      if (!token) {
        console.log("NO TOKEN FOUND");
        setList([]);
        return;
      }

      console.log("CALLING API:", BASE_URL);

      const res = await fetch(BASE_URL, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });

      console.log("STATUS:", res.status);

      if (!res.ok) {
        console.log("HTTP ERROR");
        setList([]);
        return;
      }

      const data = await res.json();
      console.log("API RESPONSE:", data);

      if (data?.success && Array.isArray(data?.data)) {
        console.log("SETTING DATA:", data.data);
        setList(data.data); // ✅ no spread needed
      } else {
        console.log("INVALID FORMAT");
        setList([]);
      }
    } catch (err: any) {
      console.log("FETCH ERROR:", err?.message || err);
      setList([]);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator size="large" color="#B77466" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Self Assessments</Text>

      {list.length === 0 ? (
        <Text style={{ textAlign: "center", marginTop: 20 }}>
          No assessments found
        </Text>
      ) : (
        list.map((item) => (
          // <TouchableOpacity
          //   key={item.id?.toString()} // ✅ safer key
          //   style={styles.card}
          //   onPress={() =>
              
          //     router.push({
          //       pathname: "/(tabs)/pages/assessmentTest",
          //       params: { id: item.id },
          //     })
          //   }
          // >
          //   <Text style={styles.cardTitle}>
          //     {item.title || "No Title"}
          //   </Text>
          //   <Text style={styles.cardDesc}>
          //     {item.description || "No Description"}
          //   </Text>
          // </TouchableOpacity>
          <TouchableOpacity
  key={item.id?.toString()}
  style={styles.card}
  onPress={() => {
    console.log("CLICKED ITEM ID:", item.id);   // ✅ here
    console.log("FULL ITEM:", item);            // optional

    router.push({
      pathname: "/(tabs)/pages/assessmentTest",
      params: { id: item.id },
    });
  }}
>
  <Text style={styles.cardTitle}>
    {item.title || "No Title"}
  </Text>
  <Text style={styles.cardDesc}>
    {item.description || "No Description"}
  </Text>
</TouchableOpacity>
        ))
      )}
    </View>
  );
};

export default AssessmentHome;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F0D9B5",
    padding: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: "800",
    marginBottom: 15,
  },
  card: {
    backgroundColor: "#fff3e6",
    padding: 15,
    borderRadius: 12,
    marginBottom: 18, // ⬆️ increased spacing between cards
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: "700",
    marginBottom: 6, // ⬆️ small gap between title and description
  },
  cardDesc: {
    fontSize: 13, // ⬆️ slightly larger description font
    opacity: 0.8, // ⬆️ a touch more visible
    lineHeight: 18, // ⬆️ improves readability
  },
  loader: {
    flex: 1,
    justifyContent: "center",
  },
});

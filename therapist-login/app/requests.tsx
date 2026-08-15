import { useEffect, useMemo, useState } from "react";
import {
  View,
  Text,
  ScrollView,
  Pressable,
  TextInput,
  StyleSheet,
  Alert,
} from "react-native";

import AsyncStorage from "@react-native-async-storage/async-storage";
import { Ionicons } from "@expo/vector-icons";
import axios from "axios";

import { API_URL } from "@/services/api";
import { colors, radius } from "@/constants/theme";
import TimelineSlotPicker from "@/components/TimelineSlotPicker";

type BookingStatus =
  | "new"
  | "slot_sent"
  | "confirmed"
  | "completed"
  | "declined"
  | "expired";

type BookingRequest = {
  id: number;
  patient_id: number;
  patient_name: string;
  requested_date: string;
  message: string;
  status: BookingStatus;
};

const statusLabel: Record<BookingStatus, string> = {
  new: "New Request",
  slot_sent: "Awaiting Payment",
  confirmed: "Confirmed",
  completed: "Completed",
  declined: "Declined",
  expired: "Expired",
};

export default function RequestsScreen() {
  const [requests, setRequests] = useState<BookingRequest[]>([]);
  const [loading, setLoading] = useState(true);

  const [activeRequest, setActiveRequest] = useState<BookingRequest | null>(
    null,
  );

  const [selectedDate, setSelectedDate] = useState("");
  const [selectedSlots, setSelectedSlots] = useState<string[]>([]);

  const fetchRequests = async () => {
    try {
      const token = await AsyncStorage.getItem("token");

      const response = await axios.get(`${API_URL}/booking-requests`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setRequests(response.data.requests || []);
    } catch (error: any) {
      if (error.response) {
        console.log(error.response.data);
        console.log(error.response.status);
      } else {
        console.log(error.message);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  const groupedRequests = useMemo(() => {
    return requests.reduce<Record<string, BookingRequest[]>>((acc, request) => {
      if (!acc[request.requested_date]) {
        acc[request.requested_date] = [];
      }

      acc[request.requested_date].push(request);

      return acc;
    }, {});
  }, [requests]);

  const toggleSlot = (slot: string) => {
    setSelectedSlots((prev) =>
      prev.includes(slot) ? prev.filter((s) => s !== slot) : [...prev, slot],
    );
  };

  const sendSlots = async () => {
    try {
      if (!activeRequest) return;

      if (selectedSlots.length === 0) {
        Alert.alert("Please select at least one slot");
        return;
      }

      const token = await AsyncStorage.getItem("token");

      await axios.post(
        `${API_URL}/booking-requests/send-slots`,
        {
          request_id: activeRequest.id,
          selected_date: selectedDate,
          slots: selectedSlots,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      Alert.alert("Slots sent successfully");

      setActiveRequest(null);
      setSelectedSlots([]);
      setSelectedDate("");

      fetchRequests();
    } catch (error: any) {
      console.log("SEND SLOT ERROR:", error.response?.data || error.message);
    }
  };

  const declineRequest = async (requestId: number) => {
    try {
      const token = await AsyncStorage.getItem("token");

      await axios.post(
        `${API_URL}/booking-requests/decline`,
        {
          request_id: requestId,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      Alert.alert("Request declined");

      fetchRequests();
    } catch (error: any) {
      console.log("DECLINE ERROR:", error.response?.data || error.message);
    }
  };

  if (activeRequest) {
    return (
      <ScrollView
        contentContainerStyle={{
          padding: 20,
          gap: 16,
        }}
      >
        <Pressable
          onPress={() => {
            setActiveRequest(null);
            setSelectedSlots([]);
          }}
          style={{
            flexDirection: "row",
            alignItems: "center",
            gap: 8,
          }}
        >
          <Ionicons name="arrow-back" size={20} color={colors.foreground} />

          <Text
            style={{
              fontSize: 18,
              fontWeight: "600",
              color: colors.foreground,
            }}
          >
            Select Slots
          </Text>
        </Pressable>

        <View style={styles.card}>
          <Text style={styles.name}>{activeRequest.patient_name}</Text>

          <Text style={styles.message}>{activeRequest.message}</Text>
        </View>

        <View>
          <Text style={styles.label}>DATE</Text>

          <TextInput
            value={selectedDate}
            onChangeText={setSelectedDate}
            placeholder="2026-05-20"
            placeholderTextColor={colors.mutedForeground}
            style={styles.input}
          />
        </View>

        <View style={{ gap: 10 }}>
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
            }}
          >
            <Text style={styles.label}>AVAILABLE SLOTS</Text>

            <Text
              style={{
                color: colors.mutedForeground,
                fontSize: 12,
              }}
            >
              {selectedSlots.length} selected
            </Text>
          </View>

          <TimelineSlotPicker
            slotDurationMin={30}
            bookedSlots={[]}
            selectedSlots={selectedSlots}
            onToggleSlot={toggleSlot}
            workStartHour={10}
            workEndHour={18}
          />
        </View>

        <Pressable
          style={[
            styles.primaryBtn,
            selectedSlots.length === 0 && {
              opacity: 0.5,
            },
          ]}
          disabled={selectedSlots.length === 0}
          onPress={sendSlots}
        >
          <Ionicons name="send" size={16} color={colors.primaryForeground} />

          <Text style={styles.primaryBtnText}>Send Slots</Text>
        </Pressable>
      </ScrollView>
    );
  }

  return (
    <ScrollView
      contentContainerStyle={{
        padding: 20,
        gap: 16,
      }}
    >
      <View style={styles.headerRow}>
        <Text style={styles.h1}>Requests</Text>

        <View style={styles.badge}>
          <Text style={styles.badgeText}>
            {requests.filter((r) => r.status === "new").length} new
          </Text>
        </View>
      </View>

      {loading ? (
        <Text style={styles.empty}>Loading...</Text>
      ) : Object.keys(groupedRequests).length === 0 ? (
        <Text style={styles.empty}>No booking requests found</Text>
      ) : (
        Object.keys(groupedRequests).map((date) => (
          <View key={date} style={{ gap: 10 }}>
            <Text style={styles.dateTitle}>
              {new Date(date + "T00:00:00").toLocaleDateString("en-US", {
                weekday: "long",
                month: "short",
                day: "numeric",
              })}
            </Text>

            {groupedRequests[date].map((item) => (
              <View key={item.id} style={styles.card}>
                <View
                  style={{
                    flexDirection: "row",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <View style={{ flex: 1 }}>
                    <Text style={styles.name}>{item.patient_name}</Text>

                    <Text style={styles.message}>{item.message}</Text>
                  </View>

                  <View style={styles.statusBadge}>
                    <Text style={styles.statusText}>
                      {statusLabel[item.status]}
                    </Text>
                  </View>
                </View>

                {item.status === "new" && (
                  <View
                    style={{
                      flexDirection: "row",
                      gap: 10,
                      marginTop: 14,
                    }}
                  >
                    <Pressable
                      style={[
                        styles.primaryBtn,
                        {
                          flex: 1,
                        },
                      ]}
                      onPress={() => {
                        setActiveRequest(item);

                        setSelectedDate(item.requested_date);

                        setSelectedSlots([]);
                      }}
                    >
                      <Ionicons
                        name="time"
                        size={16}
                        color={colors.primaryForeground}
                      />

                      <Text style={styles.primaryBtnText}>Select Slots</Text>
                    </Pressable>

                    <Pressable
                      style={styles.outlineBtn}
                      onPress={() => declineRequest(item.id)}
                    >
                      <Text
                        style={{
                          color: colors.destructive,
                          fontWeight: "600",
                        }}
                      >
                        Decline
                      </Text>
                    </Pressable>
                  </View>
                )}

                {item.status === "slot_sent" && (
                  <Text
                    style={{
                      marginTop: 10,
                      color: colors.mutedForeground,
                      fontSize: 13,
                    }}
                  >
                    Waiting for patient payment...
                  </Text>
                )}

                {item.status === "confirmed" && (
                  <Text
                    style={{
                      marginTop: 10,
                      color: "green",
                      fontWeight: "600",
                    }}
                  >
                    Session confirmed
                  </Text>
                )}

                {item.status === "completed" && (
                  <Text
                    style={{
                      marginTop: 10,
                      color: "green",
                    }}
                  >
                    Session completed
                  </Text>
                )}

                {item.status === "expired" && (
                  <Text
                    style={{
                      marginTop: 10,
                      color: colors.destructive,
                    }}
                  >
                    Payment expired. Slot released.
                  </Text>
                )}

                {item.status === "declined" && (
                  <Text
                    style={{
                      marginTop: 10,
                      color: colors.destructive,
                    }}
                  >
                    Request declined
                  </Text>
                )}
              </View>
            ))}
          </View>
        ))
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  h1: {
    fontSize: 24,
    fontWeight: "700",
    color: colors.foreground,
  },

  card: {
    backgroundColor: colors.card,
    borderRadius: radius["2xl"],
    padding: 16,
    gap: 8,
  },

  name: {
    fontSize: 15,
    fontWeight: "700",
    color: colors.foreground,
  },

  message: {
    fontSize: 13,
    color: colors.mutedForeground,
    marginTop: 4,
  },

  label: {
    fontSize: 12,
    fontWeight: "600",
    color: colors.mutedForeground,
    marginBottom: 8,
    textTransform: "uppercase",
  },

  input: {
    height: 48,
    borderRadius: radius.lg,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 14,
    color: colors.foreground,
  },

  primaryBtn: {
    height: 48,
    borderRadius: radius.lg,
    backgroundColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: 8,
    paddingHorizontal: 16,
  },

  primaryBtnText: {
    color: colors.primaryForeground,
    fontWeight: "600",
    fontSize: 14,
  },

  outlineBtn: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.lg,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },

  badge: {
    backgroundColor: colors.primary,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
  },

  badgeText: {
    color: colors.primaryForeground,
    fontWeight: "600",
    fontSize: 12,
  },

  statusBadge: {
    backgroundColor: colors.secondary,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
  },

  statusText: {
    color: colors.secondaryForeground,
    fontSize: 11,
    fontWeight: "600",
    textTransform: "capitalize",
  },

  dateTitle: {
    fontSize: 13,
    fontWeight: "700",
    color: colors.mutedForeground,
    textTransform: "uppercase",
  },

  empty: {
    textAlign: "center",
    color: colors.mutedForeground,
    marginTop: 40,
  },
});

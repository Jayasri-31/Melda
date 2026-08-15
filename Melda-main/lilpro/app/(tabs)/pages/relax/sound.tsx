// SoundPage_v1_fixed.tsx
import React, { useState, useRef, useCallback } from "react";
import {
  View,
  Text,
  Pressable,
  ScrollView,
  StyleSheet,
} from "react-native";
import { Audio } from "expo-av";
import { useFocusEffect } from "@react-navigation/native";

type Mood = "calm" | "sleep" | "focus" | "relax";

const sounds = [
  {
    id: "steady-rain",
    file: require("../../../data/audio/steady-rain.mp3"),
    emoji: "🌧️",
    title: "Steady Rain",
    moods: ["calm", "sleep", "focus"],
  },
  {
    id: "relaxing-rain",
    file: require("../../../data/audio/relaxing-rain.mp3"),
    emoji: "🌧️",
    title: "Relaxing Rain",
    moods: ["calm", "sleep"],
  },
  {
    id: "brown-noise",
    file: require("../../../data/audio/brown-noise.mp3"),
    emoji: "🟤",
    title: "Brown Noise",
    moods: ["calm", "focus"],
  },
  {
    id: "white-noise",
    file: require("../../../data/audio/danevaer-white-noise.mp3"),
    emoji: "⚪",
    title: "White Noise",
    moods: ["calm", "focus"],
  },
  {
    id: "gentle-breeze",
    file: require("../../../data/audio/gentle-breeze.mp3"),
    emoji: "🌬️",
    title: "Gentle Breeze",
    moods: ["relax", "sleep"],
  },
  {
    id: "morning-birds",
    file: require("../../../data/audio/morning-breeze-and-birds.mp3"),
    emoji: "🌅",
    title: "Morning Birds",
    moods: ["relax"],
  },
  {
    id: "ocean",
    file: require("../../../data/audio/ocean-waves.mp3"),
    emoji: "🌊",
    title: "Ocean Waves",
    moods: ["sleep", "relax"],
  },
  {
    id: "birds-calm",
    file: require("../../../data/audio/birds-chirping-calm.mp3"),
    emoji: "🐦",
    title: "Calm Birds",
    moods: ["relax"],
  },
  {
    id: "chirping",
    file: require("../../../data/audio/chirping-bird.mp3"),
    emoji: "🐤",
    title: "Bird Chirping",
    moods: ["relax"],
  },
  {
    id: "piano",
    file: require("../../../data/audio/piano-solo.mp3"),
    emoji: "🎹",
    title: "Piano Solo",
    moods: ["sleep", "relax", "focus"],
  },
];

export default function SoundPage() {
  const [mood, setMood] = useState<Mood>("calm");
  const [playing, setPlaying] = useState<string | null>(null);
  const [timer, setTimer] = useState<number | null>(null);

  const soundRef = useRef<Audio.Sound | null>(null);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const filtered = sounds.filter((s) => s.moods.includes(mood));

  // ─── STOP — plain async function, always reads fresh from refs ────────────
  // Key fix: NOT useCallback — avoids stale closure over soundRef/playing
  const stopSound = async () => {
    try {
      if (soundRef.current) {
        await soundRef.current.stopAsync();
        await soundRef.current.unloadAsync();
        soundRef.current = null;
      }
    } catch (e) {
      console.log("Stop error:", e);
    }
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    setPlaying(null);
    setTimer(null);
  };

  // ─── PLAY / TOGGLE ────────────────────────────────────────────────────────
  const playSound = async (item: typeof sounds[0]) => {
    // Tapping the active sound → stop it
    if (soundRef.current && playing === item.id) {
      await stopSound();
      return;
    }

    // Stop whatever is currently playing first
    try {
      if (soundRef.current) {
        await soundRef.current.stopAsync();
        await soundRef.current.unloadAsync();
        soundRef.current = null;
      }
    } catch (e) {
      console.log("Stop previous error:", e);
    }

    // Load and play the new sound
    try {
      await Audio.setAudioModeAsync({
        playsInSilentModeIOS: true,
      });

      const { sound: newSound } = await Audio.Sound.createAsync(
        item.file,
        { shouldPlay: true, isLooping: true, volume: 0.6 }
      );
      soundRef.current = newSound;
      setPlaying(item.id);
    } catch (e) {
      console.log("Play error:", e);
    }
  };

  // ─── TIMER ────────────────────────────────────────────────────────────────
  const setTimerMinutes = (minutes: number) => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    setTimer(minutes);

    intervalRef.current = setInterval(() => {
      setTimer((prev) => {
        if (!prev || prev <= 1) {
          stopSound();
          return null;
        }
        return prev - 1;
      });
    }, 60000);
  };

  // ─── CLEANUP ON SCREEN LEAVE ──────────────────────────────────────────────
  useFocusEffect(
    useCallback(() => {
      return () => {
        (async () => {
          try {
            if (soundRef.current) {
              await soundRef.current.stopAsync();
              await soundRef.current.unloadAsync();
              soundRef.current = null;
            }
          } catch (e) {}
          if (intervalRef.current) {
            clearInterval(intervalRef.current);
            intervalRef.current = null;
          }
          setPlaying(null);
          setTimer(null);
        })();
      };
    }, [])
  );

  // ─── UI (UNCHANGED) ───────────────────────────────────────────────────────
  return (
    <View style={styles.container}>
      <Text style={styles.title}>🎧 Relax Sounds</Text>

      {/* MOOD SELECTOR */}
      <View style={styles.moodRow}>
        {[
          { key: "calm", label: "😰 Calm" },
          { key: "sleep", label: "😴 Sleep" },
          { key: "focus", label: "🧠 Focus" },
          { key: "relax", label: "🌿 Relax" },
        ].map((m) => (
          <Pressable
            key={m.key}
            onPress={() => setMood(m.key as Mood)}
            style={[styles.moodBtn, mood === m.key && styles.moodActive]}
          >
            <Text style={styles.moodText}>{m.label}</Text>
          </Pressable>
        ))}
      </View>

      {/* TIMER SELECTOR */}
      <View style={styles.timerRow}>
        {[10, 20, 30, 60].map((t) => (
          <Pressable
            key={t}
            onPress={() => setTimerMinutes(t)}
            style={[styles.timerBtn, timer === t && styles.timerActive]}
          >
            <Text style={styles.timerText}>{t} min</Text>
          </Pressable>
        ))}
      </View>

      {timer !== null && (
        <Text style={styles.timerLabel}>⏱️ Stopping in {timer} min</Text>
      )}

      {/* SOUND LIST */}
      <ScrollView style={{ width: "100%", marginTop: 12 }}>
        {filtered.map((item) => (
          <Pressable
            key={item.id}
            style={[styles.card, playing === item.id && styles.cardActive]}
            onPress={() => playSound(item)}
          >
            <Text style={styles.cardTitle}>
              {item.emoji} {item.title}
            </Text>
            <Text style={styles.cardSub}>
              {playing === item.id
                ? "▶ Playing • Tap to stop"
                : "Tap to play • Looping"}
            </Text>
          </Pressable>
        ))}
      </ScrollView>

      {/* STOP BUTTON */}
      {playing && (
        <Pressable style={styles.stopBtn} onPress={stopSound}>
          <Text style={styles.stopText}>⏹ Stop Sound</Text>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F0D9B5",
    alignItems: "center",
    padding: 20,
    paddingTop: 50,
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    color: "#B77466",
    marginBottom: 20,
  },
  moodRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    marginBottom: 16,
  },
  moodBtn: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: "#E2B59A",
    margin: 4,
  },
  moodActive: {
    backgroundColor: "#B77466",
  },
  moodText: {
    color: "#59332d",
    fontSize: 13,
    fontWeight: "600",
  },
  timerRow: {
    flexDirection: "row",
    marginBottom: 10,
  },
  timerBtn: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 16,
    backgroundColor: "#E2B59A",
    margin: 4,
  },
  timerActive: {
    backgroundColor: "#B77466",
  },
  timerText: {
    color: "#59332d",
    fontSize: 13,
    fontWeight: "600",
  },
  timerLabel: {
    color: "#59332d",
    fontSize: 13,
    marginBottom: 8,
  },
  card: {
    backgroundColor: "#E2B59A",
    borderRadius: 16,
    padding: 16,
    marginBottom: 10,
    width: "100%",
    shadowColor: "#B77466",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 3,
  },
  cardActive: {
    backgroundColor: "#B77466",
  },
  cardTitle: {
    color: "#59332d",
    fontSize: 16,
    fontWeight: "700",
  },
  cardSub: {
    color: "#59332d",
    fontSize: 12,
    marginTop: 4,
  },
  stopBtn: {
    marginTop: 16,
    backgroundColor: "#B77466",
    borderRadius: 25,
    paddingVertical: 14,
    paddingHorizontal: 40,
  },
  stopText: {
    color: "#FFF3DE",
    fontWeight: "700",
    fontSize: 16,
  },
});
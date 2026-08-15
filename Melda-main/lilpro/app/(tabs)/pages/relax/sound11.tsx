import React, { useEffect, useRef, useState } from "react";
import { View, Text, StyleSheet, Pressable, ScrollView } from "react-native";
import { Audio } from "expo-av";
import { useFocusEffect } from "@react-navigation/native";
import { useCallback } from "react";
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
    file: require("../../../data/audio/ocean-waves.mp3"),//ocean-waves.mp3"
    emoji: "🌊",
    title: "Ocean Waves",
    moods: ["sleep", "relax"],
  },
  {
    id: "birds-calm",
    file: require("../../../data/audio/birds-chirping-calm.mp3"),//birds-chirping-calm.mp3
    emoji: "🐦",
    title: "Calm Birds",
    moods: ["relax"],
  },
  {
    id: "chirping",
    file: require("../../../data/audio/chirping-bird.mp3"),//chirping-bird.mp3
    emoji: "🐤",
    title: "Bird Chirping",
    moods: ["relax"],
  },
  {
    id: "piano",
    file: require("../../../data/audio/piano-solo.mp3"),//piano-solo.mp3
    emoji: "🎹",
    title: "Piano Solo",
    moods: ["sleep", "relax", "focus"],
  },
];

export default function SoundPage() {
  const [mood, setMood] = useState<Mood>("calm");
  const [sound, setSound] = useState<Audio.Sound | null>(null);
  const [playing, setPlaying] = useState<string | null>(null);
  const [timer, setTimer] = useState<number | null>(null);

  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const filtered = sounds.filter((s) => s.moods.includes(mood));

  // ✅ PLAY / TOGGLE SOUND
  const playSound = async (item: any) => {
    try {
      // toggle same sound
      if (playing === item.id && sound) {
        await sound.stopAsync();
        await sound.unloadAsync();
        setSound(null);
        setPlaying(null);
        return;
      }

      // stop previous
      if (sound) {
        await sound.stopAsync();
        await sound.unloadAsync();
      }

      const { sound: newSound } = await Audio.Sound.createAsync(item.file, {
        shouldPlay: true,
        isLooping: true,
        volume: 0.6,
      });

      setSound(newSound);
      setPlaying(item.id);
    } catch (e) {
      console.log("Play error:", e);
    }
  };

  // ✅ STOP SOUND
  const stopSound = async () => {
    try {
      if (sound) {
        await sound.stopAsync();
        await sound.unloadAsync();
      }
    } catch (e) {
      console.log("Stop error:", e);
    }

    setSound(null);
    setPlaying(null);
  };

  // ✅ TIMER FIX (no duplicate intervals)
  useEffect(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }

    if (timer && timer > 0) {
      intervalRef.current = setInterval(() => {
        setTimer((prev) => {
          if (!prev || prev === 1) {
            stopSound();
            return null;
          }
          return prev - 1;
        });
      }, 60000);
    }

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [timer]);

  // ✅ CRITICAL FIX: STOP SOUND WHEN LEAVING SCREEN
  useFocusEffect(
    useCallback(() => {
      return () => {
        if (sound) {
          sound.stopAsync();
          sound.unloadAsync();
        }

        if (intervalRef.current) {
          clearInterval(intervalRef.current);
        }

        setSound(null);
        setPlaying(null);
        setTimer(null);
      };
    }, [sound])
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🎧 Relax Sounds</Text>

      {/* MOOD */}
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
            style={[
              styles.moodBtn,
              mood === m.key && styles.moodActive,
            ]}
          >
            <Text style={styles.moodText}>{m.label}</Text>
          </Pressable>
        ))}
      </View>

      {/* TIMER */}
      <View style={styles.timerRow}>
        {[10, 20, 30, 60].map((t) => (
          <Pressable
            key={t}
            onPress={() => setTimer(t)}
            style={styles.timerBtn}
          >
            <Text style={styles.timerText}>{t} min</Text>
          </Pressable>
        ))}
      </View>

      {timer && (
        <Text style={styles.timerActive}>
          ⏱️ Stopping in {timer} min
        </Text>
      )}

      {/* SOUND LIST */}
      <ScrollView style={{ width: "100%" }}>
        {filtered.map((item) => (
          <Pressable
            key={item.id}
            style={[
              styles.card,
              playing === item.id && { backgroundColor: "#B77466" },
            ]}
            onPress={() => playSound(item)}
          >
            <Text style={styles.cardTitle}>
              {item.emoji} {item.title}
            </Text>

            <Text style={styles.cardSub}>
              {playing === item.id
                ? "Playing • Tap to stop"
                : "Tap to play • Looping sound"}
            </Text>
          </Pressable>
        ))}
      </ScrollView>

      {/* STOP BUTTON */}
      {playing && (
        <Pressable style={styles.stopBtn} onPress={stopSound}>
          <Text style={styles.stopText}>Stop Sound</Text>
        </Pressable>
      )}
    </View>
  );
}

/* 🎨 YOUR THEME */
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F0D9B5",
    padding: 15,
    alignItems: "center",
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
    color: "#B77466",
    marginVertical: 10,
  },

  moodRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    marginBottom: 10,
  },
  moodBtn: {
    backgroundColor: "#E2B59A",
    padding: 10,
    borderRadius: 12,
    margin: 5,
  },
  moodActive: {
    backgroundColor: "#B77466",
  },
  moodText: {
    color: "#59332d",
    fontWeight: "600",
  },

  timerRow: {
    flexDirection: "row",
    marginVertical: 10,
  },
  timerBtn: {
    backgroundColor: "#E2B59A",
    padding: 8,
    margin: 4,
    borderRadius: 10,
  },
  timerText: {
    color: "#59332d",
    fontWeight: "600",
  },
  timerActive: {
    color: "#59332d",
    marginBottom: 10,
  },

  card: {
    backgroundColor: "#E2B59A",
    padding: 15,
    borderRadius: 14,
    marginVertical: 8,
    width: "100%",
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#59332d",
  },
  cardSub: {
    fontSize: 12,
    color: "#59332d",
    marginTop: 5,
  },

  stopBtn: {
    backgroundColor: "#B77466",
    padding: 12,
    borderRadius: 12,
    marginTop: 10,
  },
  stopText: {
    color: "#fff",
    fontWeight: "700",
  },
});
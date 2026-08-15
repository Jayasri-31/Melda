import { useState } from 'react';
import { View, Text, ScrollView, Pressable, StyleSheet, Alert } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import * as DocumentPicker from 'expo-document-picker';
import * as WebBrowser from 'expo-web-browser';
import { Ionicons } from '@expo/vector-icons';
import { colors, radius } from '@/constants/theme';

export default function SessionDetails() {
  const { patientId } = useLocalSearchParams<{ patientId: string }>();
  const [fileName, setFileName] = useState<string | null>(null);

  const pickFile = async () => {
    const res = await DocumentPicker.getDocumentAsync({ type: ['application/pdf', 'application/msword'] });
    if (!res.canceled && res.assets?.[0]) setFileName(res.assets[0].name);
  };

  const joinCall = () => {
    Alert.alert('Join Video Call', 'Open meeting link?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Join', onPress: () => WebBrowser.openBrowserAsync('https://meet.google.com/new') },
    ]);
  };

  const suggestions = [
    { id: 's1', text: 'Try the 4-4-6 breathing exercise twice a day.' },
    { id: 's2', text: 'Journal 3 things you are grateful for each evening.' },
  ];

  return (
    <ScrollView contentContainerStyle={{ padding: 20, gap: 16 }}>
      <View style={styles.card}>
        <Text style={styles.label}>SESSION</Text>
        <Text style={styles.h1}>Patient #{patientId}</Text>
        <Text style={styles.muted}>April 14, 2026 · 10:00 AM</Text>
      </View>

      <Pressable style={styles.primaryBtn} onPress={joinCall}>
        <Ionicons name="videocam" size={18} color={colors.primaryForeground} />
        <Text style={styles.primaryBtnText}>Join Video Call</Text>
      </Pressable>

      <View style={{ gap: 8 }}>
        <Text style={styles.label}>SUGGESTIONS</Text>
        {suggestions.map((s) => (
          <View key={s.id} style={styles.bubble}>
            <Text style={styles.bubbleText}>{s.text}</Text>
          </View>
        ))}
      </View>

      <View style={{ gap: 8 }}>
        <Text style={styles.label}>REPORT</Text>
        <Pressable style={styles.uploadBtn} onPress={pickFile}>
          <Ionicons name="cloud-upload" size={18} color={colors.primary} />
          <Text style={{ color: colors.primary, fontWeight: '600' }}>{fileName ? 'Replace report' : 'Upload report (PDF/DOC)'}</Text>
        </Pressable>
        {fileName && (
          <View style={styles.fileRow}>
            <Ionicons name="document" size={16} color={colors.mutedForeground} />
            <Text style={[styles.muted, { flex: 1 }]} numberOfLines={1}>{fileName}</Text>
          </View>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: colors.card, borderRadius: radius['2xl'], padding: 16, gap: 4 },
  h1: { fontSize: 18, fontWeight: '600', color: colors.foreground },
  label: { fontSize: 11, fontWeight: '600', color: colors.mutedForeground, textTransform: 'uppercase', letterSpacing: 0.5 },
  muted: { fontSize: 12, color: colors.mutedForeground },
  primaryBtn: { flexDirection: 'row', gap: 8, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.primary, paddingVertical: 14, borderRadius: radius.lg },
  primaryBtnText: { color: colors.primaryForeground, fontWeight: '600', fontSize: 14 },
  bubble: { backgroundColor: colors.card, padding: 12, borderRadius: radius.xl, borderTopLeftRadius: 6 },
  bubbleText: { fontSize: 13, color: colors.foreground },
  uploadBtn: { flexDirection: 'row', gap: 8, alignItems: 'center', justifyContent: 'center', paddingVertical: 14, borderRadius: radius.lg, borderWidth: 1.5, borderColor: colors.primary, borderStyle: 'dashed', backgroundColor: colors.card },
  fileRow: { flexDirection: 'row', alignItems: 'center', gap: 8, padding: 12, backgroundColor: colors.card, borderRadius: radius.lg },
});

import { View, Text, FlatList, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { payments } from '@/constants/data';
import { colors, radius } from '@/constants/theme';

export default function Payments() {
  const total = payments.reduce((s, p) => s + p.amount, 0);
  return (
    <View style={{ flex: 1, padding: 20 }}>
      <View style={styles.header}>
        <Text style={styles.h1}>Payments</Text>
        <View style={styles.badge}><Text style={styles.badgeText}>${total}</Text></View>
      </View>
      <FlatList
        data={payments}
        keyExtractor={(p) => p.id}
        ItemSeparatorComponent={() => <View style={{ height: 10 }} />}
        renderItem={({ item }) => (
          <View style={styles.row}>
            <View style={styles.iconBox}><Ionicons name="cash" size={18} color={colors.secondaryForeground} /></View>
            <View style={{ flex: 1 }}>
              <Text style={styles.name}>{item.patient}</Text>
              <Text style={styles.sub}>
                {new Date(item.date + 'T00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} · {item.sessionRef}
              </Text>
            </View>
            <Text style={styles.amount}>${item.amount}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  h1: { fontSize: 22, fontWeight: '600', color: colors.foreground },
  badge: { backgroundColor: colors.secondary, paddingHorizontal: 12, paddingVertical: 6, borderRadius: radius.full },
  badgeText: { color: colors.secondaryForeground, fontWeight: '700', fontSize: 12 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: colors.card, padding: 14, borderRadius: radius['2xl'] },
  iconBox: { width: 40, height: 40, borderRadius: radius.lg, backgroundColor: colors.secondary, alignItems: 'center', justifyContent: 'center' },
  name: { fontSize: 14, fontWeight: '600', color: colors.foreground },
  sub: { fontSize: 12, color: colors.mutedForeground, marginTop: 2 },
  amount: { fontSize: 14, fontWeight: '700', color: colors.foreground },
});

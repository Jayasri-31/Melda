import React from 'react';
import { ScrollView, View, Text, Pressable, StyleSheet } from 'react-native';
import { colors, radius } from '@/constants/theme';

interface Props {
  startHour?: number;
  endHour?: number;
  slotDurationMin: number;
  bookedSlots: string[];
  selectedSlots: string[];
  onToggleSlot: (slot: string) => void;
  workStartHour?: number;
  workEndHour?: number;
}

const formatTime = (h: number, m: number) => {
  const hr = h % 24;
  const ampm = hr >= 12 ? 'PM' : 'AM';
  const display = hr === 0 ? 12 : hr > 12 ? hr - 12 : hr;
  return `${display}:${String(m).padStart(2, '0')} ${ampm}`;
};

export default function TimelineSlotPicker({
  startHour = 0,
  endHour = 24,
  slotDurationMin,
  bookedSlots,
  selectedSlots,
  onToggleSlot,
  workStartHour = 0,
  workEndHour = 24,
}: Props) {
  const slots: { time: string; label: string; hour: number }[] = [];
  for (let h = startHour; h < endHour; h++) {
    for (let m = 0; m < 60; m += slotDurationMin) {
      const time = `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
      slots.push({ time, label: formatTime(h, m), hour: h });
    }
  }

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ padding: 12 }}>
        {slots.map((slot) => {
          const isBooked = bookedSlots.includes(slot.time);
          const isSelected = selectedSlots.includes(slot.time);
          const isOutside = slot.hour < workStartHour || slot.hour >= workEndHour;
          const isDisabled = isBooked || isOutside;

          let bg = colors.background;
          let txt = colors.foreground;
          if (isBooked) { bg = colors.muted; txt = colors.mutedForeground; }
          else if (isOutside) { bg = '#F6F9FB'; txt = '#B5C2CC'; }
          else if (isSelected) { bg = colors.primary; txt = colors.primaryForeground; }

          return (
            <Pressable
              key={slot.time}
              disabled={isDisabled}
              onPress={() => onToggleSlot(slot.time)}
              style={[styles.row, { backgroundColor: bg, opacity: isBooked ? 0.7 : 1 }]}>
              <Text style={[styles.timeLabel, { color: txt }]}>{slot.label}</Text>
              <View style={styles.barTrack}>
                <View
                  style={[
                    styles.barFill,
                    {
                      width: isBooked || isSelected ? '100%' : '0%',
                      backgroundColor: isBooked
                        ? '#C9D2DA'
                        : isSelected
                        ? 'rgba(255,255,255,0.5)'
                        : 'transparent',
                    },
                  ]}
                />
              </View>
              {isBooked && <Text style={[styles.tag, { color: colors.mutedForeground }]}>BOOKED</Text>}
              {isSelected && <Text style={[styles.tag, { color: colors.primaryForeground }]}>SELECTED</Text>}
            </Pressable>
          );
        })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 320,
    backgroundColor: colors.card,
    borderRadius: radius['2xl'],
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: radius.lg,
    marginBottom: 4,
    gap: 12,
  },
  timeLabel: { width: 72, fontSize: 12, fontWeight: '500' },
  barTrack: { flex: 1, height: 4, backgroundColor: colors.border, borderRadius: 999, overflow: 'hidden' },
  barFill: { height: '100%', borderRadius: 999 },
  tag: { fontSize: 9, fontWeight: '700', letterSpacing: 0.5 },
});

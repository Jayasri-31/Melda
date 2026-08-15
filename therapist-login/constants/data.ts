export type BookingStatus = 'new' | 'slots_sent' | 'confirmed' | 'completed';

export interface Patient {
  id: string;
  name: string;
  status: 'active' | 'pending' | 'inactive';
  lastSession?: string;
}

export interface BookingRequest {
  id: string;
  patient: string;
  requestedDate: string;
  message: string;
  status: BookingStatus;
  selectedSlots?: string[];
}

export const patients: Patient[] = [
  { id: 'p1', name: 'Alex Johnson', status: 'active', lastSession: '2 days ago' },
  { id: 'p2', name: 'Maya Chen', status: 'active', lastSession: 'Yesterday' },
  { id: 'p3', name: 'Emma Davis', status: 'pending', lastSession: '1 week ago' },
  { id: 'p4', name: 'James Wilson', status: 'active', lastSession: '3 days ago' },
  { id: 'p5', name: 'Liam Brown', status: 'inactive', lastSession: '2 weeks ago' },
];

export const initialRequests: BookingRequest[] = [
  { id: 'r1', patient: 'Alex Johnson', requestedDate: '2026-04-14', message: "I'd like a session for anxiety management.", status: 'new' },
  { id: 'r2', patient: 'Maya Chen', requestedDate: '2026-04-14', message: 'Follow-up session please.', status: 'new' },
  { id: 'r3', patient: 'Emma Davis', requestedDate: '2026-04-16', message: 'Need to discuss medication review.', status: 'slots_sent', selectedSlots: ['11:00','14:00'] },
  { id: 'r4', patient: 'James Wilson', requestedDate: '2026-04-20', message: 'Weekly check-in.', status: 'confirmed' },
  { id: 'r5', patient: 'Liam Brown', requestedDate: '2026-04-15', message: 'First-time consultation.', status: 'new' },
];

export const bookedByDate: Record<string, string[]> = {
  '2026-04-14': ['10:00','10:30','14:00','14:30'],
  '2026-04-16': ['11:00','11:30'],
  '2026-04-20': ['09:00','09:30','13:00','13:30'],
};

export const payments = [
  { id: 'p1', patient: 'Alex Johnson', date: '2026-04-14', amount: 120, sessionRef: 'SES-001' },
  { id: 'p2', patient: 'Maya Chen', date: '2026-04-14', amount: 120, sessionRef: 'SES-002' },
  { id: 'p3', patient: 'James Wilson', date: '2026-04-10', amount: 150, sessionRef: 'SES-003' },
  { id: 'p4', patient: 'Emma Davis', date: '2026-04-08', amount: 120, sessionRef: 'SES-004' },
  { id: 'p5', patient: 'Liam Brown', date: '2026-04-05', amount: 120, sessionRef: 'SES-005' },
];

export const sampleMessages = [
  { id: 'm1', from: 'patient', text: "Hi, I've been feeling anxious this week.", time: '10:02 AM' },
  { id: 'm2', from: 'therapist', text: 'Thanks for sharing. Can you tell me when it started?', time: '10:04 AM' },
  { id: 'm3', from: 'patient', text: 'Mostly after work, around 6 PM.', time: '10:05 AM' },
  { id: 'm4', from: 'therapist', text: 'Try a 5-minute grounding exercise then. Breathe in 4s, hold 4s, out 6s.', time: '10:07 AM' },
];

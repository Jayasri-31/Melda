# MindCare — Expo (React Native + Expo Router + TypeScript)

A React Native port of the MindCare Therapist Dashboard. Runs on Expo Go via a QR code — no Android Studio / Xcode required.

## Prerequisites

- **Node.js** ≥ 18 ([nodejs.org](https://nodejs.org))
- **VS Code** (or any editor)
- **Expo Go** app on your phone (free on App Store / Play Store)

## Getting started

```bash
# 1. Unzip and enter the folder
cd mindcare-expo

# 2. Install dependencies
npm install

# 3. Start the dev server
npx expo start
```

A QR code will appear in the terminal.

- **iPhone** → open the Camera app → scan the QR.
- **Android** → open Expo Go → scan the QR.

The app will load instantly on your phone. Edits in VS Code hot-reload.

## Project structure

```
app/
  _layout.tsx          # Root stack
  index.tsx            # Login screen
  (tabs)/              # Bottom tab group
    _layout.tsx
    patients.tsx
    chat.tsx
    calendar.tsx
    payments.tsx
    profile.tsx
  chat/[patientId].tsx
  session/[patientId].tsx
  requests.tsx         # Booking requests + timeline slot picker
components/
  TimelineSlotPicker.tsx
  Avatar.tsx
constants/
  theme.ts             # Colors, radii, spacing
  data.ts              # Mock data
```

## Notes

- All data is in-memory mock (`constants/data.ts`). Wire your backend in those files.
- Video call uses `expo-web-browser` to open Google Meet.
- Report upload uses `expo-document-picker`.
- Navigation = **Expo Router** (file-based, similar to Next.js).
- Theme tokens live in `constants/theme.ts` — change once, restyle the app.

## Build for stores (later)

```bash
npx expo install eas-cli
eas build --platform ios
eas build --platform android
```

Enjoy! 💙

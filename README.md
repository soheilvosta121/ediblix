# Ediblix

A mobile app (iOS and Android) for checking food against your medications, health conditions and diet.
Built with Expo and React Native from the Ediblix Figma design. It runs on sample data only: there is no
backend, no camera or microphone access, and no real interaction checking yet.

## Run it

```sh
npm install
npx expo start
```

Scan the QR code with Expo Go, or press `i` (iOS simulator), `a` (Android emulator) or `w` (browser).
Any email address and password will sign you in.

## Where things are

- `src/app/`: one file per screen (Expo Router)
- `src/components/`: shared pieces such as the form, tab bar, charts and icons
- `src/data/sample.ts`: all sample content and results; replace this when a backend exists
- `src/data/forms.ts`: the fields and options of every form
- `src/data/store.tsx`: in-memory state, reset on restart
- `src/theme/`: colors, fonts and spacing from the design

## Checks

```sh
npm run typecheck
npm run lint
```

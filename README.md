<h1 align="center">DockingApp</h1>

<p align="center">
  <strong>Always-on desk &amp; dock productivity hub built with React Native and Expo</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Expo-53.0-000020?style=flat-square&logo=expo&logoColor=white" alt="Expo">
  <img src="https://img.shields.io/badge/React_Native-Expo_Router-61DAFB?style=flat-square&logo=react&logoColor=black" alt="React Native">
  <img src="https://img.shields.io/badge/TypeScript-5.x-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript">
  <img src="https://img.shields.io/badge/status-prototype-orange?style=flat-square" alt="Status">
</p>

> **In Simple Terms:** **DockingApp** turns a docked phone or tablet on your desk into a clean all-in-one dashboard. It gives you quick access to a **Clock, Timer, Calendar, Goals, Photos, Weather, and Music** screen from one menu, using Expo and React Navigation so the same app runs on Android, iOS, and Web.

---

## Why DockingApp?

| Problem | DockingApp Approach |
| :--- | :--- |
| Switching between 5 separate apps while studying or working breaks focus | Single **Docking Station** launcher linking all desk widgets |
| Default lock screens lack timers, goals, and calendar side by side | Dedicated modular screens (`Clock`, `Timer`, `Calendar`, `Goals`, `Photos`, `Weather`, `Music`) |
| Building separate Android/iOS codebases is slow | Cross-platform **Expo SDK 53** + React Native stack |

---

## Features & Architecture

```text
MainMenuScreen (ScrollView)
  ├── Clock     ──► ClockWidget
  ├── Timer     ──► TimerWidget
  ├── Calendar  ──► CalendarWidget
  ├── Goals     ──► GoalsWidget
  ├── Photos    ──► PhotosWidget
  ├── Weather   ──► WeatherWidget
  └── Music     ──► MusicWidget
```

*(Note: `App.tsx` defines the navigation shell and widget screen routes; individual widget modules under `src/components/` are ready to be wired in.)*

| Component | Purpose |
| :--- | :--- |
| **Stack Navigation** | Smooth screen transitions via `@react-navigation/stack` |
| **New Architecture** | Enabled in `app.json` (`"newArchEnabled": true`) |
| **Media Support** | Configured with `expo-av` for ambient/music widget audio |
| **Portrait Lock** | Locked cleanly for upright phone docks (`"orientation": "portrait"`) |

---

## Project Structure

```text
docking-app/
├── App.tsx           # Root NavigationContainer, Stack navigator & MainMenuScreen
├── app.json          # Expo manifest (name, slug, icons, splash, iOS/Android config)
├── package.json      # Expo ~53.0.20, React Navigation, TypeScript dependencies
├── tsconfig.json     # TypeScript compiler configuration
└── assets/           # App icons and splash assets directory
```

---

## Tech Stack

- **Framework:** Expo `~53.0.20`, React Native
- **Navigation:** `@react-navigation/native` (`^7.1.17`), `@react-navigation/stack` (`^7.4.5`)
- **UI & Audio:** `@expo/vector-icons` (`^14.1.0`), `expo-av`
- **Language:** TypeScript

---

## Getting Started

```bash
git clone https://github.com/princewithwifi/docking-app.git
cd docking-app
npm install
npm start
```

Run on a specific target:

```bash
npm run android
npm run ios
npm run web
```

---

<p align="center">Built by <a href="https://github.com/princewithwifi">princewithwifi</a></p>

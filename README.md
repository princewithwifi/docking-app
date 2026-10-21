# DockingApp

## In Simple Terms
- **What it is for:** A phone docking/desk-mode productivity screen for keeping a clock, timer, calendar, and goals visible in one place.
- **What it does:** Sets up a React Native + Expo dashboard shell with navigation and widget imports (`ClockWidget`, `TimerWidget`, `CalendarWidget`, `GoalsWidget`).
- **How it works:** Built on Expo SDK 53 (`App.tsx`) using `@react-navigation/stack` for screen switching and React Native Views for widget cards. *(Prototype shell — `src/components/` widgets are referenced in `App.tsx` and ready to be implemented.)*

---

## Full Technical Details

### Project Structure
- `App.tsx` — Root component and navigation container
- `app.json` — Expo app manifest (`DockingApp`, `newArchEnabled: true`)
- `package.json` — Dependencies and npm scripts
- `tsconfig.json` — TypeScript configuration

### Tech Stack
- Expo `~53.0.20` & React Native
- `@react-navigation/native` (`^7.1.17`), `@react-navigation/stack` (`^7.4.5`)
- `@expo/vector-icons`, `expo-av`

### Setup & Run
```bash
npm install
npm start
# Or target a specific platform:
npm run android
npm run ios
npm run web
```

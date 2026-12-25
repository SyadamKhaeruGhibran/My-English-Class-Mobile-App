# My English Class (`My-English-Class-Mobile-App`)

A gamified English e-learning mobile application built with **React Native**, **Expo**, **Expo Router**, and **TypeScript**. Designed to make learning English engaging through level-based lessons, interactive quizzes, XP progression, daily streaks, and achievement badges.

## Features

- **Onboarding & Authentication**: Onboarding introduction, Login, and Sign Up screens with local session persistence via `AsyncStorage` (`hooks/useAuth.ts`).
- **Home Dashboard**: Displays learner welcome section, XP & level `ProgressBadge`, quick stats (Lessons, Streak Days, Achievements), and grade-level selection (`Elementary`, `Intermediate`, `Middle School`, `High School`).
- **Lesson Catalog & Filtering**: Browse English lessons filtered by skill category (`All`, `Vocabulary`, `Grammar`, `Listening`, `Speaking`) with duration, difficulty level, and progress indicators.
- **Interactive Lesson & Quiz View**: Step-by-step learning flow (`intro` → `lesson` → `quiz` with instant answer feedback → `completion` with XP rewards).
- **Explore & Profile**: Overview of learning features, progress summary, unlocked/locked achievement badges, and account logout.

## Tech Stack

- **Framework**: [Expo](https://expo.dev) (`~54.0.31`) & [React Native](https://reactnative.dev) (`0.81.5`)
- **Routing**: [Expo Router](https://docs.expo.dev/router/introduction) (`~6.0.21`) with typed routes
- **Language**: TypeScript (`~5.9.2`)
- **UI & Storage**: `@expo/vector-icons`, `expo-linear-gradient`, `@react-native-async-storage/async-storage`, `react-native-reanimated`

## Project Structure

```text
├── app/
│   ├── _layout.tsx            # Root navigation & onboarding/auth routing
│   ├── lessonview.tsx         # Interactive lesson & quiz screen
│   ├── (auth)/                # Onboarding, Login, and Sign Up screens
│   └── (tabs)/                # Home, Lesson List, Explore, and Profile tabs
├── components/                # Reusable UI components & navigation bars
├── constants/                 # Theme colors and constants
├── hooks/                     # Custom hooks (useAuth, theme & color scheme)
└── assets/                    # App icons and splash images
```

## Getting Started

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Start the development server**

   ```bash
   npx expo start
   ```

   You can then open the app using:
   - `npm run android` (Android emulator / device)
   - `npm run ios` (iOS simulator)
   - `npm run web` (Web browser)
   - [Expo Go](https://expo.dev/go) on a physical device

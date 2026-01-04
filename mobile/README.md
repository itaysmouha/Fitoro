# Fitoro Mobile App

React Native mobile app for trainees using Expo.

## Features

- Authentication with JWT
- Workout tracking and logging
- Nutrition tracking
- Progress monitoring with charts
- Profile management

## Tech Stack

- React Native (Expo)
- TypeScript
- React Navigation
- AsyncStorage for local persistence

## Setup

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

3. Run on device/simulator:
```bash
# iOS
npm run ios

# Android
npm run android
```

## Project Structure

```
mobile/
├── src/
│   ├── components/       # Reusable components
│   ├── contexts/         # React contexts
│   ├── screens/          # Screen components
│   │   ├── auth/
│   │   ├── home/
│   │   ├── workouts/
│   │   ├── nutrition/
│   │   ├── progress/
│   │   └── profile/
│   ├── services/         # API client
│   └── types/            # TypeScript types
├── App.tsx               # Root component
└── package.json
```

## API Configuration

Update the API_BASE_URL in `src/services/api.ts` to point to your backend server.

# Fitoro Dashboard - React SPA

This is the standalone React dashboard for Fitoro fitness coaching platform. It consumes the FastAPI backend.

## Tech Stack

- React 19
- TypeScript
- Vite
- React Router
- Tailwind CSS v4
- shadcn/ui components

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Create `.env` file:
```bash
cp .env.example .env
```

3. Start development server:
```bash
npm run dev
```

The app will run on `http://localhost:3000`

## Project Structure

```
src/
├── components/       # Reusable UI components
├── contexts/         # React contexts (Auth)
├── hooks/            # Custom hooks for data fetching
├── lib/              # Utilities, types, mock data
├── pages/            # Page components
│   ├── auth/         # Login page
│   ├── dashboard/    # Dashboard home
│   ├── trainees/     # Trainee management
│   ├── workout-builder/
│   ├── nutrition-planner/
│   ├── insights/     # ML insights
│   ├── reports/
│   ├── notifications/
│   └── settings/
├── App.tsx           # Root component with routing
└── main.tsx          # Entry point
```

## API Integration

The app connects to the FastAPI backend at the URL specified in `VITE_API_BASE_URL`.

All API calls are handled through `src/lib/api.ts` which provides:
- Authentication (login, logout, getCurrentUser)
- Trainees CRUD operations
- Workouts management
- Nutrition tracking
- Body metrics
- ML insights
- Reports generation

## Authentication

The app uses JWT token authentication stored in localStorage. Protected routes redirect to login if unauthenticated.

## Build

```bash
npm run build
```

The production build will be in the `dist/` directory.

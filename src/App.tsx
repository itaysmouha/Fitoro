"use client"

import type React from "react"

import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom"
import { AuthProvider, useAuth } from "./contexts/AuthContext"
import { DashboardLayout } from "./components/layouts/DashboardLayout"
import { LoginPage } from "./pages/auth/LoginPage"
import { DashboardPage } from "./pages/dashboard/DashboardPage"
import { TraineesListPage } from "./pages/trainees/TraineesListPage"
import { AddTraineePage } from "./pages/trainees/AddTraineePage"
import { TraineeProfilePage } from "./pages/trainees/TraineeProfilePage"
import { WorkoutBuilderPage } from "./pages/workout-builder/WorkoutBuilderPage"
import { NutritionPlannerPage } from "./pages/nutrition-planner/NutritionPlannerPage"
import { MLInsightsPage } from "./pages/insights/MLInsightsPage"
import { ReportsPage } from "./pages/reports/ReportsPage"
import { NotificationsPage } from "./pages/notifications/NotificationsPage"
import { SettingsPage } from "./pages/settings/SettingsPage"

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, isLoading } = useAuth()

  if (isLoading) {
    return <div className="flex items-center justify-center min-h-screen">Loading...</div>
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }

  return <>{children}</>
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <DashboardLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<DashboardPage />} />
        <Route path="trainees" element={<TraineesListPage />} />
        <Route path="trainees/new" element={<AddTraineePage />} />
        <Route path="trainees/:id" element={<TraineeProfilePage />} />
        <Route path="workout-builder" element={<WorkoutBuilderPage />} />
        <Route path="nutrition-planner" element={<NutritionPlannerPage />} />
        <Route path="insights" element={<MLInsightsPage />} />
        <Route path="reports" element={<ReportsPage />} />
        <Route path="notifications" element={<NotificationsPage />} />
        <Route path="settings" element={<SettingsPage />} />
      </Route>
      <Route path="/" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  )
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AuthProvider>
  )
}

// API client for FastAPI backend

/// <reference types="vite/client" />

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8000"

interface ApiResponse<T> {
  data: T
  error?: string
}

class ApiClient {
  private token: string | null = null

  constructor() {
    this.token = localStorage.getItem("auth_token")
  }

  private async request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
    const headers: Record<string, string> = {
      "Content-Type": "application/json",
      ...(options.headers as Record<string, string>),
    }

    if (this.token) {
      headers["Authorization"] = `Bearer ${this.token}`
    }

    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers,
    })

    if (!response.ok) {
      throw new Error(`API Error: ${response.statusText}`)
    }

    return response.json()
  }

  // Auth
  async login(email: string, password: string) {
    // Backend expects OAuth2 form data with 'username' and 'password' fields
    const formData = new URLSearchParams()
    formData.append('username', email)
    formData.append('password', password)
    
    const response = await fetch(`${API_BASE_URL}/api/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: formData,
    })

    if (!response.ok) {
      throw new Error(`API Error: ${response.statusText}`)
    }

    const data = await response.json() as { access_token: string; token_type: string }
    this.token = data.access_token
    localStorage.setItem("auth_token", data.access_token)
    return data
  }

  async logout() {
    await this.request("/api/auth/logout", { method: "POST" })
    this.token = null
    localStorage.removeItem("auth_token")
  }

  async getCurrentUser() {
    return this.request<{ id: string; email: string; name: string }>("/api/auth/me")
  }

  // Trainees
  async getTrainees() {
    return this.request<any[]>("/api/trainees")
  }

  async getTrainee(id: string) {
    return this.request<any>(`/api/trainees/${id}`)
  }

  async createTrainee(trainee: any) {
    return this.request<any>("/api/trainees", {
      method: "POST",
      body: JSON.stringify(trainee),
    })
  }

  async updateTrainee(id: string, trainee: any) {
    return this.request<any>(`/api/trainees/${id}`, {
      method: "PUT",
      body: JSON.stringify(trainee),
    })
  }

  // Workouts
  async getTraineeWorkouts(traineeId: string) {
    return this.request<any[]>(`/api/trainees/${traineeId}/workouts`)
  }

  async createWorkout(traineeId: string, workout: any) {
    return this.request<any>(`/api/trainees/${traineeId}/workouts`, {
      method: "POST",
      body: JSON.stringify(workout),
    })
  }

  async getExercises() {
    return this.request<any[]>("/api/exercises")
  }

  // Nutrition
  async getTraineeMeals(traineeId: string) {
    return this.request<any[]>(`/api/trainees/${traineeId}/meals`)
  }

  async createMeal(traineeId: string, meal: any) {
    return this.request<any>(`/api/trainees/${traineeId}/meals`, {
      method: "POST",
      body: JSON.stringify(meal),
    })
  }

  async getFoodItems() {
    return this.request<any[]>("/api/food-items")
  }

  // Body Metrics
  async getTraineeMeasurements(traineeId: string) {
    return this.request<any[]>(`/api/trainees/${traineeId}/measurements`)
  }

  async createMeasurement(traineeId: string, measurement: any) {
    return this.request<any>(`/api/trainees/${traineeId}/measurements`, {
      method: "POST",
      body: JSON.stringify(measurement),
    })
  }

  // ML Insights
  async getInsights() {
    return this.request<any[]>("/api/insights")
  }

  async getTraineeInsights(traineeId: string) {
    return this.request<any[]>(`/api/trainees/${traineeId}/insights`)
  }

  // Reports
  async getReports() {
    return this.request<any[]>("/api/reports")
  }

  async generateReport(traineeId: string, type: string) {
    return this.request<any>("/api/reports/generate", {
      method: "POST",
      body: JSON.stringify({ trainee_id: traineeId, type }),
    })
  }
}

export const apiClient = new ApiClient()

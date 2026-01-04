import AsyncStorage from "@react-native-async-storage/async-storage"

const API_BASE_URL = "http://localhost:8000"

class ApiClient {
  private async getToken(): Promise<string | null> {
    return await AsyncStorage.getItem("auth_token")
  }

  private async request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
    const token = await this.getToken()
    const headers: HeadersInit = {
      "Content-Type": "application/json",
      ...options.headers,
    }

    if (token) {
      headers["Authorization"] = `Bearer ${token}`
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

  async login(email: string, password: string) {
    const formData = new URLSearchParams()
    formData.append("username", email)
    formData.append("password", password)

    const response = await fetch(`${API_BASE_URL}/api/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: formData,
    })

    return response.json()
  }

  async logout() {
    return this.request("/api/auth/logout", { method: "POST" })
  }

  async getCurrentUser() {
    return this.request<any>("/api/auth/me")
  }

  async getWorkouts() {
    return this.request<any[]>("/api/workouts")
  }

  async getMeals() {
    return this.request<any[]>("/api/meals")
  }

  async getMeasurements() {
    return this.request<any[]>("/api/measurements")
  }
}

export const apiClient = new ApiClient()

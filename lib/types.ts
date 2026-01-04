// Trainee data types
export interface Trainee {
  id: string
  name: string
  photoUrl: string
  age: number
  weight: number
  height: number
  goal: "Fat Loss" | "Muscle Gain" | "Maintenance" | "Athletic Performance"
  experienceLevel: "Beginner" | "Intermediate" | "Advanced"
  alerts: Alert[]
  lastWorkoutDate: string
  streak: number
  weightTrend?: number[]
  status?: {
    plateau?: boolean
    fatigue?: boolean
    suggestion?: string
  }
}

export interface Alert {
  type: "warning" | "info" | "success"
  message: string
}

// Workout data types
export interface Workout {
  id: string
  traineeId: string
  category: "Push" | "Pull" | "Legs" | "Full Body" | "Cardio"
  exercises: WorkoutExercise[]
  date: string
  totalVolume?: number
  duration?: number
}

export interface WorkoutExercise {
  exerciseId: string
  sets: number
  reps: number
  weight: number
  rest: number
  notes?: string
}

// Exercise library types
export interface Exercise {
  id: string
  name: string
  muscleGroup: string[]
  equipment: string[]
  difficulty: "Beginner" | "Intermediate" | "Advanced"
  demoUrl?: string
  instructions?: string
}

// Nutrition types
export interface Meal {
  id: string
  traineeId: string
  foodItems: FoodItem[]
  date: string
  totals: MacroTotals
}

export interface FoodItem {
  id: string
  name: string
  servingSize: number
  unit: string
  calories: number
  protein: number
  carbs: number
  fats: number
}

export interface MacroTotals {
  calories: number
  protein: number
  carbs: number
  fats: number
}

// Body measurement types
export interface BodyMeasurement {
  id: string
  traineeId: string
  date: string
  weight: number
  bodyFat?: number
  measurements?: {
    waist?: number
    chest?: number
    arms?: number
    legs?: number
  }
}

// ML Insights types
export interface MLInsight {
  id: string
  type: "plateau" | "fatigue" | "recommendation" | "projection"
  title: string
  description: string
  confidence: number
  actionable: boolean
  suggestions?: string[]
  data?: any
}

// Report types
export interface Report {
  id: string
  traineeId: string
  type: "weekly" | "monthly" | "quarterly"
  period: string
  generated: string
  metrics: {
    workoutsCompleted: number
    adherenceRate: number
    weightChange: number
    volumeChange: number
  }
}

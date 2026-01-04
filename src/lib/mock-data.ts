import type { Trainee, Exercise, MLInsight, FoodItem } from "./types"

export const mockTrainees: Trainee[] = [
  {
    id: "1",
    name: "Sarah Mitchell",
    photoUrl: "/athlete-woman.jpg",
    age: 28,
    weight: 68,
    height: 168,
    goal: "Fat Loss",
    experienceLevel: "Intermediate",
    alerts: [{ type: "warning", message: "Lower back sensitivity" }],
    lastWorkoutDate: "2026-01-02",
    streak: 12,
    weightTrend: [72, 71, 70.5, 69.8, 69, 68.5, 68],
    status: {
      plateau: true,
      suggestion: "Consider increasing cardio volume",
    },
  },
]

export const mockExercises: Exercise[] = [
  {
    id: "ex1",
    name: "Barbell Bench Press",
    muscleGroup: ["Chest", "Triceps", "Shoulders"],
    equipment: ["Barbell", "Bench"],
    difficulty: "Intermediate",
  },
]

export const mockMLInsights: MLInsight[] = [
  {
    id: "ml1",
    type: "plateau",
    title: "Plateau Detected - Bench Press",
    description: "Sarah Mitchell has not progressed on bench press for 3 weeks",
    confidence: 0.89,
    actionable: true,
    suggestions: ["Try pause reps", "Increase training frequency", "Add accessory chest work"],
  },
]

export const mockFoodItems: FoodItem[] = [
  {
    id: "f1",
    name: "Chicken Breast",
    servingSize: 100,
    unit: "g",
    calories: 165,
    protein: 31,
    carbs: 0,
    fats: 3.6,
  },
  {
    id: "f2",
    name: "Brown Rice",
    servingSize: 100,
    unit: "g",
    calories: 111,
    protein: 2.6,
    carbs: 23,
    fats: 0.9,
  },
  {
    id: "f3",
    name: "Broccoli",
    servingSize: 100,
    unit: "g",
    calories: 34,
    protein: 2.8,
    carbs: 7,
    fats: 0.4,
  },
]

"use client"

import { useState } from "react"
import { useExercises } from "../../hooks/useExercises"

interface WorkoutExercise {
  id: string
  name: string
  sets: number
  reps: number
  weight: number
  rest: number
}

export function WorkoutBuilderPage() {
  const { exercises, isLoading } = useExercises()
  const [selectedCategory, setSelectedCategory] = useState<string>("Push")
  const [workoutExercises, setWorkoutExercises] = useState<WorkoutExercise[]>([])
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedMuscleGroup, setSelectedMuscleGroup] = useState<string>("all")

  const categories = ["Push", "Pull", "Legs", "Full Body", "Cardio"]
  const muscleGroups = ["all", "Chest", "Back", "Shoulders", "Arms", "Legs", "Core"]

  const filteredExercises = exercises.filter((exercise) => {
    const matchesSearch = exercise.name.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesMuscleGroup = selectedMuscleGroup === "all" || exercise.muscleGroup.includes(selectedMuscleGroup)
    return matchesSearch && matchesMuscleGroup
  })

  const addExerciseToWorkout = (exerciseId: string, exerciseName: string) => {
    setWorkoutExercises([
      ...workoutExercises,
      {
        id: `${exerciseId}-${Date.now()}`,
        name: exerciseName,
        sets: 3,
        reps: 10,
        weight: 0,
        rest: 90,
      },
    ])
  }

  const removeExercise = (id: string) => {
    setWorkoutExercises(workoutExercises.filter((ex) => ex.id !== id))
  }

  const updateExercise = (id: string, field: keyof WorkoutExercise, value: number) => {
    setWorkoutExercises(workoutExercises.map((ex) => (ex.id === id ? { ...ex, [field]: value } : ex)))
  }

  const totalVolume = workoutExercises.reduce((sum, ex) => sum + ex.sets * ex.reps * ex.weight, 0)
  const estimatedDuration = workoutExercises.reduce((sum, ex) => sum + ex.sets * (ex.rest + 30), 0) / 60

  if (isLoading) {
    return <div className="p-6 lg:p-8">Loading exercises...</div>
  }

  return <div className="p-6 lg:p-8"></div>
}

"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Search, Plus, GripVertical, Trash2, Clock, Dumbbell, Package, Sparkles } from "lucide-react"
import { mockExercises } from "@/lib/mock-data"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

interface WorkoutExercise {
  id: string
  name: string
  sets: number
  reps: number
  weight: number
  rest: number
}

export default function WorkoutBuilderPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("Push")
  const [workoutExercises, setWorkoutExercises] = useState<WorkoutExercise[]>([])
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedMuscleGroup, setSelectedMuscleGroup] = useState<string>("all")

  const categories = ["Push", "Pull", "Legs", "Full Body", "Cardio"]
  const muscleGroups = ["all", "Chest", "Back", "Shoulders", "Arms", "Legs", "Core"]

  const filteredExercises = mockExercises.filter((exercise) => {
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

  return (
    <div className="p-6 lg:p-8">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-foreground mb-2">Workout Builder</h1>
        <p className="text-muted-foreground">Create and customize workout plans for your trainees</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Exercise Library Panel - Left */}
        <div className="lg:col-span-4">
          <Card className="sticky top-6">
            <CardHeader>
              <CardTitle className="text-lg">Exercise Library</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Search */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search exercises..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9"
                />
              </div>

              {/* Muscle Group Filter */}
              <Select value={selectedMuscleGroup} onValueChange={setSelectedMuscleGroup}>
                <SelectTrigger>
                  <SelectValue placeholder="Filter by muscle group" />
                </SelectTrigger>
                <SelectContent>
                  {muscleGroups.map((group) => (
                    <SelectItem key={group} value={group}>
                      {group === "all" ? "All Muscle Groups" : group}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              {/* Exercise List */}
              <div className="space-y-2 max-h-[600px] overflow-y-auto pr-2">
                {filteredExercises.map((exercise) => (
                  <div
                    key={exercise.id}
                    className="group flex items-start justify-between gap-3 rounded-lg border border-border bg-card p-3 hover:bg-muted transition-colors"
                  >
                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm font-semibold text-foreground leading-tight">{exercise.name}</h4>
                      <div className="flex flex-wrap gap-1 mt-1">
                        {exercise.muscleGroup.slice(0, 2).map((muscle) => (
                          <Badge key={muscle} variant="secondary" className="text-xs">
                            {muscle}
                          </Badge>
                        ))}
                      </div>
                      <p className="text-xs text-muted-foreground mt-1">{exercise.difficulty}</p>
                    </div>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => addExerciseToWorkout(exercise.id, exercise.name)}
                      className="opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <Plus className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Workout Flow Panel - Middle */}
        <div className="lg:col-span-5">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg">Workout Plan</CardTitle>
                <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                  <SelectTrigger className="w-[150px]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((category) => (
                      <SelectItem key={category} value={category}>
                        {category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </CardHeader>
            <CardContent>
              {workoutExercises.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <Dumbbell className="h-12 w-12 text-muted-foreground mb-3" />
                  <p className="text-sm text-muted-foreground">No exercises added yet</p>
                  <p className="text-xs text-muted-foreground mt-1">Select exercises from the library to get started</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {workoutExercises.map((exercise, index) => (
                    <div key={exercise.id} className="rounded-lg border border-border bg-muted/30 p-4">
                      <div className="flex items-start gap-3 mb-3">
                        <GripVertical className="h-5 w-5 text-muted-foreground cursor-grab mt-1" />
                        <div className="flex-1">
                          <h4 className="font-semibold text-foreground">
                            {index + 1}. {exercise.name}
                          </h4>
                        </div>
                        <Button size="sm" variant="ghost" onClick={() => removeExercise(exercise.id)}>
                          <Trash2 className="h-4 w-4 text-destructive" />
                        </Button>
                      </div>

                      <div className="grid grid-cols-4 gap-3">
                        <div>
                          <label className="text-xs text-muted-foreground mb-1 block">Sets</label>
                          <Input
                            type="number"
                            value={exercise.sets}
                            onChange={(e) => updateExercise(exercise.id, "sets", Number(e.target.value))}
                            className="h-9"
                            min="1"
                          />
                        </div>
                        <div>
                          <label className="text-xs text-muted-foreground mb-1 block">Reps</label>
                          <Input
                            type="number"
                            value={exercise.reps}
                            onChange={(e) => updateExercise(exercise.id, "reps", Number(e.target.value))}
                            className="h-9"
                            min="1"
                          />
                        </div>
                        <div>
                          <label className="text-xs text-muted-foreground mb-1 block">Weight (kg)</label>
                          <Input
                            type="number"
                            value={exercise.weight}
                            onChange={(e) => updateExercise(exercise.id, "weight", Number(e.target.value))}
                            className="h-9"
                            min="0"
                            step="2.5"
                          />
                        </div>
                        <div>
                          <label className="text-xs text-muted-foreground mb-1 block">Rest (s)</label>
                          <Input
                            type="number"
                            value={exercise.rest}
                            onChange={(e) => updateExercise(exercise.id, "rest", Number(e.target.value))}
                            className="h-9"
                            min="0"
                            step="15"
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Summary Panel - Right */}
        <div className="lg:col-span-3">
          <div className="space-y-4 sticky top-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Workout Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Dumbbell className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm text-muted-foreground">Total Volume</span>
                  </div>
                  <span className="text-lg font-bold text-primary">{totalVolume.toLocaleString()} kg</span>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm text-muted-foreground">Duration</span>
                  </div>
                  <span className="text-lg font-bold text-foreground">{Math.round(estimatedDuration)} min</span>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Package className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm text-muted-foreground">Exercises</span>
                  </div>
                  <span className="text-lg font-bold text-foreground">{workoutExercises.length}</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-accent" />
                  ML Suggestions
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {workoutExercises.length > 0 ? (
                    <>
                      <div className="rounded-lg bg-accent/10 border border-accent/30 p-3">
                        <p className="text-xs text-foreground font-medium mb-1">Volume Recommendation</p>
                        <p className="text-xs text-muted-foreground">
                          Consider adding 2-3 more exercises for optimal hypertrophy stimulus
                        </p>
                      </div>
                      <div className="rounded-lg bg-primary/10 border border-primary/30 p-3">
                        <p className="text-xs text-foreground font-medium mb-1">Exercise Balance</p>
                        <p className="text-xs text-muted-foreground">Good push-pull ratio. Workout is well-balanced</p>
                      </div>
                    </>
                  ) : (
                    <p className="text-xs text-muted-foreground">Add exercises to see AI-powered suggestions</p>
                  )}
                </div>
              </CardContent>
            </Card>

            <Button className="w-full" size="lg" disabled={workoutExercises.length === 0}>
              Save Workout Plan
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

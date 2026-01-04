"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Search, Plus, Trash2, Sparkles } from "lucide-react"
import { mockFoodItems } from "@/lib/mock-data"
import type { FoodItem } from "@/lib/types"
import { MacroProgressBar } from "@/components/macro-progress-bar"

interface MealFood extends FoodItem {
  servings: number
}

interface MealSection {
  name: string
  foods: MealFood[]
}

export default function NutritionPlannerPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [meals, setMeals] = useState<MealSection[]>([
    { name: "Breakfast", foods: [] },
    { name: "Lunch", foods: [] },
    { name: "Dinner", foods: [] },
    { name: "Snacks", foods: [] },
  ])

  const targets = {
    calories: 2200,
    protein: 165,
    carbs: 220,
    fats: 70,
  }

  const filteredFoods = mockFoodItems.filter((food) => food.name.toLowerCase().includes(searchQuery.toLowerCase()))

  const addFoodToMeal = (mealIndex: number, food: FoodItem) => {
    const newMeals = [...meals]
    newMeals[mealIndex].foods.push({ ...food, servings: 1 })
    setMeals(newMeals)
  }

  const removeFoodFromMeal = (mealIndex: number, foodIndex: number) => {
    const newMeals = [...meals]
    newMeals[mealIndex].foods.splice(foodIndex, 1)
    setMeals(newMeals)
  }

  const updateServings = (mealIndex: number, foodIndex: number, servings: number) => {
    const newMeals = [...meals]
    newMeals[mealIndex].foods[foodIndex].servings = servings
    setMeals(newMeals)
  }

  // Calculate totals
  const totals = meals.reduce(
    (acc, meal) => {
      meal.foods.forEach((food) => {
        acc.calories += food.calories * food.servings
        acc.protein += food.protein * food.servings
        acc.carbs += food.carbs * food.servings
        acc.fats += food.fats * food.servings
      })
      return acc
    },
    { calories: 0, protein: 0, carbs: 0, fats: 0 },
  )

  return (
    <div className="p-6 lg:p-8">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-foreground mb-2">Nutrition Planner</h1>
        <p className="text-muted-foreground">Create personalized meal plans for your trainees</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Food Search Panel - Left */}
        <div className="lg:col-span-4">
          <Card className="sticky top-6">
            <CardHeader>
              <CardTitle className="text-lg">Food Library</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Search */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search foods..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9"
                />
              </div>

              {/* Food List */}
              <div className="space-y-2 max-h-[600px] overflow-y-auto pr-2">
                {filteredFoods.map((food) => (
                  <div
                    key={food.id}
                    className="rounded-lg border border-border bg-card p-3 hover:bg-muted transition-colors"
                  >
                    <div className="flex items-start justify-between gap-3 mb-2">
                      <div className="flex-1">
                        <h4 className="text-sm font-semibold text-foreground">{food.name}</h4>
                        <p className="text-xs text-muted-foreground">
                          {food.servingSize}
                          {food.unit} serving
                        </p>
                      </div>
                      <Badge variant="secondary" className="text-xs whitespace-nowrap">
                        {food.calories} cal
                      </Badge>
                    </div>
                    <div className="grid grid-cols-3 gap-2 text-xs mb-2">
                      <div>
                        <span className="text-muted-foreground">P:</span>
                        <span className="font-medium text-foreground ml-1">{food.protein}g</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">C:</span>
                        <span className="font-medium text-foreground ml-1">{food.carbs}g</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">F:</span>
                        <span className="font-medium text-foreground ml-1">{food.fats}g</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Meal Composition Panel - Middle */}
        <div className="lg:col-span-5">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Daily Meal Plan</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {meals.map((meal, mealIndex) => (
                <div key={meal.name} className="rounded-lg border border-border bg-muted/30 p-4">
                  <h3 className="font-semibold text-foreground mb-3">{meal.name}</h3>

                  {meal.foods.length === 0 ? (
                    <div className="text-center py-6">
                      <p className="text-sm text-muted-foreground">No foods added</p>
                      <p className="text-xs text-muted-foreground mt-1">Click on foods to add them</p>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      {meal.foods.map((food, foodIndex) => (
                        <div
                          key={`${food.id}-${foodIndex}`}
                          className="flex items-center gap-3 rounded-lg bg-card border border-border p-3"
                        >
                          <div className="flex-1 min-w-0">
                            <h4 className="text-sm font-medium text-foreground">{food.name}</h4>
                            <div className="grid grid-cols-4 gap-2 text-xs mt-1">
                              <div>
                                <span className="text-muted-foreground">Cal:</span>
                                <span className="font-medium text-foreground ml-1">
                                  {Math.round(food.calories * food.servings)}
                                </span>
                              </div>
                              <div>
                                <span className="text-muted-foreground">P:</span>
                                <span className="font-medium text-foreground ml-1">
                                  {Math.round(food.protein * food.servings)}g
                                </span>
                              </div>
                              <div>
                                <span className="text-muted-foreground">C:</span>
                                <span className="font-medium text-foreground ml-1">
                                  {Math.round(food.carbs * food.servings)}g
                                </span>
                              </div>
                              <div>
                                <span className="text-muted-foreground">F:</span>
                                <span className="font-medium text-foreground ml-1">
                                  {Math.round(food.fats * food.servings)}g
                                </span>
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <Input
                              type="number"
                              value={food.servings}
                              onChange={(e) => updateServings(mealIndex, foodIndex, Number(e.target.value))}
                              className="w-16 h-8 text-xs"
                              min="0.5"
                              step="0.5"
                            />
                            <Button size="sm" variant="ghost" onClick={() => removeFoodFromMeal(mealIndex, foodIndex)}>
                              <Trash2 className="h-4 w-4 text-destructive" />
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="mt-3 pt-3 border-t border-border">
                    <div className="relative">
                      <select
                        className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground appearance-none cursor-pointer hover:bg-muted transition-colors"
                        onChange={(e) => {
                          const food = mockFoodItems.find((f) => f.id === e.target.value)
                          if (food) {
                            addFoodToMeal(mealIndex, food)
                            e.target.value = ""
                          }
                        }}
                        defaultValue=""
                      >
                        <option value="" disabled>
                          Add food to {meal.name.toLowerCase()}
                        </option>
                        {mockFoodItems.map((food) => (
                          <option key={food.id} value={food.id}>
                            {food.name} - {food.calories} cal
                          </option>
                        ))}
                      </select>
                      <Plus className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Macro Summary Panel - Right */}
        <div className="lg:col-span-3">
          <div className="space-y-4 sticky top-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Macro Targets</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <MacroProgressBar
                  label="Calories"
                  current={Math.round(totals.calories)}
                  target={targets.calories}
                  unit="kcal"
                  color="var(--primary)"
                />
                <MacroProgressBar
                  label="Protein"
                  current={Math.round(totals.protein)}
                  target={targets.protein}
                  unit="g"
                  color="var(--accent)"
                />
                <MacroProgressBar
                  label="Carbs"
                  current={Math.round(totals.carbs)}
                  target={targets.carbs}
                  unit="g"
                  color="var(--chart-3)"
                />
                <MacroProgressBar
                  label="Fats"
                  current={Math.round(totals.fats)}
                  target={targets.fats}
                  unit="g"
                  color="var(--chart-4)"
                />
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-accent" />
                  AI Optimization
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {meals.some((m) => m.foods.length > 0) ? (
                  <>
                    <div className="rounded-lg bg-accent/10 border border-accent/30 p-3">
                      <p className="text-xs text-foreground font-medium mb-1">Protein Distribution</p>
                      <p className="text-xs text-muted-foreground">
                        Consider spreading protein more evenly across meals for better absorption
                      </p>
                    </div>
                    <Button variant="outline" className="w-full gap-2 bg-transparent">
                      <Sparkles className="h-4 w-4" />
                      Optimize Day
                    </Button>
                  </>
                ) : (
                  <p className="text-xs text-muted-foreground">Add foods to see AI-powered optimization suggestions</p>
                )}
              </CardContent>
            </Card>

            <Button className="w-full" size="lg" disabled={meals.every((m) => m.foods.length === 0)}>
              Save Meal Plan
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

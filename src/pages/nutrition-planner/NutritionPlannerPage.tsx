"use client"

import { useState } from "react"
import type { FoodItem } from "../../lib/types"
import { mockFoodItems } from "../../lib/mock-data"

interface MealFood extends FoodItem {
  servings: number
}

interface MealSection {
  name: string
  foods: MealFood[]
}

export function NutritionPlannerPage() {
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

  return (
    <div className="p-6 lg:p-8">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-foreground mb-2">Nutrition Planner</h1>
        <p className="text-muted-foreground">Create personalized meal plans for your trainees</p>
      </div>
    </div>
  )
}

"use client"

import { useState, useEffect } from "react"
import { apiClient } from "../lib/api"
import type { Exercise } from "../lib/types"

export function useExercises() {
  const [exercises, setExercises] = useState<Exercise[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    apiClient
      .getExercises()
      .then(setExercises)
      .catch((err) => setError(err.message))
      .finally(() => setIsLoading(false))
  }, [])

  return { exercises, isLoading, error }
}

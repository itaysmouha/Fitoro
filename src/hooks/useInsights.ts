"use client"

import { useState, useEffect } from "react"
import { apiClient } from "../lib/api"
import type { MLInsight } from "../lib/types"

export function useInsights() {
  const [insights, setInsights] = useState<MLInsight[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    apiClient
      .getInsights()
      .then(setInsights)
      .catch((err) => setError(err.message))
      .finally(() => setIsLoading(false))
  }, [])

  return { insights, isLoading, error }
}

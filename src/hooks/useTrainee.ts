"use client"

import { useState, useEffect } from "react"
import { apiClient } from "../lib/api"
import type { Trainee } from "../lib/types"

export function useTrainee(id: string) {
  const [trainee, setTrainee] = useState<Trainee | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    apiClient
      .getTrainee(id)
      .then(setTrainee)
      .catch((err) => setError(err.message))
      .finally(() => setIsLoading(false))
  }, [id])

  return { trainee, isLoading, error }
}

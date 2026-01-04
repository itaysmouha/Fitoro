"use client"

import { useState, useEffect } from "react"
import { apiClient } from "../lib/api"
import type { Trainee } from "../lib/types"

export function useTrainees() {
  const [trainees, setTrainees] = useState<Trainee[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    apiClient
      .getTrainees()
      .then(setTrainees)
      .catch((err) => setError(err.message))
      .finally(() => setIsLoading(false))
  }, [])

  const refetch = async () => {
    setIsLoading(true)
    try {
      const data = await apiClient.getTrainees()
      setTrainees(data)
    } catch (err: any) {
      setError(err.message)
    } finally {
      setIsLoading(false)
    }
  }

  return { trainees, isLoading, error, refetch }
}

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

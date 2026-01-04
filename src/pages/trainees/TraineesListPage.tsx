import { useEffect, useState } from "react"
import { apiClient } from "@/src/lib/api"
import { TraineeCard } from "@/components/trainee-card"
import type { Trainee } from "@/lib/types"

export function TraineesListPage() {
  const [trainees, setTrainees] = useState<Trainee[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const fetchTrainees = async () => {
      try {
        const data = await apiClient.getTrainees()
        setTrainees(data)
      } catch (error) {
        console.error("Failed to fetch trainees:", error)
      } finally {
        setIsLoading(false)
      }
    }

    fetchTrainees()
  }, [])

  if (isLoading) {
    return <div className="flex items-center justify-center min-h-[400px]">Loading...</div>
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Trainees</h1>
        <p className="text-muted-foreground">Manage and view all your trainees</p>
      </div>

      {trainees.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-muted-foreground">No trainees found</p>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {trainees.map((trainee) => (
            <TraineeCard key={trainee.id} trainee={trainee} />
          ))}
        </div>
      )}
    </div>
  )
}

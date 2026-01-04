"use client"

import { useParams } from "react-router-dom"
import { useTrainee } from "../../hooks/useTrainee"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { AlertTriangle } from "lucide-react"

export function TraineeProfilePage() {
  const { id } = useParams<{ id: string }>()
  const { trainee, isLoading, error } = useTrainee(id!)

  if (isLoading) {
    return <div className="p-6 lg:p-8">Loading trainee profile...</div>
  }

  if (error || !trainee) {
    return <div className="p-6 lg:p-8 text-destructive">Error: {error || "Trainee not found"}</div>
  }

  const weightChange = trainee.weightTrend && trainee.weightTrend.length >= 2
    ? trainee.weightTrend[trainee.weightTrend.length - 1] - trainee.weightTrend[0]
    : 0

  return (
    <div className="p-6 lg:p-8 max-w-7xl mx-auto">
      {/* Header Section */}
      <div className="mb-8">
        <div className="flex flex-col md:flex-row md:items-start gap-6">
          <Avatar className="h-24 w-24 border-4 border-primary/20">
            <AvatarImage src={trainee.photoUrl || "/placeholder.svg"} alt={trainee.name} />
            <AvatarFallback className="text-2xl">
              {trainee.name
                .split(" ")
                .map((n) => n[0])
                .join("")}
            </AvatarFallback>
          </Avatar>

          <div className="flex-1">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <h1 className="text-3xl font-bold text-foreground mb-2">{trainee.name}</h1>
                <div className="flex flex-wrap items-center gap-2 mb-3">
                  <Badge variant="secondary" className="text-sm">
                    {trainee.goal}
                  </Badge>
                  <Badge variant="outline" className="text-sm">
                    {trainee.experienceLevel}
                  </Badge>
                  <span className="text-sm text-muted-foreground">
                    {trainee.age} years • {trainee.height} cm
                  </span>
                </div>
                {trainee.alerts.length > 0 && (
                  <div className="flex items-center gap-2 text-warning">
                    <AlertTriangle className="h-4 w-4" />
                    <span className="text-sm font-medium">{trainee.alerts[0].message}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

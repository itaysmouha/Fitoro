import { Link } from "react-router-dom"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { TrendingDown, TrendingUp, AlertTriangle, Zap } from "lucide-react"
import type { Trainee } from "@/lib/types"

interface TraineeCardProps {
  trainee: Trainee
}

export function TraineeCard({ trainee }: TraineeCardProps) {
  const weightChange = trainee.weightTrend && trainee.weightTrend.length >= 2 
    ? trainee.weightTrend[trainee.weightTrend.length - 1] - trainee.weightTrend[0] 
    : 0
  const isWeightDecreasing = weightChange < 0

  return (
    <Link to={`/dashboard/trainees/${trainee.id}`}>
      <Card className="group cursor-pointer transition-all hover:shadow-lg hover:border-primary/50">
        <CardContent className="p-6">
          <div className="flex items-start justify-between">
            <div className="flex items-start gap-4">
              <Avatar className="h-14 w-14 border-2 border-primary/20">
                <AvatarImage src={trainee.photoUrl || "/placeholder.svg"} alt={trainee.name} />
                <AvatarFallback>
                  {trainee.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </AvatarFallback>
              </Avatar>
              <div>
                <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                  {trainee.name}
                </h3>
                <div className="flex items-center gap-2 mt-1">
                  <Badge variant="secondary" className="text-xs">
                    {trainee.goal}
                  </Badge>
                  <Badge variant="outline" className="text-xs">
                    {trainee.experienceLevel}
                  </Badge>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {isWeightDecreasing ? (
                <TrendingDown className="h-5 w-5 text-accent" />
              ) : (
                <TrendingUp className="h-5 w-5 text-primary" />
              )}
              <span className="text-sm font-medium text-muted-foreground">{Math.abs(weightChange).toFixed(1)} kg</span>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-3 gap-4">
            <div>
              <p className="text-xs text-muted-foreground">Last Workout</p>
              <p className="text-sm font-semibold text-foreground">
                {new Date(trainee.lastWorkoutDate).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                })}
              </p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Streak</p>
              <p className="text-sm font-semibold text-foreground flex items-center gap-1">
                <Zap className="h-3 w-3 text-warning" />
                {trainee.streak} days
              </p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Weight</p>
              <p className="text-sm font-semibold text-foreground">{trainee.weight} kg</p>
            </div>
          </div>

          {(trainee.status?.plateau || trainee.status?.fatigue || trainee.alerts.length > 0) && (
            <div className="mt-4 pt-4 border-t border-border">
              <div className="flex flex-wrap gap-2">
                {trainee.status?.plateau && (
                  <Badge variant="outline" className="text-xs bg-warning/10 text-warning border-warning/30">
                    <AlertTriangle className="h-3 w-3 mr-1" />
                    Plateau
                  </Badge>
                )}
                {trainee.status?.fatigue && (
                  <Badge variant="outline" className="text-xs bg-destructive/10 text-destructive border-destructive/30">
                    <AlertTriangle className="h-3 w-3 mr-1" />
                    Fatigue Risk
                  </Badge>
                )}
                {trainee.alerts.length > 0 && (
                  <Badge variant="outline" className="text-xs">
                    {trainee.alerts[0].message}
                  </Badge>
                )}
              </div>
              {trainee.status?.suggestion && (
                <p className="text-xs text-muted-foreground mt-2 italic">{trainee.status.suggestion}</p>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </Link>
  )
}

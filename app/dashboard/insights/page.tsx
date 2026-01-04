"use client"

import { InsightCard } from "@/components/insight-card"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  AlertTriangle,
  TrendingUp,
  Sparkles,
  RefreshCw,
  ArrowUp,
  ArrowDown,
  Activity,
  CheckCircle2,
} from "lucide-react"
import { mockTrainees } from "@/lib/mock-data"

export default function MLInsightsPage() {
  return (
    <div className="p-6 lg:p-8">
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">ML Insights</h1>
            <p className="text-muted-foreground">AI-powered recommendations and analysis for your trainees</p>
          </div>
          <Button variant="outline" className="gap-2 bg-transparent">
            <RefreshCw className="h-4 w-4" />
            Refresh Insights
          </Button>
        </div>
      </div>

      <div className="space-y-8">
        {/* Smart Plan Adaptation */}
        <section>
          <h2 className="text-2xl font-semibold text-foreground mb-4 flex items-center gap-2">
            <Sparkles className="h-6 w-6 text-accent" />
            Smart Plan Adaptation
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <InsightCard
              title="Volume Adjustment - Sarah Mitchell"
              confidence={0.89}
              icon={<TrendingUp className="h-5 w-5 text-primary" />}
              actionButton={{
                label: "Apply Recommendation",
                onClick: () => {},
              }}
            >
              <div className="space-y-4">
                <div className="rounded-lg bg-primary/10 border border-primary/30 p-4">
                  <p className="text-sm font-medium text-foreground mb-2">Recommended Adjustment</p>
                  <p className="text-sm text-muted-foreground">
                    Increase lower-body training volume by 10% to overcome plateau
                  </p>
                </div>
                <div className="space-y-2">
                  <h4 className="text-sm font-semibold text-foreground">Reasoning:</h4>
                  <ul className="text-sm text-muted-foreground space-y-1 list-disc list-inside">
                    <li>Current lower-body volume: 12 sets/week</li>
                    <li>Recommended: 13-14 sets/week</li>
                    <li>Recent plateau in squat progression</li>
                    <li>Recovery metrics indicate capacity for more volume</li>
                  </ul>
                </div>
              </div>
            </InsightCard>

            <InsightCard
              title="Rest Period Optimization - Marcus Johnson"
              confidence={0.82}
              icon={<Activity className="h-5 w-5 text-accent" />}
              actionButton={{
                label: "Apply Recommendation",
                onClick: () => {},
              }}
            >
              <div className="space-y-4">
                <div className="rounded-lg bg-accent/10 border border-accent/30 p-4">
                  <p className="text-sm font-medium text-foreground mb-2">Recommended Adjustment</p>
                  <p className="text-sm text-muted-foreground">
                    Extend rest periods for compound lifts to 3-4 minutes for better strength gains
                  </p>
                </div>
                <div className="space-y-2">
                  <h4 className="text-sm font-semibold text-foreground">Reasoning:</h4>
                  <ul className="text-sm text-muted-foreground space-y-1 list-disc list-inside">
                    <li>Current rest: 2-2.5 minutes between sets</li>
                    <li>Performance drops significantly on later sets</li>
                    <li>Goal: Maximize strength development</li>
                    <li>Longer rest shown to improve total volume</li>
                  </ul>
                </div>
              </div>
            </InsightCard>
          </div>
        </section>

        {/* Plateau Detection */}
        <section>
          <h2 className="text-2xl font-semibold text-foreground mb-4 flex items-center gap-2">
            <AlertTriangle className="h-6 w-6 text-warning" />
            Plateau Detection
          </h2>
          <div className="grid grid-cols-1 gap-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Active Plateaus Across All Trainees</CardTitle>
                <CardDescription>Exercises showing no progress for 2+ weeks</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    {
                      trainee: "Sarah Mitchell",
                      exercise: "Bench Press",
                      weeks: 3,
                      weight: 80,
                      suggestions: [
                        "Try pause reps at chest",
                        "Add close-grip bench press variation",
                        "Increase frequency to 2x/week",
                      ],
                    },
                    {
                      trainee: "David Park",
                      exercise: "Overhead Press",
                      weeks: 2,
                      weight: 50,
                      suggestions: [
                        "Focus on shoulder mobility work",
                        "Add more tricep accessory work",
                        "Consider switching to dumbbell variation",
                      ],
                    },
                  ].map((plateau, i) => (
                    <div key={i} className="rounded-lg border border-warning/30 bg-warning/10 p-4">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h4 className="font-semibold text-foreground">
                            {plateau.trainee} - {plateau.exercise}
                          </h4>
                          <p className="text-sm text-muted-foreground mt-1">
                            Stuck at {plateau.weight}kg for {plateau.weeks} weeks
                          </p>
                        </div>
                        <Badge variant="outline" className="bg-warning/20 text-warning border-warning/30">
                          Plateau
                        </Badge>
                      </div>
                      <div className="space-y-2">
                        <p className="text-sm font-medium text-foreground">Suggested Actions:</p>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
                          {plateau.suggestions.map((suggestion, j) => (
                            <Button
                              key={j}
                              variant="outline"
                              size="sm"
                              className="justify-start text-xs h-auto py-2 bg-transparent"
                            >
                              <CheckCircle2 className="h-3 w-3 mr-2 flex-shrink-0" />
                              {suggestion}
                            </Button>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Body Composition Projection */}
        <section>
          <h2 className="text-2xl font-semibold text-foreground mb-4 flex items-center gap-2">
            <TrendingUp className="h-6 w-6 text-primary" />
            Body Composition Projection
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {mockTrainees.slice(0, 3).map((trainee) => {
              const weightChange = trainee.weightTrend[trainee.weightTrend.length - 1] - trainee.weightTrend[0]
              const projectedWeeks = Math.abs((trainee.weight - (trainee.weight + weightChange * 4)) / weightChange)

              return (
                <Card key={trainee.id}>
                  <CardHeader>
                    <CardTitle className="text-base">{trainee.name}</CardTitle>
                    <CardDescription>8-week projection</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">Current Weight</span>
                        <span className="text-lg font-bold text-foreground">{trainee.weight} kg</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">Projected (8 weeks)</span>
                        <div className="flex items-center gap-2">
                          <span className="text-lg font-bold text-primary">
                            {(trainee.weight + weightChange * 8).toFixed(1)} kg
                          </span>
                          {weightChange < 0 ? (
                            <ArrowDown className="h-4 w-4 text-accent" />
                          ) : (
                            <ArrowUp className="h-4 w-4 text-primary" />
                          )}
                        </div>
                      </div>
                      <div className="pt-4 border-t border-border">
                        <div className="h-32 rounded-lg bg-muted flex items-center justify-center text-xs text-muted-foreground">
                          Weight projection chart
                        </div>
                      </div>
                      <Badge
                        variant="outline"
                        className={
                          trainee.goal === "Fat Loss"
                            ? "bg-accent/10 text-accent border-accent/30 w-full justify-center"
                            : "bg-primary/10 text-primary border-primary/30 w-full justify-center"
                        }
                      >
                        On track for {trainee.goal}
                      </Badge>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </section>

        {/* Exercise Substitution */}
        <section>
          <h2 className="text-2xl font-semibold text-foreground mb-4 flex items-center gap-2">
            <RefreshCw className="h-6 w-6 text-secondary" />
            Exercise Substitution Recommendations
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Sarah Mitchell - Lower Back Sensitivity</CardTitle>
                <CardDescription>Alternative exercises for conventional deadlift</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    { name: "Romanian Deadlift", similarity: 92, reason: "Reduced spinal load" },
                    { name: "Trap Bar Deadlift", similarity: 88, reason: "More upright torso position" },
                    { name: "Sumo Deadlift", similarity: 85, reason: "Different leverages, less back stress" },
                  ].map((exercise, i) => (
                    <div key={i} className="flex items-center justify-between p-3 rounded-lg border border-border">
                      <div className="flex-1">
                        <h4 className="text-sm font-semibold text-foreground">{exercise.name}</h4>
                        <p className="text-xs text-muted-foreground mt-1">{exercise.reason}</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <Badge variant="secondary" className="text-xs">
                          {exercise.similarity}% match
                        </Badge>
                        <Button size="sm" variant="outline">
                          Use
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">Emily Chen - Equipment Limitations</CardTitle>
                <CardDescription>Home workout alternatives for leg press</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    { name: "Bulgarian Split Squat", similarity: 87, reason: "Bodyweight or dumbbells" },
                    { name: "Goblet Squat", similarity: 82, reason: "Single dumbbell or kettlebell" },
                    { name: "Walking Lunges", similarity: 79, reason: "Minimal equipment needed" },
                  ].map((exercise, i) => (
                    <div key={i} className="flex items-center justify-between p-3 rounded-lg border border-border">
                      <div className="flex-1">
                        <h4 className="text-sm font-semibold text-foreground">{exercise.name}</h4>
                        <p className="text-xs text-muted-foreground mt-1">{exercise.reason}</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <Badge variant="secondary" className="text-xs">
                          {exercise.similarity}% match
                        </Badge>
                        <Button size="sm" variant="outline">
                          Use
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </section>
      </div>
    </div>
  )
}

import { notFound } from "next/navigation"
import { mockTrainees } from "@/lib/mock-data"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { BodyMetricsChart } from "@/components/body-metrics-chart"
import { StatCard } from "@/components/stat-card"
import { Weight, TrendingDown, Activity, Calendar, AlertTriangle } from "lucide-react"

interface TraineeProfilePageProps {
  params: Promise<{ id: string }>
}

export default async function TraineeProfilePage({ params }: TraineeProfilePageProps) {
  const { id } = await params
  const trainee = mockTrainees.find((t) => t.id === id)

  if (!trainee) {
    notFound()
  }

  const weightChange = trainee.weightTrend[trainee.weightTrend.length - 1] - trainee.weightTrend[0]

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

      {/* Tabbed Interface */}
      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="workouts">Workouts</TabsTrigger>
          <TabsTrigger value="nutrition">Nutrition</TabsTrigger>
          <TabsTrigger value="metrics">Body Metrics</TabsTrigger>
          <TabsTrigger value="history">History</TabsTrigger>
          <TabsTrigger value="insights">ML Insights</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-6">
          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard title="Current Weight" value={`${trainee.weight} kg`} icon={Weight} />
            <StatCard
              title="Weight Change"
              value={`${weightChange > 0 ? "+" : ""}${weightChange.toFixed(1)} kg`}
              icon={TrendingDown}
              subtitle="Last 7 days"
            />
            <StatCard title="Active Streak" value={`${trainee.streak} days`} icon={Activity} />
            <StatCard
              title="Last Workout"
              value={new Date(trainee.lastWorkoutDate).toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
              })}
              icon={Calendar}
            />
          </div>

          {/* Charts and Progress */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <BodyMetricsChart data={trainee.weightTrend} title="Weight Progress" unit=" kg" />

            <Card>
              <CardHeader>
                <CardTitle className="text-base">Recent Activity</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between pb-3 border-b border-border">
                    <div>
                      <p className="text-sm font-medium text-foreground">Full Body Workout</p>
                      <p className="text-xs text-muted-foreground">Jan 2, 2026</p>
                    </div>
                    <Badge variant="outline" className="text-xs">
                      Completed
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between pb-3 border-b border-border">
                    <div>
                      <p className="text-sm font-medium text-foreground">Upper Body Strength</p>
                      <p className="text-xs text-muted-foreground">Dec 31, 2025</p>
                    </div>
                    <Badge variant="outline" className="text-xs">
                      Completed
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between pb-3 border-b border-border">
                    <div>
                      <p className="text-sm font-medium text-foreground">Lower Body Hypertrophy</p>
                      <p className="text-xs text-muted-foreground">Dec 29, 2025</p>
                    </div>
                    <Badge variant="outline" className="text-xs">
                      Completed
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Strength Progress */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Strength Progress</CardTitle>
              <CardDescription>Personal records and improvements</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="rounded-lg border border-border bg-muted/50 p-4">
                  <p className="text-sm text-muted-foreground mb-1">Bench Press</p>
                  <p className="text-2xl font-bold text-foreground">80 kg</p>
                  <p className="text-xs text-accent mt-1">+5 kg this month</p>
                </div>
                <div className="rounded-lg border border-border bg-muted/50 p-4">
                  <p className="text-sm text-muted-foreground mb-1">Squat</p>
                  <p className="text-2xl font-bold text-foreground">100 kg</p>
                  <p className="text-xs text-accent mt-1">+10 kg this month</p>
                </div>
                <div className="rounded-lg border border-border bg-muted/50 p-4">
                  <p className="text-sm text-muted-foreground mb-1">Deadlift</p>
                  <p className="text-2xl font-bold text-foreground">120 kg</p>
                  <p className="text-xs text-accent mt-1">+8 kg this month</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Workouts Tab */}
        <TabsContent value="workouts">
          <Card>
            <CardHeader>
              <CardTitle>Workout History</CardTitle>
              <CardDescription>Complete workout logs and performance tracking</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between p-4 rounded-lg border border-border bg-muted/30"
                  >
                    <div>
                      <h4 className="font-semibold text-foreground">Push Day - Chest & Triceps</h4>
                      <p className="text-sm text-muted-foreground mt-1">
                        8 exercises • 45 minutes • 12,500 kg total volume
                      </p>
                    </div>
                    <Badge variant="secondary">Jan {4 - i}, 2026</Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Nutrition Tab */}
        <TabsContent value="nutrition">
          <Card>
            <CardHeader>
              <CardTitle>Nutrition Logs</CardTitle>
              <CardDescription>Daily meal tracking and macro breakdown</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="p-4 rounded-lg border border-border bg-muted/30">
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="font-semibold text-foreground">Jan {4 - i}, 2026</h4>
                      <Badge variant="outline" className="bg-accent/10 text-accent border-accent/30">
                        Target Met
                      </Badge>
                    </div>
                    <div className="grid grid-cols-4 gap-4">
                      <div>
                        <p className="text-xs text-muted-foreground">Calories</p>
                        <p className="text-lg font-semibold text-foreground">2,150</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">Protein</p>
                        <p className="text-lg font-semibold text-foreground">165g</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">Carbs</p>
                        <p className="text-lg font-semibold text-foreground">210g</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">Fats</p>
                        <p className="text-lg font-semibold text-foreground">65g</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Body Metrics Tab */}
        <TabsContent value="metrics">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <BodyMetricsChart data={trainee.weightTrend} title="Weight Trend" unit=" kg" />
            <BodyMetricsChart data={[22, 21.8, 21.5, 21.2, 21, 20.8, 20.5]} title="Body Fat %" unit="%" />
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Body Measurements</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Waist</span>
                    <span className="text-sm font-semibold text-foreground">82 cm</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Chest</span>
                    <span className="text-sm font-semibold text-foreground">96 cm</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Arms</span>
                    <span className="text-sm font-semibold text-foreground">35 cm</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Legs</span>
                    <span className="text-sm font-semibold text-foreground">58 cm</span>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Progress Photos</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-3 gap-2">
                  {[1, 2, 3, 4, 5, 6].map((i) => (
                    <div
                      key={i}
                      className="aspect-square rounded-lg bg-muted flex items-center justify-center text-xs text-muted-foreground"
                    >
                      Photo {i}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* History Tab */}
        <TabsContent value="history">
          <Card>
            <CardHeader>
              <CardTitle>Training History</CardTitle>
              <CardDescription>Complete timeline of all training activities</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {[
                  { date: "Jan 3, 2026", activity: "Leg Day Completed", type: "workout" },
                  { date: "Jan 2, 2026", activity: "Full Body Workout", type: "workout" },
                  { date: "Jan 1, 2026", activity: "Rest Day", type: "rest" },
                  { date: "Dec 31, 2025", activity: "Upper Body Strength", type: "workout" },
                  { date: "Dec 30, 2025", activity: "Cardio Session", type: "cardio" },
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-4">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10">
                      <div className="h-2 w-2 rounded-full bg-primary" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-foreground">{item.activity}</p>
                      <p className="text-xs text-muted-foreground">{item.date}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* ML Insights Tab */}
        <TabsContent value="insights">
          <div className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Plateau Detection</CardTitle>
                <CardDescription>Exercises showing no progress</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="rounded-lg border border-warning/30 bg-warning/10 p-4">
                    <div className="flex items-start justify-between">
                      <div>
                        <h4 className="font-semibold text-foreground">Bench Press</h4>
                        <p className="text-sm text-muted-foreground mt-1">No progress for 3 weeks at 80kg</p>
                      </div>
                      <Badge variant="outline" className="bg-warning/20 text-warning border-warning/30">
                        Plateau
                      </Badge>
                    </div>
                    <div className="mt-3 pt-3 border-t border-warning/20">
                      <p className="text-sm font-medium text-foreground mb-2">Suggestions:</p>
                      <ul className="text-sm text-muted-foreground space-y-1 list-disc list-inside">
                        <li>Add pause reps to increase time under tension</li>
                        <li>Increase training frequency to 2x per week</li>
                        <li>Add more chest accessory work</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Body Composition Projection</CardTitle>
                <CardDescription>Predicted progress based on current plan</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  Based on current adherence and nutrition, projected to reach target weight of 65kg in approximately
                  6-8 weeks.
                </p>
                <div className="h-48 rounded-lg bg-muted flex items-center justify-center text-sm text-muted-foreground">
                  Projection chart placeholder
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}

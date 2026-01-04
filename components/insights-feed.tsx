import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { AlertTriangle, TrendingUp, Info, Sparkles } from "lucide-react"
import { mockMLInsights } from "@/lib/mock-data"

export function InsightsFeed() {
  const getInsightIcon = (type: string) => {
    switch (type) {
      case "plateau":
        return <AlertTriangle className="h-4 w-4 text-warning" />
      case "fatigue":
        return <AlertTriangle className="h-4 w-4 text-destructive" />
      case "recommendation":
        return <Sparkles className="h-4 w-4 text-accent" />
      case "projection":
        return <TrendingUp className="h-4 w-4 text-primary" />
      default:
        return <Info className="h-4 w-4" />
    }
  }

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">ML Insights</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {mockMLInsights.slice(0, 3).map((insight) => (
            <div
              key={insight.id}
              className="flex gap-3 rounded-lg border border-border bg-muted/50 p-3 hover:bg-muted transition-colors"
            >
              <div className="flex-shrink-0 mt-0.5">{getInsightIcon(insight.type)}</div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <h4 className="text-sm font-semibold text-foreground leading-tight">{insight.title}</h4>
                  <Badge variant="outline" className="text-xs whitespace-nowrap">
                    {(insight.confidence * 100).toFixed(0)}%
                  </Badge>
                </div>
                <p className="text-xs text-muted-foreground mt-1">{insight.description}</p>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Daily Summary</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Active Trainees</span>
            <span className="text-2xl font-bold text-primary">6</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Workouts Logged</span>
            <span className="text-2xl font-bold text-accent">4</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Avg Adherence</span>
            <span className="text-2xl font-bold text-foreground">87%</span>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Platform Updates</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="text-sm">
            <p className="font-medium text-foreground">New ML Feature Available</p>
            <p className="text-xs text-muted-foreground mt-1">Exercise substitution recommendations now live</p>
          </div>
          <div className="text-sm">
            <p className="font-medium text-foreground">System Maintenance</p>
            <p className="text-xs text-muted-foreground mt-1">Scheduled for Jan 15, 2:00 AM - 4:00 AM UTC</p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

"use client"
import { Button } from "@/components/ui/button"
import { RefreshCw } from "lucide-react"
import { useInsights } from "../../hooks/useInsights"
import { useTrainees } from "../../hooks/useTrainees"

export function MLInsightsPage() {
  const { insights, isLoading: insightsLoading } = useInsights()
  const { trainees, isLoading: traineesLoading } = useTrainees()

  if (insightsLoading || traineesLoading) {
    return <div className="p-6 lg:p-8">Loading ML insights...</div>
  }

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
    </div>
  )
}

"use client"
import { Button } from "@/components/ui/button"
import { FileText } from "lucide-react"

export function ReportsPage() {
  const reports = [
    {
      id: "1",
      trainee: "Sarah Mitchell",
      type: "weekly",
      period: "Dec 27 - Jan 2, 2026",
      generated: "Jan 3, 2026",
      metrics: {
        workoutsCompleted: 4,
        adherenceRate: 100,
        weightChange: -0.5,
        volumeChange: 5,
      },
    },
  ]

  return (
    <div className="p-6 lg:p-8">
      <div className="mb-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">Reports</h1>
            <p className="text-muted-foreground">Generate and view trainee progress reports</p>
          </div>
          <Button className="gap-2">
            <FileText className="h-4 w-4" />
            Generate New Report
          </Button>
        </div>
      </div>
    </div>
  )
}

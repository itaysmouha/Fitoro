"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { FileText, Download, Eye, Calendar, Target } from "lucide-react"

export default function ReportsPage() {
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
    {
      id: "2",
      trainee: "Marcus Johnson",
      type: "weekly",
      period: "Dec 27 - Jan 2, 2026",
      generated: "Jan 3, 2026",
      metrics: {
        workoutsCompleted: 5,
        adherenceRate: 100,
        weightChange: 0.5,
        volumeChange: 8,
      },
    },
    {
      id: "3",
      trainee: "Sarah Mitchell",
      type: "monthly",
      period: "December 2025",
      generated: "Jan 1, 2026",
      metrics: {
        workoutsCompleted: 16,
        adherenceRate: 89,
        weightChange: -2.5,
        volumeChange: 12,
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

      <Tabs defaultValue="all" className="space-y-6">
        <TabsList>
          <TabsTrigger value="all">All Reports</TabsTrigger>
          <TabsTrigger value="weekly">Weekly</TabsTrigger>
          <TabsTrigger value="monthly">Monthly</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Recent Reports</CardTitle>
              <CardDescription>All generated reports for your trainees</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {reports.map((report) => (
                  <div
                    key={report.id}
                    className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-4 rounded-lg border border-border bg-muted/30"
                  >
                    <div className="flex items-start gap-4 flex-1">
                      <div className="rounded-lg bg-primary/10 p-3">
                        <FileText className="h-5 w-5 text-primary" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="font-semibold text-foreground">{report.trainee}</h4>
                          <Badge variant="secondary" className="text-xs">
                            {report.type}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground mb-2">{report.period}</p>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-3">
                          <div>
                            <p className="text-xs text-muted-foreground">Workouts</p>
                            <p className="text-sm font-semibold text-foreground">{report.metrics.workoutsCompleted}</p>
                          </div>
                          <div>
                            <p className="text-xs text-muted-foreground">Adherence</p>
                            <p className="text-sm font-semibold text-foreground">{report.metrics.adherenceRate}%</p>
                          </div>
                          <div>
                            <p className="text-xs text-muted-foreground">Weight</p>
                            <p className="text-sm font-semibold text-foreground">
                              {report.metrics.weightChange > 0 ? "+" : ""}
                              {report.metrics.weightChange} kg
                            </p>
                          </div>
                          <div>
                            <p className="text-xs text-muted-foreground">Volume</p>
                            <p className="text-sm font-semibold text-foreground">+{report.metrics.volumeChange}%</p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button variant="outline" size="sm" className="gap-2 bg-transparent">
                        <Eye className="h-4 w-4" />
                        View
                      </Button>
                      <Button variant="outline" size="sm" className="gap-2 bg-transparent">
                        <Download className="h-4 w-4" />
                        Export
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="weekly">
          <Card>
            <CardHeader>
              <CardTitle>Weekly Reports</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {reports
                  .filter((r) => r.type === "weekly")
                  .map((report) => (
                    <div
                      key={report.id}
                      className="flex items-center justify-between p-4 rounded-lg border border-border"
                    >
                      <div>
                        <h4 className="font-semibold text-foreground">{report.trainee}</h4>
                        <p className="text-sm text-muted-foreground">{report.period}</p>
                      </div>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm">
                          View
                        </Button>
                        <Button variant="outline" size="sm">
                          Export
                        </Button>
                      </div>
                    </div>
                  ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="monthly">
          <Card>
            <CardHeader>
              <CardTitle>Monthly Reports</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {reports
                  .filter((r) => r.type === "monthly")
                  .map((report) => (
                    <div
                      key={report.id}
                      className="flex items-center justify-between p-4 rounded-lg border border-border"
                    >
                      <div>
                        <h4 className="font-semibold text-foreground">{report.trainee}</h4>
                        <p className="text-sm text-muted-foreground">{report.period}</p>
                      </div>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm">
                          View
                        </Button>
                        <Button variant="outline" size="sm">
                          Export
                        </Button>
                      </div>
                    </div>
                  ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Quick Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Total Reports</p>
                <p className="text-3xl font-bold text-foreground">24</p>
              </div>
              <div className="rounded-lg bg-primary/10 p-3">
                <FileText className="h-6 w-6 text-primary" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Avg Adherence</p>
                <p className="text-3xl font-bold text-foreground">89%</p>
              </div>
              <div className="rounded-lg bg-accent/10 p-3">
                <Target className="h-6 w-6 text-accent" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">This Month</p>
                <p className="text-3xl font-bold text-foreground">8</p>
              </div>
              <div className="rounded-lg bg-secondary/10 p-3">
                <Calendar className="h-6 w-6 text-secondary" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

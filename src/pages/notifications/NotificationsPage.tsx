"use client"
import { Button } from "@/components/ui/button"
import { AlertTriangle, CheckCircle2, Info, Zap, Clock } from "lucide-react"

export function NotificationsPage() {
  const notifications = [
    {
      id: "1",
      type: "plateau",
      title: "Plateau Detected - Sarah Mitchell",
      message: "No progress on Bench Press for 3 weeks",
      time: "2 hours ago",
      read: false,
      actionable: true,
    },
  ]

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case "plateau":
        return <AlertTriangle className="h-5 w-5 text-warning" />
      case "fatigue":
        return <AlertTriangle className="h-5 w-5 text-destructive" />
      case "achievement":
        return <CheckCircle2 className="h-5 w-5 text-accent" />
      case "streak":
        return <Zap className="h-5 w-5 text-warning" />
      case "reminder":
        return <Clock className="h-5 w-5 text-primary" />
      default:
        return <Info className="h-5 w-5 text-muted-foreground" />
    }
  }

  return (
    <div className="p-6 lg:p-8">
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">Notifications</h1>
            <p className="text-muted-foreground">Stay updated on your trainees' progress and alerts</p>
          </div>
          <Button variant="outline" className="bg-transparent">
            Mark All as Read
          </Button>
        </div>
      </div>
    </div>
  )
}

"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Bell, AlertTriangle, CheckCircle2, Info, Zap, Clock, Trash2 } from "lucide-react"

export default function NotificationsPage() {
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
    {
      id: "2",
      type: "achievement",
      title: "Milestone Reached - Marcus Johnson",
      message: "Completed 100 workouts!",
      time: "5 hours ago",
      read: false,
      actionable: false,
    },
    {
      id: "3",
      type: "fatigue",
      title: "High Fatigue Risk - Emily Chen",
      message: "Training volume increased 25% in 2 weeks",
      time: "1 day ago",
      read: false,
      actionable: true,
    },
    {
      id: "4",
      type: "streak",
      title: "Streak Alert - Lisa Anderson",
      message: "45-day workout streak maintained!",
      time: "1 day ago",
      read: true,
      actionable: false,
    },
    {
      id: "5",
      type: "reminder",
      title: "Check-in Due - David Park",
      message: "Weekly progress check-in scheduled for today",
      time: "2 days ago",
      read: true,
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

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Stats Overview */}
        <div className="lg:col-span-1 space-y-4">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="rounded-lg bg-primary/10 p-3">
                  <Bell className="h-6 w-6 text-primary" />
                </div>
              </div>
              <p className="text-sm text-muted-foreground mb-1">Unread</p>
              <p className="text-3xl font-bold text-foreground">{notifications.filter((n) => !n.read).length}</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="rounded-lg bg-warning/10 p-3">
                  <AlertTriangle className="h-6 w-6 text-warning" />
                </div>
              </div>
              <p className="text-sm text-muted-foreground mb-1">Actionable</p>
              <p className="text-3xl font-bold text-foreground">{notifications.filter((n) => n.actionable).length}</p>
            </CardContent>
          </Card>
        </div>

        {/* Notifications List */}
        <div className="lg:col-span-3">
          <Tabs defaultValue="all" className="space-y-4">
            <TabsList>
              <TabsTrigger value="all">All</TabsTrigger>
              <TabsTrigger value="unread">Unread</TabsTrigger>
              <TabsTrigger value="actionable">Actionable</TabsTrigger>
            </TabsList>

            <TabsContent value="all" className="space-y-3">
              {notifications.map((notification) => (
                <Card
                  key={notification.id}
                  className={notification.read ? "opacity-60" : "border-primary/50 shadow-sm"}
                >
                  <CardContent className="p-4">
                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0 mt-1">{getNotificationIcon(notification.type)}</div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2 mb-1">
                          <h4 className="text-sm font-semibold text-foreground leading-tight">{notification.title}</h4>
                          {!notification.read && (
                            <Badge variant="secondary" className="text-xs bg-primary/20 text-primary">
                              New
                            </Badge>
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground mb-2">{notification.message}</p>
                        <div className="flex items-center justify-between">
                          <span className="text-xs text-muted-foreground">{notification.time}</span>
                          <div className="flex items-center gap-2">
                            {notification.actionable && (
                              <Button size="sm" variant="outline" className="h-7 text-xs bg-transparent">
                                View Details
                              </Button>
                            )}
                            <Button size="sm" variant="ghost" className="h-7 w-7 p-0">
                              <Trash2 className="h-3 w-3" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </TabsContent>

            <TabsContent value="unread">
              {notifications
                .filter((n) => !n.read)
                .map((notification) => (
                  <Card key={notification.id} className="border-primary/50 shadow-sm mb-3">
                    <CardContent className="p-4">
                      <div className="flex items-start gap-4">
                        <div className="flex-shrink-0 mt-1">{getNotificationIcon(notification.type)}</div>
                        <div className="flex-1 min-w-0">
                          <h4 className="text-sm font-semibold text-foreground mb-1">{notification.title}</h4>
                          <p className="text-sm text-muted-foreground mb-2">{notification.message}</p>
                          <div className="flex items-center justify-between">
                            <span className="text-xs text-muted-foreground">{notification.time}</span>
                            {notification.actionable && (
                              <Button size="sm" variant="outline" className="h-7 text-xs bg-transparent">
                                View Details
                              </Button>
                            )}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
            </TabsContent>

            <TabsContent value="actionable">
              {notifications
                .filter((n) => n.actionable)
                .map((notification) => (
                  <Card key={notification.id} className="mb-3">
                    <CardContent className="p-4">
                      <div className="flex items-start gap-4">
                        <div className="flex-shrink-0 mt-1">{getNotificationIcon(notification.type)}</div>
                        <div className="flex-1 min-w-0">
                          <h4 className="text-sm font-semibold text-foreground mb-1">{notification.title}</h4>
                          <p className="text-sm text-muted-foreground mb-2">{notification.message}</p>
                          <div className="flex items-center justify-between">
                            <span className="text-xs text-muted-foreground">{notification.time}</span>
                            <Button size="sm" variant="outline" className="h-7 text-xs bg-transparent">
                              View Details
                            </Button>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  )
}

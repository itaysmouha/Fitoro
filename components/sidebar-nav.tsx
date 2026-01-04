import { Link, useLocation } from "react-router-dom"
import { cn } from "@/lib/utils"
import { Home, Users, Dumbbell, UtensilsCrossed, Brain, FileText, Bell, Settings } from "lucide-react"

const navItems = [
  { href: "/dashboard", label: "Home", icon: Home },
  { href: "/dashboard/trainees", label: "Trainees", icon: Users },
  { href: "/dashboard/workout-builder", label: "Workout Plans", icon: Dumbbell },
  { href: "/dashboard/nutrition-planner", label: "Nutrition Plans", icon: UtensilsCrossed },
  { href: "/dashboard/insights", label: "ML Insights", icon: Brain },
  { href: "/dashboard/reports", label: "Reports", icon: FileText },
  { href: "/dashboard/notifications", label: "Notifications", icon: Bell },
  { href: "/dashboard/settings", label: "Settings", icon: Settings },
]

export function SidebarNav() {
  const location = useLocation()
  const pathname = location.pathname

  return (
    <nav className="flex flex-col gap-1 p-4">
      {navItems.map((item) => {
        const Icon = item.icon
        const isActive = pathname === item.href || pathname?.startsWith(item.href + "/")

        return (
          <Link
            key={item.href}
            to={item.href}
            className={cn(
              "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
              "hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
              isActive ? "bg-sidebar-primary text-sidebar-primary-foreground" : "text-sidebar-foreground",
            )}
          >
            <Icon className="h-5 w-5" />
            <span>{item.label}</span>
          </Link>
        )
      })}
    </nav>
  )
}

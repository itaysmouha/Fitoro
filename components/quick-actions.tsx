import { Button } from "@/components/ui/button"
import { UserPlus, Dumbbell, UtensilsCrossed, FileText, Brain } from "lucide-react"
import { Link } from "react-router-dom"

export function QuickActions() {
  const actions = [
    {
      label: "Add Trainee",
      icon: UserPlus,
      href: "/dashboard/trainees/new",
      variant: "default" as const,
    },
    {
      label: "Create Workout Plan",
      icon: Dumbbell,
      href: "/dashboard/workout-builder",
      variant: "outline" as const,
    },
    {
      label: "Create Nutrition Plan",
      icon: UtensilsCrossed,
      href: "/dashboard/nutrition-planner",
      variant: "outline" as const,
    },
    {
      label: "Generate Report",
      icon: FileText,
      href: "/dashboard/reports",
      variant: "outline" as const,
    },
    {
      label: "ML Insights",
      icon: Brain,
      href: "/dashboard/insights",
      variant: "outline" as const,
    },
  ]

  return (
    <div className="flex flex-wrap gap-3">
      {actions.map((action) => {
        const Icon = action.icon
        return (
          <Link key={action.label} to={action.href}>
            <Button variant={action.variant} className="gap-2">
              <Icon className="h-4 w-4" />
              {action.label}
            </Button>
          </Link>
        )
      })}
    </div>
  )
}

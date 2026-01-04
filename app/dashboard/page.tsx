import { QuickActions } from "@/components/quick-actions"
import { TraineeCard } from "@/components/trainee-card"
import { InsightsFeed } from "@/components/insights-feed"
import { mockTrainees } from "@/lib/mock-data"

export default function DashboardPage() {
  return (
    <div className="p-6 lg:p-8">
      {/* Quick Actions */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-foreground mb-4">Quick Actions</h2>
        <QuickActions />
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Trainee Cards - Takes 2 columns on large screens */}
        <div className="lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold text-foreground">Your Trainees</h2>
            <span className="text-sm text-muted-foreground">{mockTrainees.length} active</span>
          </div>
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
            {mockTrainees.map((trainee) => (
              <TraineeCard key={trainee.id} trainee={trainee} />
            ))}
          </div>
        </div>

        {/* Insights Feed - Takes 1 column on large screens */}
        <div className="lg:col-span-1">
          <InsightsFeed />
        </div>
      </div>
    </div>
  )
}

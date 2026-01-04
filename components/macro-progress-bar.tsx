interface MacroProgressBarProps {
  label: string
  current: number
  target: number
  unit: string
  color: string
}

export function MacroProgressBar({ label, current, target, unit, color }: MacroProgressBarProps) {
  const percentage = Math.min((current / target) * 100, 100)
  const isOverTarget = current > target

  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm font-medium text-foreground">{label}</span>
        <span className="text-sm text-muted-foreground">
          {current} / {target} {unit}
        </span>
      </div>
      <div className="h-2 rounded-full bg-muted overflow-hidden">
        <div
          className="h-full transition-all duration-300"
          style={{
            width: `${percentage}%`,
            backgroundColor: isOverTarget ? "var(--destructive)" : color,
          }}
        />
      </div>
    </div>
  )
}

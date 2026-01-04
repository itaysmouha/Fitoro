"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import type { ReactNode } from "react"

interface InsightCardProps {
  title: string
  description?: string
  confidence?: number
  icon?: ReactNode
  children: ReactNode
  actionButton?: {
    label: string
    onClick: () => void
  }
}

export function InsightCard({ title, description, confidence, icon, children, actionButton }: InsightCardProps) {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex items-start gap-3 flex-1">
            {icon && <div className="mt-1">{icon}</div>}
            <div className="flex-1">
              <CardTitle className="text-lg">{title}</CardTitle>
              {description && <CardDescription className="mt-1">{description}</CardDescription>}
            </div>
          </div>
          {confidence && (
            <Badge variant="outline" className="ml-2">
              {(confidence * 100).toFixed(0)}% confident
            </Badge>
          )}
        </div>
      </CardHeader>
      <CardContent>
        {children}
        {actionButton && (
          <Button className="w-full mt-4" onClick={actionButton.onClick}>
            {actionButton.label}
          </Button>
        )}
      </CardContent>
    </Card>
  )
}

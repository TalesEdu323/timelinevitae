"use client"

import { useState, useEffect } from "react"
import { TimelineHero } from "@/components/timeline-hero"
import { TimelinePhases } from "@/components/timeline-phases"
import { MonthlyPlan } from "@/components/monthly-plan"
import { QuarterlyMeetings } from "@/components/quarterly-meetings"
import { LoadingScreen } from "@/components/loading-screen"

export default function Home() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false)
    }, 2500)

    return () => clearTimeout(timer)
  }, [])

  if (loading) {
    return <LoadingScreen />
  }

  return (
    <div className="min-h-screen bg-background">
      <TimelineHero />
      <TimelinePhases />
      <MonthlyPlan />
      <QuarterlyMeetings />
    </div>
  )
}

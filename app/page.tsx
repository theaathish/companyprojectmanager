"use client"

import { useRole } from "@/context/role-context"
import { CEODashboard } from "@/components/ceo-dashboard"
import { ManagerDashboard } from "@/components/manager-dashboard"
import { TeamLeadDashboard } from "@/components/team-lead-dashboard"
import { WorkerDashboard } from "@/components/worker-dashboard"
import { ClientPortal } from "@/components/client-portal"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function Home() {
  const { role, isLoading } = useRole()

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-[50vh]">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    )
  }

  if (role === "CEO") {
    return <CEODashboard />
  }

  if (role === "MANAGER") {
    return <ManagerDashboard />
  }

  if (role === "TEAM_LEAD") {
    return <TeamLeadDashboard />
  }

  if (role === "WORKER") {
    return <WorkerDashboard />
  }

  if (role === "CLIENT") {
    return <ClientPortal />
  }

  // Fallback for unknown roles
  return (
    <div className="flex flex-col items-center justify-center h-[50vh] space-y-4">
      <h1 className="text-2xl font-bold">Access Denied</h1>
      <p className="text-muted-foreground">You do not have a valid role assigned.</p>
      <div className="flex gap-4">
        <Link href="/login">
          <Button variant="outline">Back to Login</Button>
        </Link>
      </div>
    </div>
  )
}

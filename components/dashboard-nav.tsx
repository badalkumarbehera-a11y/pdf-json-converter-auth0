// Create components/dashboard-nav.tsx
"use client"

import Link from "next/link"
import { useSearchParams } from "next/navigation"

export function DashboardNav() {
  const searchParams = useSearchParams()
  const orgId = searchParams.get("org")

  return (
    <>
      <Link
        href={orgId ? `/dashboard?org=${orgId}` : "/dashboard"}
        className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
      >
        Home
      </Link>
      <Link
        href={orgId ? `/dashboard/history?org=${orgId}` : "/dashboard/history"}
        className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
      >
        History
      </Link>
    </>
  )
}

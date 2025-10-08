// Create components/settings-link.tsx
"use client"

import Link from "next/link"
import { useSearchParams } from "next/navigation"
import { SettingsIcon } from "lucide-react"
import { Button } from "@/components/ui/button"

export function SettingsLink() {
  const searchParams = useSearchParams()
  const orgId = searchParams.get("org")

  console.log("Settings link - org ID:", orgId) // Debug logging

  return (
    <Button variant="ghost" asChild className="px-2 py-2">
      <Link href={orgId ? `/dashboard/organization/general?org=${orgId}` : "/dashboard/organization/general"}>
        <SettingsIcon className="h-[1.2rem] w-[1.2rem]" />
      </Link>
    </Button>
  )
}
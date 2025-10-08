// Update app/api/extract/history/route.ts
import { NextRequest, NextResponse } from "next/server"
import { appClient } from "@/lib/auth0"
import { ExtractionHistoryService } from "@/lib/models"

export async function GET(request: NextRequest) {
  try {
    const session = await appClient.getSession()
    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    // Get organization ID from URL parameters
    const url = new URL(request.url)
    const organizationId = url.searchParams.get("org")

    // Use organization ID from URL, fallback to session
    const currentOrgId = organizationId || session.user.org_id

    const extractions = await ExtractionHistoryService.getUserExtractions(
      session.user.sub,
      currentOrgId
    )

    return NextResponse.json({
      success: true,
      extractions: extractions.map((ext) =>
        ExtractionHistoryService.toJSON(ext)
      ),
    })
  } catch (error) {
    console.error("Error fetching extraction history:", error)
    return NextResponse.json(
      { success: false, error: "Failed to fetch extraction history" },
      { status: 500 }
    )
  }
}
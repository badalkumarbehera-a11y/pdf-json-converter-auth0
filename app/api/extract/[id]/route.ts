// // Update app/api/extract/[id]/route.ts
// import { NextRequest, NextResponse } from "next/server"
// import { appClient } from "@/lib/auth0"
// import { ExtractionHistoryService } from "@/lib/models"

// export async function DELETE(
//   request: NextRequest,
//   { params }: { params: { id: string } }
// ) {
//   try {
//     const session = await appClient.getSession()
//     if (!session?.user) {
//       return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
//     }

//     // Get organization ID from URL parameters
//     const url = new URL(request.url)
//     const organizationId = url.searchParams.get("org")

//     const extractionId = params.id
//     const success = await ExtractionHistoryService.deleteExtraction(
//       extractionId,
//       session.user.sub,
//       organizationId || session.user.org_id
//     )

//     if (success) {
//       return NextResponse.json({ success: true })
//     } else {
//       return NextResponse.json(
//         { success: false, error: "Extraction not found or access denied" },
//         { status: 404 }
//       )
//     }
//   } catch (error) {
//     console.error("Error deleting extraction:", error)
//     return NextResponse.json(
//       { success: false, error: "Failed to delete extraction" },
//       { status: 500 }
//     )
//   }
// }



// app/api/extract/[id]/route.ts
import { NextRequest, NextResponse } from "next/server"
import { appClient } from "@/lib/auth0"
import { ExtractionHistoryService } from "@/lib/models"

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await appClient.getSession()
    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    // Get organization ID from URL parameters
    const url = new URL(request.url)
    const organizationId = url.searchParams.get("org")

    const extractionId = params.id
    const result = await ExtractionHistoryService.deleteExtraction(
      extractionId,
      session.user.sub,
      organizationId || session.user.org_id
    )

    if (result.success) {
      return NextResponse.json({ 
        success: true,
        cloudinaryDeleted: result.cloudinaryDeleted,
        message: result.cloudinaryDeleted 
          ? "Extraction and PDF deleted successfully" 
          : "Extraction deleted successfully (PDF deletion failed)"
      })
    } else {
      return NextResponse.json(
        { success: false, error: "Extraction not found or access denied" },
        { status: 404 }
      )
    }
  } catch (error) {
    console.error("Error deleting extraction:", error)
    return NextResponse.json(
      { success: false, error: "Failed to delete extraction" },
      { status: 500 }
    )
  }
}
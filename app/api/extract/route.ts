import { NextRequest, NextResponse } from "next/server"

import { processPDFWithSchema } from "@/app/dashboard/agent"
import { appClient } from "@/lib/auth0"

export async function POST(request: NextRequest) {
  try {
    // const session = await appClient.getSession()
    // if (!session?.user) {
    //   return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    // }

    const formData = await request.formData()
    const file = formData.get("file") as File
    const schema = formData.get("schema") as string

    // Extract organization ID from URL
    const url = new URL(request.url)
    const organizationId = url.searchParams.get("org")

    if (!file) {
      return NextResponse.json(
        { success: false, error: "No file provided" },
        { status: 400 }
      )
    }

    const result = await processPDFWithSchema(file, schema, organizationId)
    return NextResponse.json(result)
  } catch (error) {
    console.error("API Error:", error)
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    )
  }
}

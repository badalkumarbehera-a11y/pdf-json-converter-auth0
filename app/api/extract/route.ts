// // app/api/extract/route.ts
// import { NextRequest, NextResponse } from "next/server"

// import { processPDFWithSchema } from "@/app/dashboard/agent"

// export async function POST(request: NextRequest) {
//   try {
//     const formData = await request.formData()
//     const file = formData.get("file") as File
//     const schema = formData.get("schema") as string

//     if (!file) {
//       return NextResponse.json(
//         { success: false, error: "No file provided" },
//         { status: 400 }
//       )
//     }

//     const result = await processPDFWithSchema(file, schema)
//     return NextResponse.json(result)
//   } catch (error) {
//     console.error("API Error:", error)
//     return NextResponse.json(
//       {
//         success: false,
//         error: error instanceof Error ? error.message : "Unknown error",
//       },
//       { status: 500 }
//     )
//   }
// }


// Update app/api/extract/route.ts
import { NextRequest, NextResponse } from "next/server"
import { processPDFWithSchema } from "@/app/dashboard/agent"

export async function POST(request: NextRequest) {
  try {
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

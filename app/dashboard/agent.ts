// "use server"

// import { Agent, Runner } from "@openai/agents"

// import { appClient } from "@/lib/auth0"

// import { landingExtractMarkdown } from "./landingExtraction" // Uncomment this import

// const landingApiKey = process.env.LANDINGAI_API_KEY

// if (!landingApiKey) throw new Error("Missing LANDINGAI_API_KEY")

// export const processPDFWithSchema = async (file: File, schema?: string) => {
//   const session = await appClient.getSession()
//   if (!session?.user) throw new Error("User must be logged in")

//   try {
//     const arrayBuffer = await file.arrayBuffer()
//     const fileBuffer = Buffer.from(arrayBuffer)

//     // ACTUALLY extract from PDF using LandingAI ADE
//     console.log("Extracting content from PDF using LandingAI ADE...")
//     const ade = await landingExtractMarkdown(fileBuffer, landingApiKey)
//     const extractedMarkdown = ade.markdown || ""

//     console.log("Extracted markdown length:", extractedMarkdown.length)
//     console.log("First 200 chars:", extractedMarkdown.substring(0, 200))

//     if (!extractedMarkdown.trim()) {
//       throw new Error("No content could be extracted from the PDF")
//     }

//     const schemaInstruction =
//       schema && schema.trim().length > 0
//         ? `Extract data from the document and return ONLY JSON conforming to this JSON Schema (not an example):\n${schema}\n\nExtract ONLY the actual data found in the document, do not make up values.`
//         : "Extract key information from the document and return ONLY a concise, structured JSON capturing the actual fields found in the document."

//     const agent = new Agent({
//       model: "gpt-4o-mini",
//       name: "Json Mapping agent",
//       instructions:
//         "You extract actual data from document markdown and convert it to structured JSON. Extract ONLY the real data found in the document - do not generate fake or example values. Return ONLY the raw JSON object without any markdown formatting.",
//       tools: [],
//     })

//     const runner = new Runner()
//     const result = await runner.run(agent, [
//       {
//         role: "user",
//         content: [
//           {
//             type: "input_text",
//             text: `${schemaInstruction}\n\nDocument Content:\n${extractedMarkdown}`,
//           },
//         ],
//       },
//     ])

//     const outputText = result.finalOutput ?? ""

//     // Clean the output by removing markdown code blocks
//     let cleanedOutput = outputText.trim()

//     // Remove ```json and ``` markers
//     if (cleanedOutput.startsWith("```json")) {
//       cleanedOutput = cleanedOutput.replace(/^```json\s*/, "")
//     }
//     if (cleanedOutput.startsWith("```")) {
//       cleanedOutput = cleanedOutput.replace(/^```\s*/, "")
//     }
//     if (cleanedOutput.endsWith("```")) {
//       cleanedOutput = cleanedOutput.replace(/\s*```$/, "")
//     }

//     cleanedOutput = cleanedOutput.trim()

//     let parsed
//     try {
//       parsed = JSON.parse(cleanedOutput)
//     } catch (parseError) {
//       console.error("JSON Parse Error:", parseError)
//       console.error("Cleaned Output:", cleanedOutput)
//       throw new Error(`OpenAI response was not valid JSON: ${cleanedOutput}`)
//     }

//     return { success: true, data: parsed, filename: file.name }
//   } catch (error) {
//     console.error("PDF processing error", error)
//     return {
//       success: false,
//       error: error instanceof Error ? error.message : "Unknown error",
//     }
//   }
// }

"use server"

import { Agent, Runner } from "@openai/agents"

import { appClient, managementClient } from "@/lib/auth0"
import { ExtractionHistoryService } from "@/lib/models"

import { landingExtractMarkdown } from "./landingExtraction"

const landingApiKey = process.env.LANDINGAI_API_KEY

if (!landingApiKey) throw new Error("Missing LANDINGAI_API_KEY")

export const processPDFWithSchema = async (
  file: File,
  schema?: string,
  organizationId?: string | null
) => {
  const session = await appClient.getSession()
  if (!session?.user) throw new Error("User must be logged in")

  const startTime = Date.now()

  try {
    // Use the organization ID from URL parameter, fallback to session
    let currentOrgId = organizationId || session.user.org_id

    if (!currentOrgId) {
      try {
        const { data: orgs } =
          await managementClient.users.getUserOrganizations({
            id: session.user.sub,
          })

        if (orgs.length > 0) {
          currentOrgId = orgs[0].id // Use the first organization
          console.log("Using organization ID:", currentOrgId)
        }
      } catch (orgError) {
        console.error("Error fetching user organizations:", orgError)
        // Continue without organization ID
      }
    }

    console.log("Processing PDF for organization:", currentOrgId)

    const arrayBuffer = await file.arrayBuffer()
    const fileBuffer = Buffer.from(arrayBuffer)

    // Extract from PDF using LandingAI ADE
    console.log("Extracting content from PDF using LandingAI ADE...")
    const ade = await landingExtractMarkdown(fileBuffer, landingApiKey)
    const extractedMarkdown = ade.markdown || ""

    console.log("Extracted markdown length:", extractedMarkdown.length)

    if (!extractedMarkdown.trim()) {
      throw new Error("No content could be extracted from the PDF")
    }

    const schemaInstruction =
      schema && schema.trim().length > 0
        ? `Extract data from the document and return ONLY JSON conforming to this JSON Schema (not an example):\n${schema}\n\nExtract ONLY the actual data found in the document, do not make up values.`
        : "Extract key information from the document and return ONLY a concise, structured JSON capturing the actual fields found in the document."

    const agent = new Agent({
      model: "gpt-4o-mini",
      name: "Json Mapping agent",
      instructions:
        "You extract actual data from document markdown and convert it to structured JSON. Extract ONLY the real data found in the document - do not generate fake or example values. Return ONLY the raw JSON object without any markdown formatting.",
      tools: [],
    })

    const runner = new Runner()
    const result = await runner.run(agent, [
      {
        role: "user",
        content: [
          {
            type: "input_text",
            text: `${schemaInstruction}\n\nDocument Content:\n${extractedMarkdown}`,
          },
        ],
      },
    ])

    const outputText = result.finalOutput ?? ""

    // Clean the output by removing markdown code blocks
    let cleanedOutput = outputText.trim()

    if (cleanedOutput.startsWith("```json")) {
      cleanedOutput = cleanedOutput.replace(/^```json\s*/, "")
    }
    if (cleanedOutput.startsWith("```")) {
      cleanedOutput = cleanedOutput.replace(/^```\s*/, "")
    }
    if (cleanedOutput.endsWith("```")) {
      cleanedOutput = cleanedOutput.replace(/\s*```$/, "")
    }

    cleanedOutput = cleanedOutput.trim()

    let parsed
    try {
      parsed = JSON.parse(cleanedOutput)
    } catch (parseError) {
      console.error("JSON Parse Error:", parseError)
      throw new Error(`OpenAI response was not valid JSON: ${cleanedOutput}`)
    }

    const processingTime = Date.now() - startTime

    // Store extraction in history with the correct organization ID
    try {
      await ExtractionHistoryService.createExtraction({
        auth0_user_id: session.user.sub,
        organization_id: currentOrgId, // Use the current organization ID
        filename: file.name,
        original_filename: file.name,
        extracted_data: parsed,
        schema_used: schema?.trim() || undefined,
        file_size: file.size,
        processing_time_ms: processingTime,
        status: "success",
      })
      console.log(
        "Extraction stored in history successfully for org:",
        currentOrgId
      )
    } catch (historyError) {
      console.error("Failed to store extraction in history:", historyError)
      // Don't fail the extraction if history storage fails
    }

    return { success: true, data: parsed, filename: file.name }
  } catch (error) {
    const processingTime = Date.now() - startTime

    // Store failed extraction in history
    try {
      await ExtractionHistoryService.createExtraction({
        auth0_user_id: session.user.sub,
        organization_id: organizationId || session.user.org_id,
        filename: file.name,
        original_filename: file.name,
        extracted_data: null,
        schema_used: schema?.trim() || undefined,
        file_size: file.size,
        processing_time_ms: processingTime,
        status: "failed",
        error_message: error instanceof Error ? error.message : "Unknown error",
      })
    } catch (historyError) {
      console.error(
        "Failed to store failed extraction in history:",
        historyError
      )
    }

    console.error("PDF processing error", error)
    return {
      success: false,
      error: error instanceof Error ? error.message : "Unknown error",
    }
  }
}

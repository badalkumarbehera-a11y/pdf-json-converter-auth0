// Add to lib/models.ts
import { ObjectId } from "mongodb"

import { deletePDFFromCloudinary } from "./cloudinary"
import { getDatabase } from "./mongodb"

// Add these interfaces to your existing models.ts
export interface ExtractionHistory {
  _id?: ObjectId
  auth0_user_id: string
  organization_id?: string
  filename: string
  fileLink: string
  extracted_data: any
  schema_used?: string
  extraction_date: Date
  file_size: number
  processing_time_ms?: number
  // status: "success" | "failed"
  error_message?: string
}

export interface Organization {
  _id?: ObjectId
  name: string
  display_name: string
  slug: string
  created_at: Date
  updated_at: Date
  members: string[] // Array of Auth0 user IDs
  settings?: {
    allowSelfRegistration?: boolean
    requireMFA?: boolean
    maxMembers?: number
  }
  // Add extraction history settings
  extraction_settings?: {
    maxHistoryPerUser?: number
    allowHistorySharing?: boolean
    retentionDays?: number
  }
}

// Add ExtractionHistoryService class
export class ExtractionHistoryService {
  private static collection = "extraction_history"

  static async createExtraction(extractionData: {
    auth0_user_id: string
    organization_id?: string
    filename: string
    fileLink: string
    extracted_data: any
    schema_used?: string
    file_size: number
    processing_time_ms?: number
    // status: "success" | "failed"
    error_message?: string
  }): Promise<ExtractionHistory> {
    try {
      const db = await getDatabase()
      const collection = db.collection<ExtractionHistory>(this.collection)

      const now = new Date()
      const extraction: ExtractionHistory = {
        auth0_user_id: extractionData.auth0_user_id,
        organization_id: extractionData.organization_id,
        filename: extractionData.filename,
        fileLink: extractionData.fileLink,
        extracted_data: extractionData.extracted_data,
        schema_used: extractionData.schema_used,
        extraction_date: now,
        file_size: extractionData.file_size,
        // status: extractionData.status,
      }

      const result = await collection.insertOne(extraction)
      return { ...extraction, _id: result.insertedId }
    } catch (error) {
      console.error("Error creating extraction history:", error)
      throw error
    }
  }

  static async getUserExtractions(
    auth0UserId: string,
    organizationId?: string
  ): Promise<ExtractionHistory[]> {
    try {
      const db = await getDatabase()
      const collection = db.collection<ExtractionHistory>(this.collection)

      const query: any = { auth0_user_id: auth0UserId }
      if (organizationId) {
        query.organization_id = organizationId
      }

      return await collection
        .find(query)
        .sort({ extraction_date: -1 })
        .limit(50) // Limit to last 50 extractions
        .toArray()
    } catch (error) {
      console.error("Error getting user extractions:", error)
      throw error
    }
  }

  static async getOrganizationExtractions(
    organizationId: string
  ): Promise<ExtractionHistory[]> {
    try {
      const db = await getDatabase()
      const collection = db.collection<ExtractionHistory>(this.collection)

      return await collection
        .find({ organization_id: organizationId })
        .sort({ extraction_date: -1 })
        .limit(100) // Limit to last 100 extractions
        .toArray()
    } catch (error) {
      console.error("Error getting organization extractions:", error)
      throw error
    }
  }

  static async getExtractionById(
    extractionId: string,
    auth0UserId: string
  ): Promise<ExtractionHistory | null> {
    try {
      const db = await getDatabase()
      const collection = db.collection<ExtractionHistory>(this.collection)

      return await collection.findOne({
        _id: new ObjectId(extractionId),
        auth0_user_id: auth0UserId,
      })
    } catch (error) {
      console.error("Error getting extraction by ID:", error)
      throw error
    }
  }

  // static async deleteExtraction(
  //   extractionId: string,
  //   auth0UserId: string,
  //   organizationId?: string
  // ): Promise<boolean> {
  //   try {
  //     const db = await getDatabase()
  //     const collection = db.collection<ExtractionHistory>(this.collection)

  //     const result = await collection.deleteOne({
  //       _id: new ObjectId(extractionId),
  //       auth0_user_id: auth0UserId,
  //     })

  //     return result.deletedCount > 0
  //   } catch (error) {
  //     console.error("Error deleting extraction:", error)
  //     throw error
  //   }
  // }

  static async deleteExtraction(
    extractionId: string,
    auth0UserId: string,
    organizationId?: string
  ): Promise<{ success: boolean; cloudinaryDeleted?: boolean }> {
    try {
      const db = await getDatabase()
      const collection = db.collection<ExtractionHistory>(this.collection)

      // First, get the extraction to get the fileLink
      const extraction = await collection.findOne({
        _id: new ObjectId(extractionId),
        auth0_user_id: auth0UserId,
      })

      if (!extraction) {
        return { success: false }
      }

      // Delete from MongoDB
      const result = await collection.deleteOne({
        _id: new ObjectId(extractionId),
        auth0_user_id: auth0UserId,
      })

      if (result.deletedCount === 0) {
        return { success: false }
      }

      // Delete from Cloudinary if fileLink exists
      let cloudinaryDeleted = false
      if (extraction.fileLink && extraction.fileLink.trim() !== "") {
        try {
          cloudinaryDeleted = await deletePDFFromCloudinary(extraction.fileLink)
          if (cloudinaryDeleted) {
            console.log("PDF deleted from Cloudinary successfully")
          } else {
            console.warn(
              "Failed to delete PDF from Cloudinary, but MongoDB record was deleted"
            )
          }
        } catch (cloudinaryError) {
          console.error("Error deleting PDF from Cloudinary:", cloudinaryError)
          // Don't fail the entire operation if Cloudinary deletion fails
        }
      }

      return {
        success: true,
        cloudinaryDeleted,
      }
    } catch (error) {
      console.error("Error deleting extraction:", error)
      throw error
    }
  }

  static toJSON(extraction: ExtractionHistory): any {
    return {
      ...extraction,
      _id: extraction._id?.toString(),
    }
  }
}

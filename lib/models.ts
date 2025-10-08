// import { ObjectId } from 'mongodb'
// import { getDatabase } from './mongodb'
// import bcrypt from 'bcryptjs'

// export interface User {
//   _id?: ObjectId
//   email: string
//   email_verified: boolean
//   password?: string
//   name?: string
//   picture?: string
//   created_at: Date
//   updated_at: Date
//   // Auth0 specific fields
//   user_id?: string
//   app_metadata?: any
//   user_metadata?: any
//   // Organization fields
//   organizations?: string[]
// }

// export interface Organization {
//   _id?: ObjectId
//   name: string
//   display_name: string
//   slug: string
//   created_at: Date
//   updated_at: Date
//   members: string[] // Array of user IDs
//   settings?: {
//     allowSelfRegistration?: boolean
//     requireMFA?: boolean
//     maxMembers?: number
//   }
// }

// export class UserService {
//   private static collection = 'users'

//   static async createUser(userData: {
//     email: string
//     password: string
//     name?: string
//     email_verified?: boolean
//   }): Promise<User> {
//     try {
//       const db = await getDatabase()
//       const collection = db.collection<User>(this.collection)

//       const hashedPassword = await bcrypt.hash(userData.password, 10)
//       const now = new Date()

//       const user: User = {
//         email: userData.email,
//         email_verified: userData.email_verified || false,
//         password: hashedPassword,
//         name: userData.name,
//         created_at: now,
//         updated_at: now,
//         organizations: [],
//       }

//       const result = await collection.insertOne(user)
//       return { ...user, _id: result.insertedId }
//     } catch (error) {
//       console.error('Error creating user:', error)
//       throw error
//     }
//   }

//   static async findByEmail(email: string): Promise<User | null> {
//     try {
//       const db = await getDatabase()
//       const collection = db.collection<User>(this.collection)
//       return await collection.findOne({ email })
//     } catch (error) {
//       console.error('Error finding user by email:', error)
//       throw error
//     }
//   }

//   static async verifyPassword(email: string, password: string): Promise<User | null> {
//     try {
//       const user = await this.findByEmail(email)
//       if (!user || !user.password) return null

//       const isValid = await bcrypt.compare(password, user.password)
//       return isValid ? user : null
//     } catch (error) {
//       console.error('Error verifying password:', error)
//       throw error
//     }
//   }

//   static async updateUser(email: string, updates: Partial<User>): Promise<User | null> {
//     try {
//       const db = await getDatabase()
//       const collection = db.collection<User>(this.collection)

//       // First update the document
//       await collection.updateOne(
//         { email },
//         { $set: { ...updates, updated_at: new Date() } }
//       )

//       // Then fetch the updated document
//       const updatedUser = await collection.findOne({ email })
//       return updatedUser
//     } catch (error) {
//       console.error('Error updating user:', error)
//       throw error
//     }
//   }

//   static async changePassword(email: string, newPassword: string): Promise<boolean> {
//     try {
//       const hashedPassword = await bcrypt.hash(newPassword, 10)
//       const result = await this.updateUser(email, { password: hashedPassword })
//       return !!result
//     } catch (error) {
//       console.error('Error changing password:', error)
//       throw error
//     }
//   }

//   static async deleteUser(email: string): Promise<boolean> {
//     try {
//       const db = await getDatabase()
//       const collection = db.collection<User>(this.collection)
//       const result = await collection.deleteOne({ email })
//       return result.deletedCount > 0
//     } catch (error) {
//       console.error('Error deleting user:', error)
//       throw error
//     }
//   }

//   // Helper method to convert ObjectId to string for API responses
//   static toJSON(user: User): any {
//     return {
//       ...user,
//       _id: user._id?.toString(),
//     }
//   }
// }

// export class OrganizationService {
//   private static collection = 'organizations'

//   static async createOrganization(orgData: {
//     name: string
//     display_name: string
//     slug: string
//     createdBy: string
//   }): Promise<Organization> {
//     try {
//       const db = await getDatabase()
//       const collection = db.collection<Organization>(this.collection)

//       const now = new Date()
//       const organization: Organization = {
//         name: orgData.name,
//         display_name: orgData.display_name,
//         slug: orgData.slug,
//         created_at: now,
//         updated_at: now,
//         members: [orgData.createdBy],
//       }

//       const result = await collection.insertOne(organization)
//       return { ...organization, _id: result.insertedId }
//     } catch (error) {
//       console.error('Error creating organization:', error)
//       throw error
//     }
//   }

//   static async findBySlug(slug: string): Promise<Organization | null> {
//     try {
//       const db = await getDatabase()
//       const collection = db.collection<Organization>(this.collection)
//       return await collection.findOne({ slug })
//     } catch (error) {
//       console.error('Error finding organization by slug:', error)
//       throw error
//     }
//   }

//   static async addMember(organizationId: string, userId: string): Promise<boolean> {
//     try {
//       const db = await getDatabase()
//       const collection = db.collection<Organization>(this.collection)

//       const result = await collection.updateOne(
//         { _id: new ObjectId(organizationId) },
//         { $addToSet: { members: userId } }
//       )

//       return result.modifiedCount > 0
//     } catch (error) {
//       console.error('Error adding member to organization:', error)
//       throw error
//     }
//   }

//   static async getUserOrganizations(userId: string): Promise<Organization[]> {
//     try {
//       const db = await getDatabase()
//       const collection = db.collection<Organization>(this.collection)
//       return await collection.find({ members: userId }).toArray()
//     } catch (error) {
//       console.error('Error getting user organizations:', error)
//       throw error
//     }
//   }

//   // Helper method to convert ObjectId to string for API responses
//   static toJSON(organization: Organization): any {
//     return {
//       ...organization,
//       _id: organization._id?.toString(),
//     }
//   }
// }

// lib/models.ts
// import { ObjectId } from "mongodb"

// import { getDatabase } from "./mongodb"

// export interface User {
//   _id?: ObjectId
//   auth0_user_id: string // Auth0 user ID (sub claim)
//   email: string // Keep for reference
//   name?: string
//   picture?: string
//   created_at: Date
//   updated_at: Date
//   app_metadata?: any
//   user_metadata?: any
//   organizations?: string[]
// }

// export interface Organization {
//   _id?: ObjectId
//   name: string
//   display_name: string
//   slug: string
//   created_at: Date
//   updated_at: Date
//   members: string[] // Array of Auth0 user IDs
//   settings?: {
//     allowSelfRegistration?: boolean
//     requireMFA?: boolean
//     maxMembers?: number
//   }
// }

// export class UserService {
//   private static collection = "users"

//   static async findByAuth0Id(auth0UserId: string): Promise<User | null> {
//     try {
//       const db = await getDatabase()
//       const collection = db.collection<User>(this.collection)
//       return await collection.findOne({ auth0_user_id: auth0UserId })
//     } catch (error) {
//       console.error("Error finding user by Auth0 ID:", error)
//       throw error
//     }
//   }

//   static async createUserProfile(auth0User: {
//     sub: string
//     email: string
//     name?: string
//     picture?: string
//   }): Promise<User> {
//     try {
//       const db = await getDatabase()
//       const collection = db.collection<User>(this.collection)

//       const now = new Date()
//       const user: User = {
//         auth0_user_id: auth0User.sub,
//         email: auth0User.email,
//         name: auth0User.name,
//         picture: auth0User.picture,
//         created_at: now,
//         updated_at: now,
//         organizations: [],
//         app_metadata: {},
//         user_metadata: {},
//       }

//       const result = await collection.insertOne(user)
//       return { ...user, _id: result.insertedId }
//     } catch (error) {
//       console.error("Error creating user profile:", error)
//       throw error
//     }
//   }

//   static async updateUser(
//     auth0UserId: string,
//     updates: Partial<User>
//   ): Promise<User | null> {
//     try {
//       const db = await getDatabase()
//       const collection = db.collection<User>(this.collection)

//       await collection.updateOne(
//         { auth0_user_id: auth0UserId },
//         { $set: { ...updates, updated_at: new Date() } }
//       )

//       return await collection.findOne({ auth0_user_id: auth0UserId })
//     } catch (error) {
//       console.error("Error updating user:", error)
//       throw error
//     }
//   }

//   // Helper method to convert ObjectId to string for API responses
//   static toJSON(user: User): any {
//     return {
//       ...user,
//       _id: user._id?.toString(),
//     }
//   }
// }

// export class OrganizationService {
//   private static collection = "organizations"

//   static async createOrganization(orgData: {
//     name: string
//     display_name: string
//     slug: string
//     createdBy: string
//   }): Promise<Organization> {
//     try {
//       const db = await getDatabase()
//       const collection = db.collection<Organization>(this.collection)

//       const now = new Date()
//       const organization: Organization = {
//         name: orgData.name,
//         display_name: orgData.display_name,
//         slug: orgData.slug,
//         created_at: now,
//         updated_at: now,
//         members: [orgData.createdBy],
//       }

//       const result = await collection.insertOne(organization)
//       return { ...organization, _id: result.insertedId }
//     } catch (error) {
//       console.error("Error creating organization:", error)
//       throw error
//     }
//   }

//   static async findBySlug(slug: string): Promise<Organization | null> {
//     try {
//       const db = await getDatabase()
//       const collection = db.collection<Organization>(this.collection)
//       return await collection.findOne({ slug })
//     } catch (error) {
//       console.error("Error finding organization by slug:", error)
//       throw error
//     }
//   }

//   static async addMember(
//     organizationId: string,
//     auth0UserId: string
//   ): Promise<boolean> {
//     try {
//       const db = await getDatabase()
//       const collection = db.collection<Organization>(this.collection)

//       const result = await collection.updateOne(
//         { _id: new ObjectId(organizationId) },
//         { $addToSet: { members: auth0UserId } }
//       )

//       return result.modifiedCount > 0
//     } catch (error) {
//       console.error("Error adding member to organization:", error)
//       throw error
//     }
//   }

//   static async getUserOrganizations(
//     auth0UserId: string
//   ): Promise<Organization[]> {
//     try {
//       const db = await getDatabase()
//       const collection = db.collection<Organization>(this.collection)
//       return await collection.find({ members: auth0UserId }).toArray()
//     } catch (error) {
//       console.error("Error getting user organizations:", error)
//       throw error
//     }
//   }

//   // Helper method to convert ObjectId to string for API responses
//   static toJSON(organization: Organization): any {
//     return {
//       ...organization,
//       _id: organization._id?.toString(),
//     }
//   }
// }

// Add to lib/models.ts
import { ObjectId } from "mongodb"

import { getDatabase } from "./mongodb"

// Add these interfaces to your existing models.ts
export interface ExtractionHistory {
  _id?: ObjectId
  auth0_user_id: string
  organization_id?: string
  filename: string
  original_filename: string
  extracted_data: any
  schema_used?: string
  extraction_date: Date
  file_size: number
  processing_time_ms?: number
  status: "success" | "failed"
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
    original_filename: string
    extracted_data: any
    schema_used?: string
    file_size: number
    processing_time_ms?: number
    status: "success" | "failed"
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
        original_filename: extractionData.original_filename,
        extracted_data: extractionData.extracted_data,
        schema_used: extractionData.schema_used,
        extraction_date: now,
        file_size: extractionData.file_size,
        status: extractionData.status,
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

  static async deleteExtraction(
    extractionId: string,
    auth0UserId: string,
    organizationId?: string
  ): Promise<boolean> {
    try {
      const db = await getDatabase()
      const collection = db.collection<ExtractionHistory>(this.collection)

      const result = await collection.deleteOne({
        _id: new ObjectId(extractionId),
        auth0_user_id: auth0UserId,
      })

      return result.deletedCount > 0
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

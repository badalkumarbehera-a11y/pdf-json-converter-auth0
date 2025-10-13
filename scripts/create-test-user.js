const { MongoClient } = require("mongodb")
const bcrypt = require("bcryptjs")

// Load environment variables
require("dotenv").config({ path: ".env.local" })

async function createTestUser() {
  const client = new MongoClient(process.env.MONGODB_URI)

  try {
    console.log("Connecting to MongoDB...")
    await client.connect()

    const db = client.db(process.env.MONGODB_DATABASE)
    const users = db.collection("users")

    // Check if user already exists
    const existingUser = await users.findOne({ email: "test@example.com" })
    if (existingUser) {
      console.log("User already exists:", existingUser.email)
      return
    }

    // Generate password hash
    const password = "password123"
    const hashedPassword = await bcrypt.hash(password, 10)

    // Create user document
    const user = {
      email: "test@example.com",
      password: hashedPassword,
      email_verified: true,
      name: "Test User",
      picture: "https://lipsum.app/640x480/",
      created_at: new Date(),
      updated_at: new Date(),
      organizations: [],
      app_metadata: {},
      user_metadata: {},
    }

    // Insert user
    const result = await users.insertOne(user)
    console.log("User created successfully!")
    console.log("User ID:", result.insertedId)
    console.log("Email:", user.email)
    console.log("Password:", password)
    console.log("Email Verified:", user.email_verified)
  } catch (error) {
    console.error("Error creating user:", error)
  } finally {
    await client.close()
    console.log("Connection closed.")
  }
}

// Run the function
createTestUser()







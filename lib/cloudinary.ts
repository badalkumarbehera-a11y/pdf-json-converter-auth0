// import { v2 as cloudinary } from "cloudinary";

// cloudinary.config({
//   cloud_name: process.env.CLOUDINARY_CLOUD_NAME!,
//   api_key: process.env.CLOUDINARY_API_KEY!,
//   api_secret: process.env.CLOUDINARY_API_SECRET!,
// });

// export default cloudinary;

// lib/cloudinary.ts
import { v2 as cloudinary } from "cloudinary"

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME!,
  api_key: process.env.CLOUDINARY_API_KEY!,
  api_secret: process.env.CLOUDINARY_API_SECRET!,
})

// Add this function to delete PDFs from Cloudinary
export const deletePDFFromCloudinary = async (
  fileLink: string
): Promise<boolean> => {
  try {
    // Extract public ID from Cloudinary URL
    // URL format: https://res.cloudinary.com/cloud-name/raw/upload/v1234567890/pdfs/filename.pdf
    const urlParts = fileLink.split("/")
    const uploadIndex = urlParts.findIndex((part) => part === "upload")

    if (uploadIndex === -1) {
      console.error("Invalid Cloudinary URL format:", fileLink)
      return false
    }

    // Get the path after 'upload' (includes version and folder/filename)
    const pathAfterUpload = urlParts.slice(uploadIndex + 1).join("/")

    // Remove version number if present (format: v1234567890/folder/filename)
    const pathWithoutVersion = pathAfterUpload.replace(/^v\d+\//, "")

    console.log("Deleting Cloudinary asset with public_id:", pathWithoutVersion)

    const result = await cloudinary.uploader.destroy(pathWithoutVersion, {
      resource_type: "raw",
    })

    if (result.result === "ok") {
      console.log(
        "Successfully deleted PDF from Cloudinary:",
        pathWithoutVersion
      )
      return true
    } else {
      console.error("Failed to delete PDF from Cloudinary:", result)
      return false
    }
  } catch (error) {
    console.error("Error deleting PDF from Cloudinary:", error)
    return false
  }
}

export default cloudinary

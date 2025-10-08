// app/dashboard/page.tsx
// "use client"

// import { useEffect, useState } from "react"
// import Link from "next/link"
// import { useRouter } from "next/navigation"
// import { FileText, FileUp, Upload, Download, Copy, ArrowLeft } from "lucide-react"
// import { toast } from "sonner"

// import { Button } from "@/components/ui/button"
// import {
//   Card,
//   CardContent,
//   CardDescription,
//   CardHeader,
//   CardTitle,
// } from "@/components/ui/card"

// export default function DashboardHome() {
//   const [files, setFiles] = useState<File[]>([])
//   const [isDragging, setIsDragging] = useState(false)
//   const [isLoading, setIsLoading] = useState(false)
//   const [schemaString, setSchemaString] = useState("")
//   const [extractionResult, setExtractionResult] = useState<any>(null)
//   const [showResults, setShowResults] = useState(false)
//   const router = useRouter()

//   const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const selectedFiles = Array.from(e.target.files || [])
//     const validFiles = selectedFiles.filter(
//       (file) => file.type === "application/pdf" && file.size <= 10 * 1024 * 1024
//     )

//     if (validFiles.length !== selectedFiles.length) {
//       toast.error("Only PDF files under 10MB are allowed.")
//     }

//     setFiles(validFiles)
//   }

//   const handleSubmitWithFiles = async (e: React.FormEvent<HTMLFormElement>) => {
//     e.preventDefault()
//     if (files.length === 0) return

//     if (schemaString.trim()) {
//       try {
//         JSON.parse(schemaString)
//       } catch (err) {
//         toast.error(
//           "Invalid JSON schema. Please check the syntax and try again."
//         )
//         return
//       }
//     }

//     setIsLoading(true)
//     try {
//       const formData = new FormData()
//       formData.append("file", files[0])
//       if (schemaString.trim()) {
//         formData.append("schema", schemaString.trim())
//       }

//       const response = await fetch("/api/extract", {
//         method: "POST",
//         body: formData,
//       })

//       const result = await response.json()

//       if (result.success) {
//         toast.success("PDF converted to JSON successfully!")
//         setExtractionResult(result)
//         setShowResults(true)
//       } else {
//         toast.error(result.error || "Failed to process PDF")
//       }
//     } catch (err) {
//       console.error("PDF processing error:", err)
//       toast.error("Failed to process PDF. Please try again.")
//     } finally {
//       setIsLoading(false)
//     }
//   }

//   const clearFiles = () => {
//     setFiles([])
//     setSchemaString("")
//     setExtractionResult(null)
//     setShowResults(false)
//   }

//   const copyToClipboard = () => {
//     navigator.clipboard.writeText(JSON.stringify(extractionResult.data, null, 2))
//     toast.success("JSON copied to clipboard!")
//   }

//   const downloadJSON = () => {
//     const blob = new Blob([JSON.stringify(extractionResult.data, null, 2)], {
//       type: "application/json",
//     })
//     const url = URL.createObjectURL(blob)
//     const a = document.createElement("a")
//     a.href = url
//     a.download = `${extractionResult.filename.replace('.pdf', '')}.json`
//     document.body.appendChild(a)
//     a.click()
//     document.body.removeChild(a)
//     URL.revokeObjectURL(url)
//   }

//   // Show results if we have them
//   if (showResults && extractionResult) {
//     return (
//       <div className="flex flex-1 flex-grow flex-col gap-4 lg:gap-6">
//         <div className="flex items-center justify-between">
//           <Button
//             variant="outline"
//             onClick={() => setShowResults(false)}
//             className="mb-4"
//           >
//             <ArrowLeft className="mr-2 h-4 w-4" />
//             Back to Upload
//           </Button>
//         </div>

//         <div className="text-center">
//           <h1 className="text-3xl font-bold text-gray-900 mb-2">
//             Extraction Result
//           </h1>
//           <p className="text-gray-600">
//             Successfully converted <strong>{extractionResult.filename}</strong> to JSON
//           </p>
//         </div>

//         <Card>
//           <CardHeader>
//             <div className="flex justify-between items-center">
//               <CardTitle>Extracted JSON Data</CardTitle>
//               <div className="flex gap-2">
//                 <Button onClick={copyToClipboard} variant="outline" size="sm">
//                   <Copy className="mr-2 h-4 w-4" />
//                   Copy
//                 </Button>
//                 <Button onClick={downloadJSON} variant="outline" size="sm">
//                   <Download className="mr-2 h-4 w-4" />
//                   Download
//                 </Button>
//               </div>
//             </div>
//           </CardHeader>
//           <CardContent>
//             <pre className="bg-gray-100 p-4 rounded-lg overflow-auto text-sm max-h-96">
//               {JSON.stringify(extractionResult.data, null, 2)}
//             </pre>
//           </CardContent>
//         </Card>
//       </div>
//     )
//   }

//   return (
//     <div className="flex flex-1 flex-grow flex-col gap-4 lg:gap-6">
//       {/* Header */}
//       <div className="text-center">
//         <div className="mb-4 flex items-center justify-center space-x-2">
//           <FileText className="h-8 w-8 text-blue-600" />
//           <h1 className="text-3xl font-bold text-gray-900">
//             PDF to JSON Converter
//           </h1>
//         </div>
//         <p className="mx-auto max-w-2xl text-gray-600">
//           Upload a PDF and convert it to structured JSON data using AI.
//         </p>
//       </div>

//       {/* Upload Form */}
//       <form onSubmit={handleSubmitWithFiles} className="space-y-6">
//         <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
//           {/* Upload Card */}
//           <Card>
//             <CardHeader className="text-center">
//               <CardTitle className="text-xl">Upload PDF</CardTitle>
//               <CardDescription>
//                 Drag and drop your PDF file or click to browse
//               </CardDescription>
//             </CardHeader>
//             <CardContent>
//               <div
//                 className={`relative flex min-h-[300px] flex-col items-center justify-center rounded-lg border-2 border-dashed p-8 transition-colors ${
//                   isDragging
//                     ? "border-blue-500 bg-blue-50"
//                     : "border-gray-300 hover:border-gray-400"
//                 }`}
//                 onDragOver={(e) => {
//                   e.preventDefault()
//                   setIsDragging(true)
//                 }}
//                 onDragLeave={() => setIsDragging(false)}
//                 onDrop={(e) => {
//                   e.preventDefault()
//                   setIsDragging(false)
//                   handleFileChange({
//                     target: { files: e.dataTransfer.files },
//                   } as React.ChangeEvent<HTMLInputElement>)
//                 }}
//               >
//                 <input
//                   type="file"
//                   onChange={handleFileChange}
//                   accept="application/pdf"
//                   className="absolute inset-0 cursor-pointer opacity-0"
//                 />
//                 <FileUp className="mb-4 h-12 w-12 text-gray-400" />
//                 <p className="text-center text-sm text-gray-600">
//                   {files.length > 0 ? (
//                     <span className="font-medium text-blue-600">
//                       {files[0].name}
//                     </span>
//                   ) : (
//                     <span>Drop your PDF here or click to browse</span>
//                   )}
//                 </p>
//                 <p className="mt-2 text-xs text-gray-500">
//                   Maximum file size: 10MB
//                 </p>
//               </div>
//             </CardContent>
//           </Card>

//           {/* Schema Card */}
//           <Card>
//             <CardHeader>
//               <CardTitle className="text-xl">JSON Schema (Optional)</CardTitle>
//               <CardDescription>
//                 Define the structure you want for your JSON output
//               </CardDescription>
//             </CardHeader>
//             <CardContent>
//               <div className="space-y-2">
//                 <textarea
//                   id="schema"
//                   rows={12}
//                   value={schemaString}
//                   onChange={(e) => setSchemaString(e.target.value)}
//                   placeholder='Enter your JSON schema blueprint here...&#10;&#10;Invoice Example:&#10;{&#10;  "type": "object",&#10;  "properties": {&#10;    "invoiceNumber": { "type": "string" },&#10;    "date": { "type": "string" },&#10;    "totalAmount": { "type": "number" },&#10;    "vendor": { "type": "string" }&#10;  }&#10;}'
//                   className="resize-vertical w-full rounded-md border border-gray-300 px-3 py-2 font-mono text-sm focus:border-transparent focus:outline-none focus:ring-2 focus:ring-blue-500"
//                 />
//                 <p className="text-xs text-gray-500">
//                   The AI will use this as a blueprint to extract and map PDF
//                   data. Leave empty for default extraction.
//                 </p>
//               </div>
//             </CardContent>
//           </Card>
//         </div>

//         {/* Action Buttons */}
//         <div className="flex justify-center gap-2">
//           <Button
//             type="submit"
//             className="px-8"
//             disabled={files.length === 0 || isLoading}
//           >
//             {isLoading ? (
//               <span className="flex items-center space-x-2">
//                 <div className="h-4 w-4 animate-spin rounded-full border-b-2 border-white"></div>
//                 <span>Converting...</span>
//               </span>
//             ) : (
//               <span className="flex items-center space-x-2">
//                 <Upload className="h-4 w-4" />
//                 <span>Convert to JSON</span>
//               </span>
//             )}
//           </Button>

//           {files.length > 0 && (
//             <Button type="button" variant="outline" onClick={clearFiles}>
//               Clear
//             </Button>
//           )}
//         </div>
//       </form>
//     </div>
//   )
// }

// app/dashboard/page.tsx
// Update app/dashboard/page.tsx to handle organization switching
"use client"

import { useEffect, useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { FileText, FileUp, Upload } from "lucide-react"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

export default function DashboardHome() {
  const [files, setFiles] = useState<File[]>([])
  const [isDragging, setIsDragging] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [schemaString, setSchemaString] = useState("")
  const router = useRouter()
  const searchParams = useSearchParams()

  // Get current organization from URL
  const currentOrgId = searchParams.get("org")

  useEffect(() => {
    // Log the current organization for debugging
    console.log("Current organization ID:", currentOrgId)
  }, [currentOrgId])

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = Array.from(e.target.files || [])
    const validFiles = selectedFiles.filter(
      (file) => file.type === "application/pdf" && file.size <= 10 * 1024 * 1024
    )

    if (validFiles.length !== selectedFiles.length) {
      toast.error("Only PDF files under 10MB are allowed.")
    }

    setFiles(validFiles)
  }

  // const handleSubmitWithFiles = async (e: React.FormEvent<HTMLFormElement>) => {
  //   e.preventDefault()
  //   if (files.length === 0) return

  //   if (schemaString.trim()) {
  //     try {
  //       JSON.parse(schemaString)
  //     } catch (err) {
  //       toast.error(
  //         "Invalid JSON schema. Please check the syntax and try again."
  //       )
  //       return
  //     }
  //   }

  //   setIsLoading(true)
  //   try {
  //     const formData = new FormData()
  //     formData.append("file", files[0])
  //     if (schemaString.trim()) {
  //       formData.append("schema", schemaString.trim())
  //     }

  //     const response = await fetch("/api/extract", {
  //       method: "POST",
  //       body: formData,
  //     })

  //     const result = await response.json()

  //     if (result.success) {
  //       toast.success("PDF converted to JSON successfully!")

  //       // Store the actual PDF file data
  //       const pdfArrayBuffer = await files[0].arrayBuffer()
  //       const pdfBase64 = btoa(
  //         String.fromCharCode.apply(
  //           null,
  //           Array.from(new Uint8Array(pdfArrayBuffer))
  //         )
  //       )

  //       sessionStorage.setItem("extractionResult", JSON.stringify(result))
  //       sessionStorage.setItem("pdfFile", files[0].name)
  //       sessionStorage.setItem("pdfData", pdfBase64)
  //       if (schemaString.trim()) {
  //         sessionStorage.setItem("schemaUsed", schemaString.trim())
  //       }

  //       // Include organization in the redirect
  //       const params = new URLSearchParams()
  //       if (currentOrgId) {
  //         params.set('org', currentOrgId)
  //       }
  //       const queryString = params.toString()
  //       router.push(`/dashboard/result${queryString ? `?${queryString}` : ''}`)
  //     } else {
  //       toast.error(result.error || "Failed to process PDF")
  //     }
  //   } catch (err) {
  //     console.error("PDF processing error:", err)
  //     toast.error("Failed to process PDF. Please try again.")
  //   } finally {
  //     setIsLoading(false)
  //   }
  // }

  // Update app/dashboard/page.tsx - Fix the redirect in handleSubmitWithFiles function
  const handleSubmitWithFiles = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (files.length === 0) return

    if (schemaString.trim()) {
      try {
        JSON.parse(schemaString)
      } catch (err) {
        toast.error(
          "Invalid JSON schema. Please check the syntax and try again."
        )
        return
      }
    }

    setIsLoading(true)
    try {
      const formData = new FormData()
      formData.append("file", files[0])
      formData.append("schema", schemaString)

      // Get current organization ID from URL
      const urlParams = new URLSearchParams(window.location.search)
      const orgId = urlParams.get("org")

      // Add organization ID to the request URL
      const apiUrl = orgId ? `/api/extract?org=${orgId}` : "/api/extract"

      const response = await fetch(apiUrl, {
        method: "POST",
        body: formData,
      })

      const result = await response.json()

      if (result.success) {
        // Store result in sessionStorage for result page
        sessionStorage.setItem("extractionResult", JSON.stringify(result.data))
        sessionStorage.setItem("extractionFilename", result.filename)
        sessionStorage.setItem("extractionSchema", schemaString)

        // Store PDF file data
        const pdfArrayBuffer = await files[0].arrayBuffer()
        const pdfBase64 = btoa(
          String.fromCharCode.apply(
            null,
            Array.from(new Uint8Array(pdfArrayBuffer))
          )
        )
        sessionStorage.setItem(
          "pdfData",
          `data:application/pdf;base64,${pdfBase64}`
        )

        toast.success("PDF converted to JSON successfully!")

        // Preserve organization ID in redirect
        const resultUrl = orgId
          ? `/dashboard/result?org=${orgId}`
          : "/dashboard/result"
        router.push(resultUrl)
      } else {
        toast.error(result.error || "Failed to process PDF")
      }
    } catch (err) {
      console.error("PDF processing error:", err)
      toast.error("Failed to process PDF. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  const clearFiles = () => {
    setFiles([])
    setSchemaString("")
  }

  return (
    <div className="flex flex-1 flex-grow flex-col gap-4 lg:gap-6">
      {/* Header */}
      {/* <div className="text-center">
        <div className="mb-4 flex items-center justify-center space-x-2">
          <FileText className="h-8 w-8 text-blue-600" />
          <h1 className="text-3xl font-bold text-gray-900">
            PDF to JSON Converter
          </h1>
        </div>
        <p className="mx-auto max-w-2xl text-gray-600">
          Upload a PDF and convert it to structured JSON data using AI.
        </p>
        {currentOrgId && (
          <p className="mt-2 text-sm text-gray-500">
            Organization ID: {currentOrgId}
          </p>
        )}
      </div> */}

      {/* Upload Form */}
      <form onSubmit={handleSubmitWithFiles} className="space-y-6">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Upload Card */}
          <Card>
            <CardHeader className="text-center">
              <CardTitle className="text-xl">Upload PDF</CardTitle>
              <CardDescription>
                Drag and drop your PDF file or click to browse
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div
                className={`relative flex min-h-[300px] flex-col items-center justify-center rounded-lg border-2 border-dashed p-8 transition-colors ${
                  isDragging
                    ? "border-blue-500 bg-blue-50"
                    : "border-gray-300 hover:border-gray-400"
                }`}
                onDragOver={(e) => {
                  e.preventDefault()
                  setIsDragging(true)
                }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={(e) => {
                  e.preventDefault()
                  setIsDragging(false)
                  handleFileChange({
                    target: { files: e.dataTransfer.files },
                  } as React.ChangeEvent<HTMLInputElement>)
                }}
              >
                <input
                  type="file"
                  onChange={handleFileChange}
                  accept="application/pdf"
                  className="absolute inset-0 cursor-pointer opacity-0"
                />
                <FileUp className="mb-4 h-12 w-12 text-gray-400" />
                <p className="text-center text-sm text-gray-600">
                  {files.length > 0 ? (
                    <span className="font-medium text-blue-600">
                      {files[0].name}
                    </span>
                  ) : (
                    <span>Drop your PDF here or click to browse</span>
                  )}
                </p>
                <p className="mt-2 text-xs text-gray-500">
                  Maximum file size: 10MB
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Schema Card */}
          <Card>
            <CardHeader>
              <CardTitle className="text-xl">JSON Schema (Optional)</CardTitle>
              <CardDescription>
                Define the structure you want for your JSON output
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <textarea
                  id="schema"
                  rows={12}
                  value={schemaString}
                  onChange={(e) => setSchemaString(e.target.value)}
                  placeholder='Enter your JSON schema blueprint here...&#10;&#10;Invoice Example:&#10;{&#10;  "type": "object",&#10;  "properties": {&#10;    "invoiceNumber": { "type": "string" },&#10;    "date": { "type": "string" },&#10;    "totalAmount": { "type": "number" },&#10;    "vendor": { "type": "string" }&#10;  }&#10;}'
                  className="resize-vertical w-full rounded-md border border-gray-300 px-3 py-2 font-mono text-sm focus:border-transparent focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <p className="text-xs text-gray-500">
                  The AI will use this as a blueprint to extract and map PDF
                  data. Leave empty for default extraction.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-center gap-2">
          <Button
            type="submit"
            className="px-8"
            disabled={files.length === 0 || isLoading}
          >
            {isLoading ? (
              <span className="flex items-center space-x-2">
                <div className="h-4 w-4 animate-spin rounded-full border-b-2 border-white"></div>
                <span>Converting...</span>
              </span>
            ) : (
              <span className="flex items-center space-x-2">
                <Upload className="h-4 w-4" />
                <span>Convert to JSON</span>
              </span>
            )}
          </Button>

          {files.length > 0 && (
            <Button type="button" variant="outline" onClick={clearFiles}>
              Clear
            </Button>
          )}
        </div>
      </form>
    </div>
  )
}

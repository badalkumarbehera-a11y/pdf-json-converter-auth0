// // app/dashboard/result/page.tsx
// "use client"

// import { useEffect, useState } from "react"
// import { useRouter } from "next/navigation"
// import { ArrowLeft, Copy, Download, Eye, FileText } from "lucide-react"
// import { toast } from "sonner"

// import { Button } from "@/components/ui/button"
// import {
//   Card,
//   CardContent,
//   CardDescription,
//   CardHeader,
//   CardTitle,
// } from "@/components/ui/card"

// export default function ResultPage() {
//   const [extractionResult, setExtractionResult] = useState<any>(null)
//   const [pdfUrl, setPdfUrl] = useState<string>("")
//   const [schemaUsed, setSchemaUsed] = useState<string>("")
//   const router = useRouter()

//   useEffect(() => {
//     // Get result from sessionStorage
//     const resultData = sessionStorage.getItem("extractionResult")
//     const pdfFileName = sessionStorage.getItem("pdfFile")
//     const pdfData = sessionStorage.getItem("pdfData")
//     const schemaData = sessionStorage.getItem("schemaUsed")

//     if (!resultData) {
//       // No result data, redirect back to dashboard
//       router.push("/dashboard")
//       return
//     }

//     try {
//       const result = JSON.parse(resultData)
//       setExtractionResult(result)

//       if (schemaData) {
//         setSchemaUsed(schemaData)
//       }

//       // Create PDF URL from stored data
//       if (pdfData) {
//         const pdfBlob = new Blob(
//           [Uint8Array.from(atob(pdfData), (c) => c.charCodeAt(0))],
//           { type: "application/pdf" }
//         )
//         const pdfUrl = URL.createObjectURL(pdfBlob)
//         setPdfUrl(pdfUrl)
//       }
//     } catch (error) {
//       console.error("Error parsing result data:", error)
//       router.push("/dashboard")
//     }
//   }, [router])

//   // Cleanup PDF URL on unmount
//   useEffect(() => {
//     return () => {
//       if (pdfUrl) {
//         URL.revokeObjectURL(pdfUrl)
//       }
//     }
//   }, [pdfUrl])

//   const copyToClipboard = () => {
//     navigator.clipboard.writeText(
//       JSON.stringify(extractionResult.data, null, 2)
//     )
//     toast.success("JSON copied to clipboard!")
//   }

//   const downloadJSON = () => {
//     const blob = new Blob([JSON.stringify(extractionResult.data, null, 2)], {
//       type: "application/json",
//     })
//     const url = URL.createObjectURL(blob)
//     const a = document.createElement("a")
//     a.href = url
//     a.download = `${extractionResult.filename.replace(".pdf", "")}.json`
//     document.body.appendChild(a)
//     a.click()
//     document.body.removeChild(a)
//     URL.revokeObjectURL(url)
//   }

//   const goBack = () => {
//     // Clear session data
//     sessionStorage.removeItem("extractionResult")
//     sessionStorage.removeItem("pdfFile")
//     sessionStorage.removeItem("pdfData")
//     sessionStorage.removeItem("schemaUsed")
//     router.push("/dashboard")
//   }

//   if (!extractionResult) {
//     return (
//       <div className="flex h-64 items-center justify-center">
//         <div className="h-8 w-8 animate-spin rounded-full border-b-2 border-blue-600"></div>
//       </div>
//     )
//   }

//   return (
//     <div className="flex h-screen flex-1 flex-grow flex-col gap-4 lg:gap-6">
//       {/* Header */}
//       <div className="flex flex-shrink-0 items-center justify-between">
//         <div className="flex items-center space-x-4">
//           <Button variant="outline" onClick={goBack}>
//             <ArrowLeft className="mr-2 h-4 w-4" />
//             Back to Upload
//           </Button>
//           <div>
//             <h1 className="text-2xl font-bold text-gray-900">
//               Extraction Results
//             </h1>
//             <p className="text-sm text-gray-600">{extractionResult.filename}</p>
//           </div>
//         </div>
//         <div className="flex gap-2">
//           <Button onClick={copyToClipboard} variant="outline" size="sm">
//             <Copy className="mr-2 h-4 w-4" />
//             Copy JSON
//           </Button>
//           <Button onClick={downloadJSON} variant="outline" size="sm">
//             <Download className="mr-2 h-4 w-4" />
//             Download JSON
//           </Button>
//         </div>
//       </div>

//       {/* Side-by-Side Comparison - Fixed Height Container */}
//       <div className="grid min-h-0 max-h-[650px]  flex-1 grid-cols-1 gap-6 lg:grid-cols-2">
//         {/* Left Side - PDF Viewer */}
//         <Card className="flex h-full flex-col">
//           <CardHeader className="flex-shrink-0">
//             <CardTitle className="flex items-center space-x-2">
//               <Eye className="h-5 w-5" />
//               <span>PDF Document</span>
//             </CardTitle>
//             <CardDescription>Original document for reference</CardDescription>
//           </CardHeader>
//           <CardContent className="min-h-0 flex-1 p-0">
//             <div className="h-full overflow-hidden rounded-lg border bg-gray-50">
//               {pdfUrl ? (
//                 <iframe
//                   src={pdfUrl}
//                   className="h-full w-full border-0"
//                   title="PDF Preview"
//                 />
//               ) : (
//                 <div className="flex h-full items-center justify-center p-8 text-center text-gray-500">
//                   <div>
//                     <FileText className="mx-auto mb-2 h-12 w-12" />
//                     <p>PDF Preview</p>
//                     <p className="text-sm">{extractionResult.filename}</p>
//                   </div>
//                 </div>
//               )}
//             </div>
//           </CardContent>
//         </Card>

//         {/* Right Side - Extracted JSON */}
//         <Card className="flex h-full overflow-y-auto flex-col">
//           <CardHeader className="flex-shrink-0">
//             <CardTitle className="flex items-center space-x-2">
//               <FileText className="h-5 w-5" />
//               <span>Extracted JSON Schema</span>
//             </CardTitle>
//             <CardDescription>
//               Structured data extracted from the document
//             </CardDescription>
//           </CardHeader>
//           <CardContent className="min-h-0 flex-1 p-0">
//             <div className="h-full overflow-hidden rounded-lg bg-gray-50">
//               <div className="h-full overflow-y-auto p-4">
//                 <pre className="whitespace-pre-wrap font-mono text-sm">
//                   {JSON.stringify(extractionResult.data, null, 2)}
//                 </pre>
//               </div>
//             </div>
//           </CardContent>
//         </Card>
//       </div>

//     </div>
//   )
// }

// Update app/dashboard/result/page.tsx
"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { ArrowLeft, Copy, Download, Eye, FileText } from "lucide-react"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

export default function ResultPage() {
  const [extractionResult, setExtractionResult] = useState<any>(null)
  const [pdfUrl, setPdfUrl] = useState<string>("")
  const [schemaUsed, setSchemaUsed] = useState<string>("")
  const [filename, setFilename] = useState<string>("")
  const router = useRouter()

  useEffect(() => {
    // Get result from sessionStorage - match the keys from dashboard page
    const resultData = sessionStorage.getItem("extractionResult")
    const pdfFileName = sessionStorage.getItem("extractionFilename") // Fixed key name
    const pdfData = sessionStorage.getItem("pdfData")
    const schemaData = sessionStorage.getItem("extractionSchema") // Fixed key name

    if (!resultData) {
      // No result data, redirect back to dashboard
      router.push("/dashboard")
      return
    }

    try {
      const result = JSON.parse(resultData)
      setExtractionResult(result)
      setFilename(pdfFileName || "Unknown file")

      if (schemaData) {
        setSchemaUsed(schemaData)
      }

      // Create PDF URL from stored data
      if (pdfData) {
        // Handle base64 data with data URL prefix
        let pdfBlob
        if (pdfData.startsWith("data:application/pdf;base64,")) {
          // Remove the data URL prefix
          const base64Data = pdfData.split(",")[1]
          pdfBlob = new Blob(
            [Uint8Array.from(atob(base64Data), (c) => c.charCodeAt(0))],
            { type: "application/pdf" }
          )
        } else {
          // Handle raw base64 data
          pdfBlob = new Blob(
            [Uint8Array.from(atob(pdfData), (c) => c.charCodeAt(0))],
            { type: "application/pdf" }
          )
        }
        const pdfUrl = URL.createObjectURL(pdfBlob)
        setPdfUrl(pdfUrl)
      }
    } catch (error) {
      console.error("Error parsing result data:", error)
      router.push("/dashboard")
    }
  }, [router])

  // Cleanup PDF URL on unmount
  useEffect(() => {
    return () => {
      if (pdfUrl) {
        URL.revokeObjectURL(pdfUrl)
      }
    }
  }, [pdfUrl])

  const copyToClipboard = () => {
    navigator.clipboard.writeText(JSON.stringify(extractionResult, null, 2))
    toast.success("JSON copied to clipboard!")
  }

  const downloadJSON = () => {
    const blob = new Blob([JSON.stringify(extractionResult, null, 2)], {
      type: "application/json",
    })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `${filename.replace(".pdf", "")}.json`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

// Update app/dashboard/result/page.tsx - Fix the goBack function
const goBack = () => {
  // Clear session data
  sessionStorage.removeItem("extractionResult")
  sessionStorage.removeItem("extractionFilename")
  sessionStorage.removeItem("pdfData")
  sessionStorage.removeItem("extractionSchema")
  
  // Preserve organization ID when going back
  const urlParams = new URLSearchParams(window.location.search)
  const orgId = urlParams.get("org")
  const backUrl = orgId ? `/dashboard?org=${orgId}` : "/dashboard"
  router.push(backUrl)
}

  if (!extractionResult) {
    return (
      <div className="flex h-64 items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-b-2 border-blue-600"></div>
      </div>
    )
  }

  return (
    <div className="flex h-screen flex-1 flex-grow flex-col gap-4 lg:gap-6">
      {/* Header */}
      <div className="flex flex-shrink-0 items-center justify-between">
        <div className="flex items-center space-x-4">
          <Button variant="outline" onClick={goBack}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Upload
          </Button>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              Extraction Results
            </h1>
            <p className="text-sm text-gray-600">{filename}</p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button onClick={copyToClipboard} variant="outline" size="sm">
            <Copy className="mr-2 h-4 w-4" />
            Copy JSON
          </Button>
          <Button onClick={downloadJSON} variant="outline" size="sm">
            <Download className="mr-2 h-4 w-4" />
            Download JSON
          </Button>
        </div>
      </div>

      {/* Side-by-Side Comparison - Fixed Height Container */}
      <div className="grid max-h-[650px] min-h-0 flex-1 grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Left Side - PDF Viewer */}
        <Card className="flex h-full flex-col">
          <CardHeader className="flex-shrink-0">
            <CardTitle className="flex items-center space-x-2">
              <Eye className="h-5 w-5" />
              <span>PDF Document</span>
            </CardTitle>
            <CardDescription>Original document for reference</CardDescription>
          </CardHeader>
          <CardContent className="min-h-0 flex-1 p-0">
            <div className="h-full overflow-hidden rounded-lg border bg-gray-50">
              {pdfUrl ? (
                <iframe
                  src={pdfUrl}
                  className="h-full w-full border-0"
                  title="PDF Preview"
                />
              ) : (
                <div className="flex h-full items-center justify-center p-8 text-center text-gray-500">
                  <div>
                    <FileText className="mx-auto mb-2 h-12 w-12" />
                    <p>PDF Preview</p>
                    <p className="text-sm">{filename}</p>
                  </div>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Right Side - Extracted JSON */}
        <Card className="flex h-full flex-col overflow-y-auto">
          <CardHeader className="flex-shrink-0">
            <CardTitle className="flex items-center space-x-2">
              <FileText className="h-5 w-5" />
              <span>Extracted JSON Schema</span>
            </CardTitle>
            <CardDescription>
              Structured data extracted from the document
            </CardDescription>
          </CardHeader>
          <CardContent className="min-h-0 flex-1 p-0">
            <div className="h-full overflow-hidden rounded-lg bg-gray-50">
              <div className="h-full overflow-y-auto p-4">
                <pre className="whitespace-pre-wrap font-mono text-sm">
                  {JSON.stringify(extractionResult, null, 2)}
                </pre>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

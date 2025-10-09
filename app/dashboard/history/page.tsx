// "use client"

// import { useEffect, useState } from "react"
// import { useRouter } from "next/navigation"
// import {
//   ArrowLeft,
//   Calendar,
//   Copy,
//   Download,
//   Eye,
//   FileText,
//   Trash2,
//   Users,
// } from "lucide-react"
// import { toast } from "sonner"

// import { Button } from "@/components/ui/button"
// import {
//   Card,
//   CardContent,
//   CardDescription,
//   CardHeader,
//   CardTitle,
// } from "@/components/ui/card"
// import {
//   Table,
//   TableBody,
//   TableCell,
//   TableHead,
//   TableHeader,
//   TableRow,
// } from "@/components/ui/table"

// interface ExtractionHistory {
//   _id: string
//   filename: string
//   original_filename: string
//   extracted_data: any
//   schema_used?: string
//   extraction_date: string
//   file_size: number
//   status: "success" | "failed"
// }

// export default function HistoryPage() {
//   const [extractions, setExtractions] = useState<ExtractionHistory[]>([])
//   const [isLoading, setIsLoading] = useState(true)
//   const [selectedExtraction, setSelectedExtraction] =
//     useState<ExtractionHistory | null>(null)
//   const router = useRouter()

//   useEffect(() => {
//     fetchExtractions()
//   }, [])

//   const fetchExtractions = async () => {
//     try {
//       const response = await fetch("/api/extract/history")
//       const data = await response.json()

//       if (data.success) {
//         setExtractions(data.extractions)
//       } else {
//         toast.error("Failed to fetch extraction history")
//       }
//     } catch (error) {
//       console.error("Error fetching extractions:", error)
//       toast.error("Failed to fetch extraction history")
//     } finally {
//       setIsLoading(false)
//     }
//   }

//   const deleteExtraction = async (extractionId: string) => {
//     try {
//       const response = await fetch(`/api/extract/${extractionId}`, {
//         method: "DELETE",
//       })

//       const data = await response.json()

//       if (data.success) {
//         toast.success("Extraction deleted successfully")
//         setExtractions(extractions.filter((ext) => ext._id !== extractionId))
//         if (selectedExtraction?._id === extractionId) {
//           setSelectedExtraction(null)
//         }
//       } else {
//         toast.error("Failed to delete extraction")
//       }
//     } catch (error) {
//       console.error("Error deleting extraction:", error)
//       toast.error("Failed to delete extraction")
//     }
//   }

//   const copyToClipboard = (data: any) => {
//     navigator.clipboard.writeText(JSON.stringify(data, null, 2))
//     toast.success("JSON copied to clipboard!")
//   }

//   const downloadJSON = (extraction: ExtractionHistory) => {
//     const blob = new Blob(
//       [JSON.stringify(extraction.extracted_data, null, 2)],
//       {
//         type: "application/json",
//       }
//     )
//     const url = URL.createObjectURL(blob)
//     const a = document.createElement("a")
//     a.href = url
//     a.download = `${extraction.original_filename.replace(".pdf", "")}.json`
//     document.body.appendChild(a)
//     a.click()
//     document.body.removeChild(a)
//     URL.revokeObjectURL(url)
//   }

//   const formatFileSize = (bytes: number) => {
//     if (bytes === 0) return "0 Bytes"
//     const k = 1024
//     const sizes = ["Bytes", "KB", "MB", "GB"]
//     const i = Math.floor(Math.log(bytes) / Math.log(k))
//     return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i]
//   }

//   const formatDate = (dateString: string) => {
//     return new Date(dateString).toLocaleString()
//   }

//   if (isLoading) {
//     return (
//       <div className="flex h-64 items-center justify-center">
//         <div className="h-8 w-8 animate-spin rounded-full border-b-2 border-blue-600"></div>
//       </div>
//     )
//   }

//   return (
//     <div className="flex flex-1 flex-grow flex-col gap-4 lg:gap-6">
//       {/* Header */}
//       <div className="flex items-center justify-between">
//         <div className="flex items-center space-x-4">
//           <Button variant="outline" onClick={() => router.push("/dashboard")}>
//             <ArrowLeft className="mr-2 h-4 w-4" />
//             Back to Dashboard
//           </Button>
//           <div>
//             <h1 className="text-2xl font-bold text-gray-900">
//               Extraction History
//             </h1>
//             <p className="text-sm text-gray-600">
//               View and manage your past PDF extractions
//             </p>
//           </div>
//         </div>
//       </div>

//       <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
//         {/* History List */}
//         <div className="lg:col-span-2">
//           <Card>
//             <CardHeader>
//               <CardTitle className="flex items-center space-x-2">
//                 <Calendar className="h-5 w-5" />
//                 <span>Recent Extractions</span>
//               </CardTitle>
//               <CardDescription>
//                 {extractions.length} extractions found
//               </CardDescription>
//             </CardHeader>
//             <CardContent>
//               <div className="max-h-96 overflow-y-auto">
//                 <Table>
//                   <TableHeader>
//                     <TableRow>
//                       <TableHead>File</TableHead>
//                       <TableHead>Date</TableHead>
//                       <TableHead>Status</TableHead>
//                       <TableHead>Size</TableHead>
//                       <TableHead>Actions</TableHead>
//                     </TableRow>
//                   </TableHeader>
//                   <TableBody>
//                     {extractions.map((extraction) => (
//                       <TableRow
//                         key={extraction._id}
//                         className={
//                           selectedExtraction?._id === extraction._id
//                             ? "bg-blue-50"
//                             : ""
//                         }
//                       >
//                         <TableCell>
//                           <div className="flex items-center space-x-2">
//                             <FileText className="h-4 w-4" />
//                             <span className="text-sm font-medium">
//                               {extraction.original_filename}
//                             </span>
//                           </div>
//                         </TableCell>
//                         <TableCell className="text-sm text-gray-600">
//                           {formatDate(extraction.extraction_date)}
//                         </TableCell>
//                         <TableCell>
//                           <span
//                             className={`rounded-full px-2 py-1 text-xs ${
//                               extraction.status === "success"
//                                 ? "bg-green-100 text-green-800"
//                                 : "bg-red-100 text-red-800"
//                             }`}
//                           >
//                             {extraction.status}
//                           </span>
//                         </TableCell>
//                         <TableCell className="text-sm text-gray-600">
//                           {formatFileSize(extraction.file_size)}
//                         </TableCell>
//                         <TableCell>
//                           <div className="flex space-x-1">
//                             <Button
//                               size="sm"
//                               variant="outline"
//                               onClick={() => setSelectedExtraction(extraction)}
//                             >
//                               <Eye className="h-3 w-3" />
//                             </Button>
//                             {extraction.status === "success" && (
//                               <Button
//                                 size="sm"
//                                 variant="outline"
//                                 onClick={() => downloadJSON(extraction)}
//                               >
//                                 <Download className="h-3 w-3" />
//                               </Button>
//                             )}
//                             <Button
//                               size="sm"
//                               variant="outline"
//                               onClick={() => deleteExtraction(extraction._id)}
//                             >
//                               <Trash2 className="h-3 w-3" />
//                             </Button>
//                           </div>
//                         </TableCell>
//                       </TableRow>
//                     ))}
//                   </TableBody>
//                 </Table>
//               </div>
//             </CardContent>
//           </Card>
//         </div>

//         {/* Selected Extraction Details */}
//         <div className="lg:col-span-1">
//           {selectedExtraction ? (
//             <Card>
//               <CardHeader>
//                 <CardTitle className="flex items-center space-x-2">
//                   <FileText className="h-5 w-5" />
//                   <span>Extraction Details</span>
//                 </CardTitle>
//                 <CardDescription>
//                   {selectedExtraction.original_filename}
//                 </CardDescription>
//               </CardHeader>
//               <CardContent className="space-y-4">
//                 <div>
//                   <h4 className="text-sm font-medium text-gray-700">Status</h4>
//                   <span
//                     className={`rounded-full px-2 py-1 text-xs ${
//                       selectedExtraction.status === "success"
//                         ? "bg-green-100 text-green-800"
//                         : "bg-red-100 text-red-800"
//                     }`}
//                   >
//                     {selectedExtraction.status}
//                   </span>
//                 </div>

//                 <div>
//                   <h4 className="text-sm font-medium text-gray-700">Date</h4>
//                   <p className="text-sm text-gray-600">
//                     {formatDate(selectedExtraction.extraction_date)}
//                   </p>
//                 </div>

//                 <div>
//                   <h4 className="text-sm font-medium text-gray-700">
//                     File Size
//                   </h4>
//                   <p className="text-sm text-gray-600">
//                     {formatFileSize(selectedExtraction.file_size)}
//                   </p>
//                 </div>

//                 {selectedExtraction.status === "success" &&
//                   selectedExtraction.extracted_data && (
//                     <div>
//                       <h4 className="mb-2 text-sm font-medium text-gray-700">
//                         Extracted Data
//                       </h4>
//                       <div className="max-h-64 overflow-y-auto rounded-lg bg-gray-50 p-3">
//                         <pre className="font-mono text-xs">
//                           {JSON.stringify(
//                             selectedExtraction.extracted_data,
//                             null,
//                             2
//                           )}
//                         </pre>
//                       </div>
//                       <div className="mt-2 flex space-x-2">
//                         <Button
//                           size="sm"
//                           variant="outline"
//                           onClick={() =>
//                             copyToClipboard(selectedExtraction.extracted_data)
//                           }
//                         >
//                           <Copy className="mr-1 h-3 w-3" />
//                           Copy
//                         </Button>
//                         <Button
//                           size="sm"
//                           variant="outline"
//                           onClick={() => downloadJSON(selectedExtraction)}
//                         >
//                           <Download className="mr-1 h-3 w-3" />
//                           Download
//                         </Button>
//                       </div>
//                     </div>
//                   )}
//               </CardContent>
//             </Card>
//           ) : (
//             <Card>
//               <CardContent className="flex h-64 items-center justify-center">
//                 <div className="text-center text-gray-500">
//                   <FileText className="mx-auto mb-2 h-12 w-12" />
//                   <p>Select an extraction to view details</p>
//                 </div>
//               </CardContent>
//             </Card>
//           )}
//         </div>
//       </div>
//     </div>
//   )
// }

// Update app/dashboard/history/page.tsx
"use client"

import { useEffect, useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import {
  ArrowLeft,
  Calendar,
  Copy,
  Download,
  Eye,
  FileText,
  Trash2,
  Users,
} from "lucide-react"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import PDFSchemaModal from "@/components/historyExtractionModal"

interface ExtractionHistory {
  _id: string
  filename: string
  fileLink: string
  extracted_data: any
  schema_used?: string
  extraction_date: string
  file_size: number
  // status: "success" | "failed"
  organization_id?: string
}

export default function HistoryPage() {
  const [extractions, setExtractions] = useState<ExtractionHistory[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [selectedExtraction, setSelectedExtraction] =
    useState<ExtractionHistory | null>(null)
  const [currentOrgId, setCurrentOrgId] = useState<string | null>(null)
  const [isOpen, setIsOpen] = useState(false)
  const router = useRouter()
  const searchParams = useSearchParams()

  useEffect(() => {
    // Get organization ID from URL
    const orgId = searchParams.get("org")
    setCurrentOrgId(orgId)
    fetchExtractions(orgId)
  }, [searchParams])

  const fetchExtractions = async (orgId?: string | null) => {
    try {
      // Include organization ID in API call
      const apiUrl = orgId
        ? `/api/extract/history?org=${orgId}`
        : "/api/extract/history"
      const response = await fetch(apiUrl)
      const data = await response.json()

      if (data.success) {
        setExtractions(data.extractions)
      } else {
        toast.error("Failed to fetch extraction history")
      }
    } catch (error) {
      console.error("Error fetching extractions:", error)
      toast.error("Failed to fetch extraction history")
    } finally {
      setIsLoading(false)
    }
  }

  const deleteExtraction = async (extractionId: string) => {
    try {
      const response = await fetch(`/api/extract/${extractionId}`, {
        method: "DELETE",
      })

      const data = await response.json()

      if (data.success) {
        toast.success("Extraction deleted successfully")
        setExtractions(extractions.filter((ext) => ext._id !== extractionId))
        if (selectedExtraction?._id === extractionId) {
          setSelectedExtraction(null)
        }
      } else {
        toast.error("Failed to delete extraction")
      }
    } catch (error) {
      console.error("Error deleting extraction:", error)
      toast.error("Failed to delete extraction")
    }
  }

  const copyToClipboard = (data: any) => {
    navigator.clipboard.writeText(JSON.stringify(data, null, 2))
    toast.success("JSON copied to clipboard!")
  }

  const downloadJSON = (extraction: ExtractionHistory) => {
    const blob = new Blob(
      [JSON.stringify(extraction.extracted_data, null, 2)],
      {
        type: "application/json",
      }
    )
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `${extraction.filename.replace(".pdf", "")}.json`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return "0 Bytes"
    const k = 1024
    const sizes = ["Bytes", "KB", "MB", "GB"]
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i]
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString()
  }

  const goBack = () => {
    // Preserve organization ID when going back
    const backUrl = currentOrgId
      ? `/dashboard?org=${currentOrgId}`
      : "/dashboard"
    router.push(backUrl)
  }

  if (isLoading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-b-2 border-blue-600"></div>
      </div>
    )
  }

  return (
    <div className="flex flex-1 flex-grow flex-col gap-4 lg:gap-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Button variant="outline" onClick={goBack}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Dashboard
          </Button>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              Extraction History
            </h1>
            <p className="text-sm text-gray-600">
              View and manage your past PDF extractions
              {currentOrgId && (
                <span className="ml-2 text-xs text-gray-500">
                  (Organization: {currentOrgId})
                </span>
              )}
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {/* History List */}
        <div className="col-span-1">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Calendar className="h-5 w-5" />
                <span>Recent Extractions</span>
              </CardTitle>
              <CardDescription>
                {extractions.length} extractions found
                {currentOrgId && (
                  <span className="ml-2 text-xs text-gray-500">
                    for current organization
                  </span>
                )}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="max-h-96 overflow-y-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>File</TableHead>
                      <TableHead>Date</TableHead>
                      {/* <TableHead>Status</TableHead> */}
                      <TableHead>Size</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {extractions.map((extraction) => (
                      <TableRow
                        key={extraction._id}
                        className={
                          selectedExtraction?._id === extraction._id
                            ? "bg-blue-50"
                            : ""
                        }
                      >
                        <TableCell>
                          <div className="flex items-center space-x-2">
                            <FileText className="h-4 w-4" />
                            <span className="text-sm font-medium">
                              {extraction.filename}
                            </span>
                          </div>
                        </TableCell>
                        <TableCell className="text-sm text-gray-600">
                          {formatDate(extraction.extraction_date)}
                        </TableCell>
                        {/* <TableCell>
                          <span
                            className={`rounded-full px-2 py-1 text-xs ${
                              extraction.status === "success"
                                ? "bg-green-100 text-green-800"
                                : "bg-red-100 text-red-800"
                            }`}
                          >
                            {extraction.status}
                          </span>
                        </TableCell> */}
                        <TableCell className="text-sm text-gray-600">
                          {formatFileSize(extraction.file_size)}
                        </TableCell>
                        <TableCell>
                          <div className="flex space-x-1">
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => {
                                setSelectedExtraction(extraction)
                                setIsOpen(true)
                              }}
                            >
                              <Eye className="h-3 w-3" />
                            </Button>
                            {/* {extraction.status === "success" && ( */}
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => downloadJSON(extraction)}
                              >
                                <Download className="h-3 w-3" />
                              </Button>
                            {/* )} */}
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => deleteExtraction(extraction._id)}
                            >
                              <Trash2 className="h-3 w-3" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Selected Extraction Details */}
        {/* <div className="lg:col-span-1">
          {selectedExtraction ? (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <FileText className="h-5 w-5" />
                  <span>Extraction Details</span>
                </CardTitle>
                <CardDescription>
                  {selectedExtraction.filename}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="text-sm font-medium text-gray-700">Status</h4>
                  <span
                    className={`rounded-full px-2 py-1 text-xs ${
                      selectedExtraction.status === "success"
                        ? "bg-green-100 text-green-800"
                        : "bg-red-100 text-red-800"
                    }`}
                  >
                    {selectedExtraction.status}
                  </span>
                </div>

                <div>
                  <h4 className="text-sm font-medium text-gray-700">Date</h4>
                  <p className="text-sm text-gray-600">
                    {formatDate(selectedExtraction.extraction_date)}
                  </p>
                </div>

                <div>
                  <h4 className="text-sm font-medium text-gray-700">
                    File Size
                  </h4>
                  <p className="text-sm text-gray-600">
                    {formatFileSize(selectedExtraction.file_size)}
                  </p>
                </div>

                {selectedExtraction.status === "success" &&
                  selectedExtraction.extracted_data && (
                    <div>
                      <h4 className="mb-2 text-sm font-medium text-gray-700">
                        Extracted Data
                      </h4>
                      <div className="max-h-64 overflow-y-auto rounded-lg bg-gray-50 p-3">
                        <pre className="font-mono text-xs">
                          {JSON.stringify(
                            selectedExtraction.extracted_data,
                            null,
                            2
                          )}
                        </pre>
                      </div>
                      <div className="mt-2 flex space-x-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() =>
                            copyToClipboard(selectedExtraction.extracted_data)
                          }
                        >
                          <Copy className="mr-1 h-3 w-3" />
                          Copy
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => downloadJSON(selectedExtraction)}
                        >
                          <Download className="mr-1 h-3 w-3" />
                          Download
                        </Button>
                      </div>
                    </div>
                  )}
              </CardContent>
            </Card>
          ) : (
            <Card>
              <CardContent className="flex h-64 items-center justify-center">
                <div className="text-center text-gray-500">
                  <FileText className="mx-auto mb-2 h-12 w-12" />
                  <p>Select an extraction to view details</p>
                </div>
              </CardContent>
            </Card>
          )}
        </div> */}

        <PDFSchemaModal
          pdfUrl={selectedExtraction?.fileLink}
          schemaResult={selectedExtraction?.extracted_data}
          isOpen={isOpen}
          setIsOpen={setIsOpen}
        />
      </div>
    </div>
  )
}

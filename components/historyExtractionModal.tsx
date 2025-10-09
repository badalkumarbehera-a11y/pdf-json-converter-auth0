"use client"

import { useState } from "react"
import { Dialog } from "@headlessui/react"

import { Button } from "@/components/ui/button"

interface PDFSchemaModalProps {
  pdfUrl: string | undefined
  schemaResult: any
  isOpen: boolean
  setIsOpen: (isOpen: boolean) => void
}

export default function PDFSchemaModal({
  pdfUrl,
  schemaResult,
  isOpen,
  setIsOpen,
}: PDFSchemaModalProps) {
  console.log("schemaResult", schemaResult)
  console.log("pdfUrl", pdfUrl)
  return (
    <>
      {/* <Button onClick={() => setIsOpen(true)}>View PDF & Schema</Button> */}

      <Dialog
        open={isOpen}
        onClose={() => setIsOpen(false)}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50"
      >
        <Dialog.Panel className="flex h-[80vh] w-[90vw] max-w-6xl flex-col rounded-2xl bg-white p-4 shadow-xl">
          <div className="mb-4 flex items-center justify-between">
            <Dialog.Title className="text-xl font-bold">
              PDF & Schema Viewer
            </Dialog.Title>
            <Button onClick={() => setIsOpen(false)}>Close</Button>
          </div>

          <div className="flex flex-1 gap-4 overflow-hidden">
            {/* Left side: PDF */}
            <div className="flex-1 overflow-auto rounded-lg border border-gray-300 bg-gray-100">
              {pdfUrl ? (
                <iframe
                  src={pdfUrl}
                  className="h-full w-full"
                  title="PDF Viewer"
                ></iframe>
              ) : (
                <div className="flex h-full items-center justify-center font-semibold text-gray-500">
                  No PDF File Found
                </div>
              )}
            </div>

            {/* Right side: Schema Result */}
            <div className="flex-1 overflow-auto rounded-lg border border-gray-300 bg-gray-50 p-2">
              <pre className="whitespace-pre-wrap text-sm">
                {JSON.stringify(schemaResult, null, 2)}
              </pre>
            </div>
          </div>
        </Dialog.Panel>
      </Dialog>
    </>
  )
}

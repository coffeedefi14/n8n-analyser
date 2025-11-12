"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Copy, FileJson, FileText } from "lucide-react"
import { toast } from "sonner"

interface ResultsDisplayProps {
  result: unknown
  onReset: () => void
}

export function ResultsDisplay({ result, onReset }: ResultsDisplayProps) {
  const [copied, setCopied] = useState(false)

  const resultStr = typeof result === "string" ? result : JSON.stringify(result, null, 2)
  const isMarkdown = resultStr.includes("#") || resultStr.includes("**")

  const handleCopy = () => {
    navigator.clipboard.writeText(resultStr)
    setCopied(true)
    toast.success("Copied to clipboard")
    setTimeout(() => setCopied(false), 2000)
  }

  const handleDownloadMarkdown = () => {
    const element = document.createElement("a")
    element.setAttribute("href", `data:text/markdown;charset=utf-8,${encodeURIComponent(resultStr)}`)
    element.setAttribute("download", "documentation.md")
    element.style.display = "none"
    document.body.appendChild(element)
    element.click()
    document.body.removeChild(element)
    toast.success("Markdown downloaded")
  }

  const handleDownloadJson = () => {
    const element = document.createElement("a")
    const jsonStr = JSON.stringify(result, null, 2)
    element.setAttribute("href", `data:application/json;charset=utf-8,${encodeURIComponent(jsonStr)}`)
    element.setAttribute("download", "documentation.json")
    element.style.display = "none"
    document.body.appendChild(element)
    element.click()
    document.body.removeChild(element)
    toast.success("JSON downloaded")
  }

  return (
    <Card className="w-full p-6 bg-white border border-slate-200">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold">Generated Documentation</h3>
        <Button
          onClick={onReset}
          variant="outline"
          className="text-slate-700 border-slate-200 hover:bg-slate-50 bg-transparent"
        >
          New Workflow
        </Button>
      </div>

      <Tabs defaultValue="preview" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="preview">Preview</TabsTrigger>
          <TabsTrigger value="raw">Raw</TabsTrigger>
        </TabsList>

        <TabsContent value="preview" className="space-y-4 mt-4">
          <div className="prose prose-sm max-w-none bg-slate-50 border border-slate-200 rounded-lg p-6 max-h-96 overflow-y-auto">
            <div className="text-slate-900 whitespace-pre-wrap break-words text-sm leading-relaxed">
              {resultStr.substring(0, 1000)}...
            </div>
          </div>
        </TabsContent>

        <TabsContent value="raw" className="space-y-4 mt-4">
          <pre className="bg-slate-900 text-slate-100 p-4 rounded-lg overflow-x-auto text-xs max-h-96">
            <code>{resultStr.substring(0, 2000)}</code>
          </pre>
        </TabsContent>
      </Tabs>

      <div className="flex gap-2 mt-6">
        <Button
          onClick={handleCopy}
          variant="outline"
          className="flex-1 text-slate-700 border-slate-200 hover:bg-slate-50 bg-transparent"
        >
          <Copy className="w-4 h-4 mr-2" />
          {copied ? "Copied!" : "Copy"}
        </Button>
        <Button onClick={handleDownloadMarkdown} className="flex-1 bg-blue-600 hover:bg-blue-700 text-white">
          <FileText className="w-4 h-4 mr-2" />
          MD
        </Button>
        <Button onClick={handleDownloadJson} className="flex-1 bg-slate-600 hover:bg-slate-700 text-white">
          <FileJson className="w-4 h-4 mr-2" />
          JSON
        </Button>
      </div>
    </Card>
  )
}

"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { FileUp, AlertCircle, CheckCircle2 } from "lucide-react"

interface WorkflowUploadProps {
  onWorkflowLoaded: (workflow: unknown) => void
  isLoading: boolean
}

export function WorkflowUpload({ onWorkflowLoaded, isLoading }: WorkflowUploadProps) {
  const [uploadMethod, setUploadMethod] = useState<"file" | "url" | "paste">("file")
  const [fileError, setFileError] = useState<string | null>(null)
  const [url, setUrl] = useState("")
  const [pastedJson, setPastedJson] = useState("")
  const [fileName, setFileName] = useState<string | null>(null)

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    setFileError(null)

    if (!file.name.endsWith(".json")) {
      setFileError("Please upload a valid JSON file")
      return
    }

    const reader = new FileReader()
    reader.onload = (e) => {
      try {
        const content = e.target?.result as string
        const workflow = JSON.parse(content)
        setFileName(file.name)
        onWorkflowLoaded(workflow)
      } catch (err) {
        setFileError("Invalid JSON file. Please check the format.")
      }
    }
    reader.readAsText(file)
  }

  const handleUrlLoad = async () => {
    if (!url.trim()) {
      setFileError("Please enter a valid URL")
      return
    }

    setFileError(null)

    try {
      const response = await fetch(url)
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`)
      }

      const workflow = await response.json()
      setFileName(`Loaded from URL`)
      onWorkflowLoaded(workflow)
    } catch (err) {
      setFileError(`Failed to load workflow from URL: ${err instanceof Error ? err.message : "Unknown error"}`)
    }
  }

  const handlePaste = () => {
    if (!pastedJson.trim()) {
      setFileError("Please paste valid JSON")
      return
    }

    setFileError(null)

    try {
      const workflow = JSON.parse(pastedJson)
      setFileName("Pasted JSON")
      onWorkflowLoaded(workflow)
    } catch (err) {
      setFileError("Invalid JSON format. Please check your input.")
    }
  }

  return (
    <Card className="w-full p-6 bg-white border border-slate-200">
      <Tabs value={uploadMethod} onValueChange={(v) => setUploadMethod(v as "file" | "url" | "paste")}>
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="file">Upload File</TabsTrigger>
          <TabsTrigger value="url">From URL</TabsTrigger>
          <TabsTrigger value="paste">Paste JSON</TabsTrigger>
        </TabsList>

        <TabsContent value="file" className="space-y-4 mt-6">
          <div className="flex flex-col gap-4">
            <div className="border-2 border-dashed border-slate-300 rounded-lg p-8 text-center hover:border-slate-400 transition">
              <input
                type="file"
                accept=".json"
                onChange={handleFileUpload}
                disabled={isLoading}
                className="hidden"
                id="file-upload"
              />
              <label htmlFor="file-upload" className="flex flex-col items-center gap-2 cursor-pointer">
                <FileUp className="w-8 h-8 text-slate-400" />
                <span className="text-sm font-medium text-slate-700">
                  Drag and drop your N8N JSON file here, or click to select
                </span>
                <span className="text-xs text-slate-500">JSON files only</span>
              </label>
            </div>
            {fileName && (
              <div className="flex items-center gap-2 text-sm text-green-600">
                <CheckCircle2 className="w-4 h-4" />
                {fileName}
              </div>
            )}
          </div>
        </TabsContent>

        <TabsContent value="url" className="space-y-4 mt-6">
          <div className="flex gap-2">
            <Input
              type="url"
              placeholder="Enter N8N workflow URL (e.g., https://...)"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              disabled={isLoading}
              className="flex-1"
            />
            <Button
              onClick={handleUrlLoad}
              disabled={isLoading || !url.trim()}
              className="bg-blue-600 hover:bg-blue-700 text-white"
            >
              {isLoading ? "Loading..." : "Load"}
            </Button>
          </div>
          {fileName && (
            <div className="flex items-center gap-2 text-sm text-green-600">
              <CheckCircle2 className="w-4 h-4" />
              {fileName}
            </div>
          )}
        </TabsContent>

        <TabsContent value="paste" className="space-y-4 mt-6">
          <textarea
            placeholder="Paste your N8N workflow JSON here..."
            value={pastedJson}
            onChange={(e) => setPastedJson(e.target.value)}
            disabled={isLoading}
            className="w-full h-48 p-3 border border-slate-300 rounded-lg font-mono text-sm resize-none"
          />
          <Button
            onClick={handlePaste}
            disabled={isLoading || !pastedJson.trim()}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white"
          >
            {isLoading ? "Processing..." : "Process JSON"}
          </Button>
          {fileName && (
            <div className="flex items-center gap-2 text-sm text-green-600">
              <CheckCircle2 className="w-4 h-4" />
              {fileName}
            </div>
          )}
        </TabsContent>
      </Tabs>

      {fileError && (
        <Alert className="mt-4 border-red-200 bg-red-50">
          <AlertCircle className="h-4 w-4 text-red-600" />
          <AlertDescription className="text-red-700">{fileError}</AlertDescription>
        </Alert>
      )}
    </Card>
  )
}

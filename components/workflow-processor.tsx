"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Spinner } from "@/components/ui/spinner"
import { CheckCircle2, AlertCircle, Clock } from "lucide-react"

interface ExecutionPhase {
  phase: number
  agents: string[]
  status: "pending" | "running" | "completed" | "failed"
  duration?: number
}

interface WorkflowProcessorProps {
  workflow: unknown
  onComplete: (result: unknown) => void
}

export function WorkflowProcessor({ workflow, onComplete }: WorkflowProcessorProps) {
  const [isProcessing, setIsProcessing] = useState(false)
  const [phases, setPhases] = useState<ExecutionPhase[]>([])
  const [logs, setLogs] = useState<string[]>([])
  const [error, setError] = useState<string | null>(null)
  const [progress, setProgress] = useState(0)

  const handleProcess = async () => {
    setIsProcessing(true)
    setError(null)
    setLogs([])
    setProgress(0)
    setPhases([
      { phase: 1, agents: ["Business Analyst", "Technical Architect", "Security Agent"], status: "pending" },
      { phase: 2, agents: ["Data Flow Specialist", "Integration Specialist"], status: "pending" },
      { phase: 3, agents: ["Documentation Writer"], status: "pending" },
    ])

    try {
      const response = await fetch("/api/workflows/document", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ workflow }),
      })

      if (!response.ok) {
        throw new Error(`API error: ${response.status}`)
      }

      const data = await response.json()

      // Parse logs and update phases
      if (data.logs) {
        setLogs(data.logs)

        // Update phases based on logs
        const updatedPhases = phases.map((p) => {
          const phaseLog = data.logs.filter((log: string) => log.includes(`Phase ${p.phase}`))
          if (phaseLog.length > 0) {
            const hasError = phaseLog.some((log: string) => log.includes("failed"))
            return {
              ...p,
              status: hasError ? "failed" : "completed",
            }
          }
          return p
        })
        setPhases(updatedPhases)
      }

      setProgress(100)
      onComplete(data.result)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error occurred")
      setPhases(phases.map((p) => ({ ...p, status: "failed" })))
    } finally {
      setIsProcessing(false)
    }
  }

  return (
    <div className="space-y-6">
      <Card className="p-6 bg-white border border-slate-200">
        <h3 className="font-semibold text-lg mb-4">Processing Pipeline</h3>

        {/* Phases */}
        <div className="space-y-4 mb-6">
          {phases.map((phase, idx) => (
            <div key={idx} className="border border-slate-200 rounded-lg p-4">
              <div className="flex items-center gap-3 mb-2">
                {phase.status === "completed" && <CheckCircle2 className="w-5 h-5 text-green-600" />}
                {phase.status === "running" && <Spinner className="w-5 h-5 text-blue-600" />}
                {phase.status === "failed" && <AlertCircle className="w-5 h-5 text-red-600" />}
                {phase.status === "pending" && <Clock className="w-5 h-5 text-slate-400" />}
                <span className="font-medium">Phase {phase.phase}</span>
                <span className="text-sm text-slate-600 ml-auto">
                  {phase.duration && `${(phase.duration / 1000).toFixed(1)}s`}
                </span>
              </div>
              <div className="flex flex-wrap gap-2 ml-8">
                {phase.agents.map((agent) => (
                  <span key={agent} className="text-xs bg-slate-100 text-slate-700 px-2 py-1 rounded">
                    {agent}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Progress */}
        <div className="space-y-2 mb-6">
          <div className="flex justify-between text-sm">
            <span className="text-slate-700">Overall Progress</span>
            <span className="font-medium text-slate-900">{progress}%</span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        {/* Logs */}
        {logs.length > 0 && (
          <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 mb-6">
            <h4 className="text-sm font-semibold text-slate-900 mb-2">Execution Logs</h4>
            <div className="space-y-1 max-h-48 overflow-y-auto font-mono text-xs text-slate-600">
              {logs.map((log, idx) => (
                <div key={idx} className="text-slate-600">
                  {log}
                </div>
              ))}
            </div>
          </div>
        )}

        {error && (
          <Alert className="mb-6 border-red-200 bg-red-50">
            <AlertCircle className="h-4 w-4 text-red-600" />
            <AlertDescription className="text-red-700">{error}</AlertDescription>
          </Alert>
        )}

        <Button
          onClick={handleProcess}
          disabled={isProcessing}
          className="w-full bg-emerald-600 hover:bg-emerald-700 text-white"
          size="lg"
        >
          {isProcessing ? (
            <>
              <Spinner className="w-4 h-4 mr-2" />
              Processing...
            </>
          ) : (
            "Start Documentation Generation"
          )}
        </Button>
      </Card>
    </div>
  )
}

"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Spinner } from "@/components/ui/spinner";
import { CheckCircle2, AlertCircle, Clock } from "lucide-react";

type Status = "pending" | "running" | "completed" | "failed";

interface ExecutionPhase {
  name: string;
  agents: string[];
  status: Status;
  duration?: number;
}

interface WorkflowProcessorProps {
  workflow: unknown;
  onComplete: (result: unknown) => void;
}

export function WorkflowProcessor({
  workflow,
  onComplete,
}: WorkflowProcessorProps) {
  const [isProcessing, setIsProcessing] = useState(false);
  const [phases, setPhases] = useState<ExecutionPhase[]>([]);
  const [logs, setLogs] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [progress, setProgress] = useState(0);

  const handleProcess = async () => {
    setIsProcessing(true);
    setError(null);
    setLogs([]);
    setProgress(0);

    const initialPhases: ExecutionPhase[] = [
      {
        name: "Phase 1: Allocation",
        agents: ["Work Allocator"],
        status: "pending",
      },
      {
        name: "Phase 2: Documentation Generation",
        agents: ["Pending..."],
        status: "pending",
      },
    ];
    setPhases(initialPhases);

    try {
      // ========== Phase 1: Allocation ==========
      setPhases((prev) =>
        prev.map((p, i) => (i === 0 ? { ...p, status: "running" } : p))
      );

      const allocateResponse = await fetch("/api/workflows/allocate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ workflow }),
      });

      if (!allocateResponse.ok) {
        const errorData = await allocateResponse.json();
        throw new Error(errorData.error || `Allocation failed: ${allocateResponse.statusText}`);
      }

      const allocationData = await allocateResponse.json();
      setLogs((prev) => [...prev, ...(allocationData.logs || [])]);
      setPhases((prev) =>
        prev.map((p, i) =>
          i === 0
            ? {
                ...p,
                status: "completed",
                duration: allocationData.metrics?.totalDuration,
              }
            : p
        )
      );
      setProgress(33);

      const agentSpecs = allocationData.agentSpecifications;
      setPhases((prev) =>
        prev.map((p, i) =>
          i === 1
            ? {
                ...p,
                agents: agentSpecs.map((spec: any) => spec.agentName || spec.agentId),
              }
            : p
        )
      );

      // ========== Phase 2: Execution ==========
      setPhases((prev) =>
        prev.map((p, i) => (i === 1 ? { ...p, status: "running" } : p))
      );

      const executeResponse = await fetch("/api/workflows/execute", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ workflow, agentSpecifications: agentSpecs }),
      });

      if (!executeResponse.ok) {
        const errorData = await executeResponse.json();
        throw new Error(errorData.error || `Execution failed: ${executeResponse.statusText}`);
      }

      const executionData = await executeResponse.json();
      setLogs((prev) => [...prev, ...(executionData.logs || [])]);
      setPhases((prev) =>
        prev.map((p, i) =>
          i === 1
            ? {
                ...p,
                status: "completed",
                duration: executionData.metrics?.totalDuration,
              }
            : p
        )
      );
      setProgress(100);

      onComplete(executionData.result);

    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "An unknown error occurred";
      setError(errorMessage);
      setPhases((prev) =>
        prev.map((p) =>
          p.status === "running" || p.status === "pending"
            ? { ...p, status: "failed" }
            : p
        )
      );
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="space-y-6">
      <Card className="p-6 bg-white border border-slate-200">
        <h3 className="font-semibold text-lg mb-4">Processing Pipeline</h3>

        {phases.length > 0 && (
          <div className="space-y-4 mb-6">
            {phases.map((phase, idx) => (
              <div key={idx} className="border border-slate-200 rounded-lg p-4">
                <div className="flex items-center gap-3 mb-2">
                  {phase.status === "completed" && (
                    <CheckCircle2 className="w-5 h-5 text-green-600" />
                  )}
                  {phase.status === "running" && (
                    <Spinner className="w-5 h-5 text-blue-600" />
                  )}
                  {phase.status === "failed" && (
                    <AlertCircle className="w-5 h-5 text-red-600" />
                  )}
                  {phase.status === "pending" && (
                    <Clock className="w-5 h-5 text-slate-400" />
                  )}
                  <span className="font-medium">{phase.name}</span>
                  <span className="text-sm text-slate-600 ml-auto">
                    {phase.duration && `${(phase.duration / 1000).toFixed(1)}s`}
                  </span>
                </div>
                <div className="flex flex-wrap gap-2 ml-8">
                  {phase.agents.map((agent) => (
                    <span
                      key={agent}
                      className="text-xs bg-slate-100 text-slate-700 px-2 py-1 rounded"
                    >
                      {agent}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {isProcessing && (
          <div className="space-y-2 mb-6">
            <div className="flex justify-between text-sm">
              <span className="text-slate-700">Overall Progress</span>
              <span className="font-medium text-slate-900">{progress}%</span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>
        )}

        {logs.length > 0 && (
          <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 mb-6">
            <h4 className="text-sm font-semibold text-slate-900 mb-2">
              Execution Logs
            </h4>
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
          <Alert variant="destructive" className="mb-6">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>{error}</AlertDescription>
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
  );
}

"use client";

import { useState, useEffect } from "react";
import { useMemory } from "@/contexts/memory-context";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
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
  onComplete: () => void;
}

interface ErrorState {
  title: string;
  message: string;
}

export function WorkflowProcessor({
  workflow,
  onComplete,
}: WorkflowProcessorProps) {
  const [isProcessing, setIsProcessing] = useState(false);
  const [phases, setPhases] = useState<ExecutionPhase[]>([]);
  const [error, setError] = useState<ErrorState | null>(null);
  const [progress, setProgress] = useState(0);

  const {
    logs,
    addLogs,
    setAgentSpecifications,
    addSpecialistResult,
    setFinalResult,
  } = useMemory();

  useEffect(() => {
    if (workflow && !isProcessing) {
      handleProcess();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [workflow]);

  const handleProcess = async () => {
    setIsProcessing(true);
    setError(null);
    setProgress(0);

    const initialPhases: ExecutionPhase[] = [
      { name: "Phase 1: Allocation", agents: ["Work Allocator"], status: "pending" },
      { name: "Phase 2: Specialist Analysis", agents: ["Pending..."], status: "pending" },
      { name: "Phase 3: Final Synthesis", agents: ["Documentation Writer"], status: "pending" },
    ];
    setPhases(initialPhases);

    try {
      // Phase 1: Allocation
      setPhases((prev) => prev.map((p, i) => (i === 0 ? { ...p, status: "running" } : p)));
      const allocateResponse = await fetch("/api/workflows/allocate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ workflow }),
      });
      if (!allocateResponse.ok) {
        const errorData = await allocateResponse.json().catch(() => ({ error: "Allocation failed with an invalid error response." }));
        throw new Error(errorData.error || `Allocation failed: ${allocateResponse.statusText}`);
      }
      const allocationData = await allocateResponse.json();
      addLogs(allocationData.logs || []);
      setPhases((prev) => prev.map((p, i) => i === 0 ? { ...p, status: "completed", duration: allocationData.metrics?.totalDuration } : p));
      setProgress(25);

      const agentSpecs = allocationData.agentSpecifications;
      setAgentSpecifications(agentSpecs);
      setPhases((prev) =>
        prev.map((p, i) =>
          i === 1
            ? {
                ...p,
                agents: agentSpecs
                  .filter((spec: any) => spec.agentId !== 'documentation-writer')
                  .map((spec: any) => spec.agentName || spec.agentId),
              }
            : p
        )
      );

      // Phase 2: Execution
      setPhases((prev) => prev.map((p, i) => (i === 1 ? { ...p, status: "running" } : p)));
      const executeResponse = await fetch("/api/workflows/execute", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ workflow, agentSpecifications: agentSpecs }),
      });
      if (!executeResponse.ok) {
        const errorData = await executeResponse.json().catch(() => ({ error: "Execution failed with an invalid error response." }));
        throw new Error(errorData.error || `Execution failed: ${executeResponse.statusText}`);
      }
      const executionData = await executeResponse.json();
      addLogs(executionData.logs || []);
      const specialistResults = executionData.result || {};
      for (const agentId in specialistResults) {
        addSpecialistResult(agentId, specialistResults[agentId]);
      }
      setPhases((prev) => prev.map((p, i) => i === 1 ? { ...p, status: "completed", duration: executionData.metrics?.totalDuration } : p));
      setProgress(66);

      // Phase 3: Synthesis
      setPhases((prev) => prev.map((p, i) => (i === 2 ? { ...p, status: "running" } : p)));
      const synthesizeResponse = await fetch("/api/workflows/synthesize", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ workflow, specialistAgentResults: executionData.result }),
      });
      if (!synthesizeResponse.ok) {
        const errorData = await synthesizeResponse.json().catch(() => ({ error: "Synthesis failed with an invalid error response." }));
        throw new Error(errorData.error || `Synthesis failed: ${synthesizeResponse.statusText}`);
      }
      const synthesisData = await synthesizeResponse.json();
      addLogs(synthesisData.logs || []);
      setFinalResult(synthesisData.result);
      setPhases((prev) => prev.map((p, i) => i === 2 ? { ...p, status: "completed", duration: synthesisData.metrics?.totalDuration } : p));
      setProgress(100);

      onComplete();

    } catch (err) {
      console.error("Pipeline error:", err);
      let errorTitle = "An Unexpected Error Occurred";
      let errorMessage = "Something went wrong. Please check the logs or try again.";

      if (err instanceof Error) {
        errorTitle = "Processing Failed";
        errorMessage = err.message;
      }
      
      setError({ title: errorTitle, message: errorMessage });

      setPhases((prev) =>
        prev.map((p) => (p.status === "running" || p.status === "pending" ? { ...p, status: "failed" } : p))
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
                  {phase.status === "completed" && <CheckCircle2 className="w-5 h-5 text-green-600" />}
                  {phase.status === "running" && <Spinner className="w-5 h-5 text-blue-600" />}
                  {phase.status === "failed" && <AlertCircle className="w-5 h-5 text-red-600" />}
                  {phase.status === "pending" && <Clock className="w-5 h-5 text-slate-400" />}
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
            <AlertTitle>{error.title}</AlertTitle>
            <AlertDescription>{error.message}</AlertDescription>
          </Alert>
        )}
      </Card>
    </div>
  );
}

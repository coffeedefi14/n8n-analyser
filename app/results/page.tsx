"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useMemory } from "@/contexts/memory-context";
import { WorkflowProcessor } from "@/components/workflow-processor";
import { ResultsDisplay } from "@/components/results-display";
import { Badge } from "@/components/ui/badge";
import { Zap } from "lucide-react";
import { Spinner } from "@/components/ui/spinner";

export default function ResultsPage() {
  const { workflow, finalResult, resetMemory } = useMemory();
  const router = useRouter();
  const [isClient, setIsClient] = useState(true); // Initialize to true directly

  useEffect(() => {
    // If there's no workflow in memory when the page loads, redirect to home.
    // This prevents users from landing here directly without uploading a file.
    if (!workflow) {
      router.replace("/");
    }
  }, [workflow, router]);

  const handleReset = () => {
    resetMemory();
    router.push("/");
  };

  // Don't render anything on the server or before the client-side check has run
  if (!isClient || !workflow) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Spinner className="w-8 h-8" />
      </div>
    );
  }

  const showResults = finalResult !== null;

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Header */}
      <header className="border-b border-slate-200 bg-white">
        <div className="max-w-6xl mx-auto px-6 py-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="flex items-center gap-2 bg-emerald-50 px-3 py-1 rounded-full">
              <Zap className="w-4 h-4 text-emerald-600" />
              <span className="text-xs font-semibold text-emerald-600">AI-Powered</span>
            </div>
          </div>
          <h1 className="text-4xl font-bold text-slate-900 mb-2">N8N Workflow Documentor</h1>
          <p className="text-lg text-slate-600">
            {showResults ? "Your documentation is ready." : "Generating documentation for your workflow..."}
          </p>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-6 py-12">
        {showResults ? (
          <ResultsDisplay onReset={handleReset} />
        ) : (
          <WorkflowProcessor workflow={workflow} onComplete={() => { /* The processor now handles setting the final result */ }} />
        )}
      </div>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-slate-50 mt-12">
        <div className="max-w-6xl mx-auto px-6 py-8">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-slate-900">N8N Workflow Documentor</p>
              <p className="text-xs text-slate-600 mt-1">Powered by Google Gemini AI and multi-agent orchestration</p>
            </div>
            <Badge variant="secondary">v1.0.0</Badge>
          </div>
        </div>
      </footer>
    </main>
  );
}

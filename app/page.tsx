"use client";

import { useState } from "react";
import { useMemory } from "@/contexts/memory-context";
import { WorkflowUpload } from "@/components/workflow-upload";
import { WorkflowProcessor } from "@/components/workflow-processor";
import { ResultsDisplay } from "@/components/results-display";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Zap, Brain, FileCode } from "lucide-react";

export default function Home() {
  const [workflow, setWorkflow] = useState<unknown>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isLoadingSample, setIsLoadingSample] = useState(false);

  // Get state and functions from memory context
  const { finalResult, resetMemory, setFinalResult } = useMemory();

  const handleWorkflowLoaded = (loadedWorkflow: unknown) => {
    resetMemory(); // Reset memory when a new workflow is loaded
    setWorkflow(loadedWorkflow);
    setIsProcessing(true); // Start processing immediately
  };

  const handleReset = () => {
    resetMemory();
    setWorkflow(null);
    setIsProcessing(false);
  };

  const handleLoadSample = async () => {
    setIsLoadingSample(true);
    resetMemory(); // Reset memory before loading sample
    try {
      const response = await fetch("/documentation-1.md");
      if (!response.ok) {
        throw new Error(`Failed to fetch: ${response.statusText}`);
      }
      const markdownText = await response.text();

      const mockResult = {
        "documentation-writer": {
          object: markdownText,
        },
      };

      setFinalResult(mockResult);
      setWorkflow({ name: "Sample Documentation" });
      setIsProcessing(false);
    } catch (error) {
      console.error("Failed to load sample documentation:", error);
    } finally {
      setIsLoadingSample(false);
    }
  };

  const showResults = finalResult !== null;
  const showProcessing = workflow !== null && isProcessing && !showResults;
  const showUpload = !workflow && !showResults;

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Header */}
      <header className="border-b border-slate-200 bg-white">
        <div className="max-w-6xl mx-auto px-6 py-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="flex items-center gap-2 bg-emerald-50 px-3 py-1 rounded-full">
              <Zap className="w-4 h-4 text-emerald-600" />
              <span className="text-xs font-semibold text-emerald-600">
                AI-Powered
              </span>
            </div>
          </div>
          <h1 className="text-4xl font-bold text-slate-900 mb-2">
            N8N Workflow Documentor
          </h1>
          <p className="text-lg text-slate-600">
            Automatically generate comprehensive documentation for your N8N
            workflows using AI
          </p>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-6 py-12">
        {showUpload ? (
          // Upload Section
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
              <Card className="p-4 bg-gradient-to-br from-blue-50 to-blue-50 border-blue-200">
                <div className="flex items-start gap-3">
                  <Brain className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-slate-900">
                      Multi-Agent Analysis
                    </h3>
                    <p className="text-sm text-slate-600 mt-1">
                      6 specialized AI agents analyze your workflow from
                      different perspectives
                    </p>
                  </div>
                </div>
              </Card>

              <Card className="p-4 bg-gradient-to-br from-emerald-50 to-emerald-50 border-emerald-200">
                <div className="flex items-start gap-3">
                  <Zap className="w-6 h-6 text-emerald-600 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-slate-900">
                      Parallel Processing
                    </h3>
                    <p className="text-sm text-slate-600 mt-1">
                      Optimized execution with parallel agent analysis for speed
                    </p>
                  </div>
                </div>
              </Card>

              <Card className="p-4 bg-gradient-to-br from-purple-50 to-purple-50 border-purple-200">
                <div className="flex items-start gap-3">
                  <FileCode className="w-6 h-6 text-purple-600 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-slate-900">
                      Multiple Formats
                    </h3>
                    <p className="text-sm text-slate-600 mt-1">
                      Export as Markdown, JSON, or view interactive preview
                    </p>
                  </div>
                </div>
              </Card>
            </div>

            <WorkflowUpload
              onWorkflowLoaded={handleWorkflowLoaded}
              isLoading={isLoadingSample}
            />

            <div className="relative flex py-5 items-center">
              <div className="flex-grow border-t border-slate-200"></div>
              <span className="flex-shrink mx-4 text-slate-400 text-sm">
                Or
              </span>
              <div className="flex-grow border-t border-slate-200"></div>
            </div>

            <Button
              variant="outline"
              onClick={handleLoadSample}
              disabled={isLoadingSample}
              className="w-full"
            >
              {isLoadingSample ? "Loading..." : "View Sample Documentation"}
            </Button>
          </div>
        ) : showProcessing ? (
          // Processing Section
          <WorkflowProcessor
            workflow={workflow}
            onComplete={() => setIsProcessing(false)}
          />
        ) : (
          // Results Section
          <ResultsDisplay onReset={handleReset} />
        )}
      </div>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-slate-50 mt-12">
        <div className="max-w-6xl mx-auto px-6 py-8">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-slate-900">
                N8N Workflow Documentor
              </p>
              <p className="text-xs text-slate-600 mt-1">
                Powered by Google Gemini AI and multi-agent orchestration
              </p>
            </div>
            <Badge variant="secondary">v1.0.0</Badge>
          </div>
        </div>
      </footer>
    </main>
  );
}

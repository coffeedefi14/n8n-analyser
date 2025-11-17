"use client";

import { useState } from "react";
import { useMemory } from "@/contexts/memory-context";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { JsonToMarkdown } from "@/components/json-to-markdown";
import { Copy, FileJson, FileText } from "lucide-react";
import { toast } from "sonner";
import { MarkdownRenderer } from "@/components/markdown-renderer";

interface ResultsDisplayProps {
  onReset: () => void;
}

export function ResultsDisplay({ onReset }: ResultsDisplayProps) {
  const [copied, setCopied] = useState(false);
  const { finalResult, specialistAgentResults, agentSpecifications } = useMemory();

  // Extract and clean the final markdown content
  let markdownContent = finalResult?.["documentation-writer"]?.object || "";
  const match = /^```(?:markdown)?\n?([\s\S]*?)\n?```$/.exec(markdownContent);
  if (match) {
    markdownContent = match[1];
  }

  // Prepare the different string versions for display and download
  const finalMarkdownStr =
    markdownContent || JSON.stringify(finalResult, null, 2);
  const specialistJsonStr = JSON.stringify(specialistAgentResults, null, 2);
  const rawJsonStr = JSON.stringify(
    { specialistAgentResults, finalResult },
    null,
    2
  );

  const handleCopy = (content: string, type: string) => {
    navigator.clipboard.writeText(content);
    setCopied(true);
    toast.success(`Copied ${type} to clipboard`);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadMarkdown = () => {
    const element = document.createElement("a");
    element.setAttribute(
      "href",
      `data:text/markdown;charset=utf-8,${encodeURIComponent(finalMarkdownStr)}`
    );
    element.setAttribute("download", "documentation.md");
    element.style.display = "none";
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
    toast.success("Markdown downloaded");
  };

  const handleDownloadJson = () => {
    const element = document.createElement("a");
    element.setAttribute(
      "href",
      `data:application/json;charset=utf-8,${encodeURIComponent(rawJsonStr)}`
    );
    element.setAttribute("download", "full_results.json");
    element.style.display = "none";
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
    toast.success("JSON downloaded");
  };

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
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="preview">Preview</TabsTrigger>
          <TabsTrigger value="specialist">Specialist Outputs</TabsTrigger>
          <TabsTrigger value="raw">Raw JSON</TabsTrigger>
        </TabsList>

        <TabsContent value="preview" className="space-y-4 mt-4">
          <div className="border border-slate-200 rounded-lg p-6 max-h-[70vh] overflow-y-auto">
            {markdownContent ? (
              <MarkdownRenderer content={markdownContent} />
            ) : (
              <p className="text-slate-500">
                No markdown preview available. View other tabs for details.
              </p>
            )}
          </div>
        </TabsContent>

        <TabsContent value="specialist" className="space-y-4 mt-4">
          <div className="border border-slate-200 rounded-lg p-4 max-h-[70vh] overflow-y-auto space-y-4">
            {specialistAgentResults.size > 0 ? (
              Array.from(specialistAgentResults.entries()).map(
                ([agentId, result]) => {
                  const agentSpec = agentSpecifications?.find(
                    (spec: any) => spec.agentId === agentId
                  );
                  const agentName = agentSpec?.agentName || agentId.replace(/-/g, " ");
                  return (
                    <div key={agentId} className="bg-slate-50 rounded-lg">
                      <h4 className="text-sm font-semibold text-slate-900 p-3 border-b border-slate-200 capitalize">
                        {agentName}
                      </h4>
                      <div className=" text-slate-800 p-4 overflow-x-auto text-xs">
                        <JsonToMarkdown data={result} />
                      </div>
                    </div>
                  );
                }
              )
            ) : (
              <p className="text-slate-500">
                No specialist agent results available.
              </p>
            )}
          </div>
        </TabsContent>

        <TabsContent value="raw" className="space-y-4 mt-4">
          <pre className="bg-slate-900 text-slate-100 p-4 rounded-lg overflow-x-auto text-xs max-h-[70vh]">
            <code>{rawJsonStr}</code>
          </pre>
        </TabsContent>
      </Tabs>

      <div className="flex gap-2 mt-6">
        <Button
          onClick={() => handleCopy(finalMarkdownStr, "Markdown")}
          variant="outline"
          className="flex-1 text-slate-700 border-slate-200 hover:bg-slate-50 bg-transparent"
        >
          <Copy className="w-4 h-4 mr-2" />
          {copied ? "Copied!" : "Copied!"}
        </Button>
        <Button
          onClick={handleDownloadMarkdown}
          className="flex-1 bg-blue-600 hover:bg-blue-700 text-white"
        >
          <FileText className="w-4 h-4 mr-2" />
          Download .MD
        </Button>
        <Button
          onClick={handleDownloadJson}
          className="flex-1 bg-slate-600 hover:bg-slate-700 text-white"
        >
          <FileJson className="w-4 h-4 mr-2" />
          Download .JSON
        </Button>
      </div>
    </Card>
  );
}

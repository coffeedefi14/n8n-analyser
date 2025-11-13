import { type NextRequest, NextResponse } from "next/server";
import { N8NOrchestrator } from "@/lib/agents/n8n/orchestrator";
import { parseN8NWorkflow } from "@/lib/agents/n8n/n8n-parser";
import { createDocumentationWriterAgent } from "@/lib/agents/n8n/agents/index";

export async function POST(request: NextRequest) {
  try {
    const { workflow: workflowJson, specialistAgentResults } = await request.json();

    // 1. Parse workflow (needed for the orchestrator's signature, though not the primary input)
    const workflow = parseN8NWorkflow(JSON.stringify(workflowJson));
    if (!workflow) {
      return NextResponse.json(
        { error: "Invalid N8N workflow format provided for synthesis." },
        { status: 400 }
      );
    }

    // 2. Create the writer agent directly
    const writerAgent = createDocumentationWriterAgent();

    // 3. Run the synthesis agent
    const orchestrator = new N8NOrchestrator();
    const synthesisPipelineResult = await orchestrator.executePipeline(
      workflow,
      [writerAgent],
      specialistAgentResults // This is the crucial input for the synthesis agent
    );

    // 4. The orchestrator's result is already a parsed JSON object.
    const finalResultObject = (synthesisPipelineResult.result as any)['documentation-writer'];
    if (!finalResultObject) {
        throw new Error("Synthesis agent did not return a valid output.");
    }

    // 5. Reconstruct the final result object in the shape the UI expects for the ResultsDisplay component
    const finalResultForUI = {
        'documentation-writer': {
            object: finalResultObject
        }
    };

    return NextResponse.json({
      result: finalResultForUI,
      logs: synthesisPipelineResult.logs,
      metrics: synthesisPipelineResult.metrics,
    });

  } catch (error) {
    console.error("[API Error in /synthesize]", error);
    return NextResponse.json(
      {
        error:
          error instanceof Error ? error.message : "Unknown error occurred",
      },
      { status: 500 }
    );
  }
}

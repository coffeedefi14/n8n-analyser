import { type NextRequest, NextResponse } from "next/server";
import { N8NOrchestrator } from "@/lib/agents/n8n/orchestrator";
import { parseN8NWorkflow } from "@/lib/agents/n8n/n8n-parser";
import { createAllocatorAgent } from "@/lib/agents/n8n/agents/index";
import type { AgentGenerationSpec } from "@/lib/agents/types/index";

export async function POST(request: NextRequest) {
  try {
    const { workflow: workflowJson } = await request.json();

    // 1. Parse workflow
    const workflow = parseN8NWorkflow(JSON.stringify(workflowJson));
    if (!workflow) {
      return NextResponse.json(
        { error: "Invalid N8N workflow format" },
        { status: 400 }
      );
    }

    const orchestrator = new N8NOrchestrator();

    // 2. Run AllocatorAgent to get agent specifications
    const allocatorAgent = createAllocatorAgent();
    const allocationResult = await orchestrator.executePipeline(
      workflow,
      [allocatorAgent],
      workflowJson
    );

    // 3. Extract and return the specifications
    console.log("AllocatorAgent result", allocationResult);
    // Extract the specifications from the allocator's result
    const allocatorResult = allocationResult.result as {
      allocator?: { agentId: string; output: string };
    };
    if (!allocatorResult.allocator) {
      throw new Error("AllocatorAgent did not produce an output.");
    }
    const allocatorOutput = allocatorResult.allocator.output;
    const jsonStart = allocatorOutput.indexOf("{");
    const jsonEnd = allocatorOutput.lastIndexOf("}");

    let jsonString: string;
    if (jsonStart !== -1 && jsonEnd !== -1) {
      jsonString = allocatorOutput.substring(jsonStart, jsonEnd + 1);
    } else {
      // Fallback for when the output might be just the array `[...]` without object wrapper
      const arrayStart = allocatorOutput.indexOf("[");
      const arrayEnd = allocatorOutput.lastIndexOf("]");
      if (arrayStart !== -1 && arrayEnd !== -1) {
        jsonString = allocatorOutput.substring(arrayStart, arrayEnd + 1);
      } else {
        throw new Error(
          "Could not find JSON object or array in AllocatorAgent output."
        );
      }
    }

    const parsedOutput = JSON.parse(jsonString);

    let agentSpecs: AgentGenerationSpec[];

    if (Array.isArray(parsedOutput)) {
      agentSpecs = parsedOutput as AgentGenerationSpec[];
    } else if (parsedOutput && Array.isArray(parsedOutput.agents)) {
      agentSpecs = parsedOutput.agents as AgentGenerationSpec[];
    } else {
      console.error(
        "Unexpected output structure from AllocatorAgent:",
        parsedOutput
      );
      throw new Error(
        "AllocatorAgent returned an unexpected output structure."
      );
    }

    if (!agentSpecs || !Array.isArray(agentSpecs)) {
      throw new Error(
        "AllocatorAgent did not return valid agent specifications."
      );
    }

    return NextResponse.json({
      agentSpecifications: agentSpecs,
      logs: allocationResult.logs,
      metrics: allocationResult.metrics,
    });
  } catch (error) {
    console.error("[API Error in /allocate]", error);
    return NextResponse.json(
      {
        error:
          error instanceof Error ? error.message : "Unknown error occurred",
      },
      { status: 500 }
    );
  }
}

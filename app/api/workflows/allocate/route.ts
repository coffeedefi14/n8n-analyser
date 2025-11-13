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
    const allocatorResult = allocationResult.result as {
      allocator?: { agents: AgentGenerationSpec[] };
    };

    const agentSpecs = allocatorResult.allocator?.agents;

    if (!agentSpecs || !Array.isArray(agentSpecs)) {
      console.error(
        "AllocatorAgent did not return valid agent specifications:",
        allocatorResult
      );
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

import { type NextRequest, NextResponse } from "next/server";
import { N8NOrchestrator } from "@/lib/agents/n8n/orchestrator";
import { parseN8NWorkflow } from "@/lib/agents/n8n/n8n-parser";
import { createAgentFromSpec } from "@/lib/agents/utils";
import type { AgentGenerationSpec } from "@/lib/agents/types/index";

export async function POST(request: NextRequest) {
  try {
    const { workflow: workflowJson, agentSpecifications } = await request.json();

    // 1. Parse workflow
    const workflow = parseN8NWorkflow(JSON.stringify(workflowJson));
    if (!workflow) {
      return NextResponse.json(
        { error: "Invalid N8N workflow format" },
        { status: 400 }
      );
    }

    // 2. Validate agent specifications
    const agentSpecs = agentSpecifications as AgentGenerationSpec[];
    if (!agentSpecs || !Array.isArray(agentSpecs)) {
      return NextResponse.json(
        { error: "Invalid agent specifications provided" },
        { status: 400 }
      );
    }

    // 3. Create the team of specialist agents from the specifications
    const specialistAgents = agentSpecs.map(createAgentFromSpec);

    // 4. Run the specialist agents to document the workflow
    const orchestrator = new N8NOrchestrator();
    const documentationResult = await orchestrator.executePipeline(
      workflow,
      specialistAgents,
      workflowJson
    );

    return NextResponse.json({
      result: documentationResult.result,
      logs: documentationResult.logs,
      metrics: documentationResult.metrics,
    });

  } catch (error) {
    console.error("[API Error in /execute]", error);
    return NextResponse.json(
      {
        error:
          error instanceof Error ? error.message : "Unknown error occurred",
      },
      { status: 500 }
    );
  }
}

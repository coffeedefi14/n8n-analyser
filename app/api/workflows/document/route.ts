import { type NextRequest, NextResponse } from "next/server"
import { N8NOrchestrator } from "@/lib/agents/n8n/orchestrator"
import { parseN8NWorkflow } from "@/lib/agents/n8n/n8n-parser"
import {
  createBusinessAnalystAgent,
  createTechnicalArchitectAgent,
  createSecurityAgentConfig,
  createDataFlowSpecialistAgent,
  createIntegrationSpecialistAgent,
  createDocumentationWriterAgent,
} from "@/lib/agents/n8n/agents/index"

export async function POST(request: NextRequest) {
  try {
    const { workflow: workflowJson } = await request.json()

    // Parse workflow
    const workflow = parseN8NWorkflow(JSON.stringify(workflowJson))
    if (!workflow) {
      return NextResponse.json({ error: "Invalid N8N workflow format" }, { status: 400 })
    }

    // Create agents
    const agents = [
      createBusinessAnalystAgent(),
      createTechnicalArchitectAgent(),
      createSecurityAgentConfig(),
      createDataFlowSpecialistAgent(),
      createIntegrationSpecialistAgent(),
      createDocumentationWriterAgent(),
    ]

    // Execute orchestrator
    const orchestrator = new N8NOrchestrator()
    const { result, logs, metrics } = await orchestrator.executePipeline(workflow, agents, workflowJson)

    return NextResponse.json({
      result,
      logs,
      metrics,
    })
  } catch (error) {
    console.error("[API Error]", error)
    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : "Unknown error occurred",
      },
      { status: 500 },
    )
  }
}

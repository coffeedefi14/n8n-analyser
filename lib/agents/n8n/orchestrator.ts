import { generateText } from "ai";
import { google } from "@ai-sdk/google";
import { MemoryManager } from "../memory/memory-manager";
import type {
  AgentConfig,
  PipelineMetrics,
  Task,
  PhaseMetric,
} from "../types/index";
import { type N8NWorkflow } from "./n8n-parser";

interface ExecuteAgentResult {
  agentId: string;
  output: string;
  success: boolean;
}

interface ExecutePipelineResult {
  result: Record<string, string>;
  logs: string[];
  metrics: PipelineMetrics;
}

export class N8NOrchestrator {
  private memoryManager: MemoryManager;
  private executionLog: Task[] = [];

  constructor() {
    this.memoryManager = new MemoryManager();
  }

  async executePipeline(
    workflow: N8NWorkflow,
    agents: AgentConfig[],
    input: unknown
  ): Promise<{
    result: Record<string, string>;
    logs: string[];
    metrics: PipelineMetrics;
  }> {
    const logs: string[] = [];
    const startTime = Date.now();
    const phaseMetrics: Record<string, PhaseMetric> = {};

    console.log("[Orchestrator] starting pipeline", {
      workflowName: workflow.name,
      nodeCount: workflow.nodes.length,
      agentCount: agents.length,
    });

    // Execute all agents in parallel with the full workflow
    const agentResults = await Promise.allSettled(
      agents.map(
        (agentConfig) =>
          this.executeAgent(
            agentConfig,
            workflow,
            logs,
            agentConfig.spec.id
          ) as Promise<ExecuteAgentResult>
      )
    );

    // Aggregate results by agent
    const result: Record<string, string> = {};
    let successTasks = 0;
    let failedTasks = 0;

    agentResults.forEach((res, idx) => {
      const agentId = agents[idx].spec.id;
      if (res.status === "fulfilled") {
        result[agentId] = JSON.parse(res.value.output);
        successTasks++;
        logs.push(`✓ Agent ${agentId} completed successfully`);
      } else {
        failedTasks++;
        logs.push(`✗ Agent ${agentId} failed: ${res.reason}`);
      }
    });

    // Single phase metric
    const totalDuration = Date.now() - startTime;
    phaseMetrics["execution"] = {
      duration: totalDuration,
      agents: agents.map((a) => a.spec.id),
      taskCount: agents.length,
      successCount: successTasks,
    };

    console.log("Orchestration complete", {
      totalDuration,
      agentCount: agents.length,
      successTasks,
      failedTasks,
    });

    return {
      result,
      logs,
      metrics: {
        totalDuration,
        taskCount: agents.length,
        successCount: successTasks,
        failureCount: failedTasks,
        averageTaskDuration:
          agents.length > 0 ? totalDuration / agents.length : 0,
        phaseMetrics,
      },
    } as ExecutePipelineResult;
  }

  private async executeAgent(
    config: AgentConfig,
    workflow: N8NWorkflow,
    logs: string[],
    agentId: string
  ): Promise<unknown> {
    console.log(`[executeAgent] start ${agentId}`);

    try {
      if (!config.enabled) {
        throw new Error(`Agent ${agentId} is disabled`);
      }

      if (!config.spec) {
        throw new Error(`Agent ${agentId} missing spec`);
      }

      const context = this.memoryManager.getContextSnapshot(config.spec.id);

      const systemPrompt = `${config.spec.systemPrompt}

Current Context:
${JSON.stringify(context, null, 2)}`;

      console.log(`[executeAgent] calling generateText for ${agentId}`, {
        model: "gemini-2.0-flash",
        maxTokens: config.spec.maxTokens,
        timeout: config.spec.timeout,
      });

      const { text: output } = await generateText({
        model: google("gemini-2.0-flash"),
        system: systemPrompt,
        prompt: `${config.spec.instructions}

Workflow to analyze:
${JSON.stringify(workflow, null, 2)}`,
        maxRetries: config.spec.maxRetries,
        temperature: 0.7,
        topP: 0.9,
        //maxTokens: config.spec.maxTokens,
      });

      console.log(`[executeAgent] generateText response for ${agentId}:`, {
        outputLength: output?.length || 0,
      });

      if (!output) {
        throw new Error(`No output from generateText for ${agentId}`);
      }

      this.memoryManager.storeShortTerm(
        config.spec.id,
        `output-${Date.now()}`,
        output,
        3600
      );

      console.log(`[executeAgent] completed ${agentId}`);
      return { agentId, output, success: true } as ExecuteAgentResult;
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : String(err);
      console.error(`[executeAgent] FAILED ${agentId}:`, {
        error: errorMsg,
        stack: err instanceof Error ? err.stack : undefined,
      });
      throw new Error(`Agent ${agentId} execution failed: ${errorMsg}`);
    }
  }
}

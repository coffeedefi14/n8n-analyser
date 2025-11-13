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

export class N8NOrchestrator {
  private memoryManager: MemoryManager;
  private executionLog: Task[] = [];

  constructor() {
    this.memoryManager = new MemoryManager();
  }

  private _safeJsonParse(rawString: string): any {
    try {
      // Find the first '{' or '[' and the last '}' or ']'
      const firstBracket = rawString.indexOf("{");
      const firstSquare = rawString.indexOf("[");

      let start = -1;
      if (firstBracket === -1) start = firstSquare;
      else if (firstSquare === -1) start = firstBracket;
      else start = Math.min(firstBracket, firstSquare);

      if (start === -1) {
        throw new Error("No JSON object or array found in the string.");
      }

      const lastBracket = rawString.lastIndexOf("}");
      const lastSquare = rawString.lastIndexOf("]");
      const end = Math.max(lastBracket, lastSquare);

      if (end === -1) {
        throw new Error("No closing bracket for JSON object or array found.");
      }

      const jsonString = rawString.substring(start, end + 1);
      return JSON.parse(jsonString);
    } catch (error) {
      console.error("Failed to parse JSON from agent output:", rawString);
      throw new Error(
        `Failed to parse JSON: ${
          error instanceof Error ? error.message : "Unknown error"
        }`
      );
    }
  }

  async executePipeline(
    workflow: N8NWorkflow,
    agents: AgentConfig[],
    pipelineInput: unknown
  ): Promise<{
    result: Record<string, any>; // Return parsed objects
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

    const agentResults = await Promise.allSettled(
      agents.map((agentConfig) =>
        this.executeAgent(
          agentConfig,
          workflow,
          pipelineInput,
          logs,
          agentConfig.spec.id
        )
      )
    );

    const result: Record<string, any> = {};
    let successTasks = 0;
    let failedTasks = 0;

    agentResults.forEach((res, idx) => {
      const agentId = agents[idx].spec.id;
      if (res.status === "fulfilled") {
        const agentResult = res.value as { output: string };
        //result[agentId] = this._safeJsonParse(agentResult.output); // Use safe parse
        // The synthesis agent is the only one that outputs a raw string, not JSON.
        if (agentId === "documentation-writer") {
          result[agentId] = agentResult.output;
        } else {
          result[agentId] = this._safeJsonParse(agentResult.output);
        }
        successTasks++;
        logs.push(`✓ Agent ${agentId} completed successfully`);
      } else {
        failedTasks++;
        logs.push(`✗ Agent ${agentId} failed: ${res.reason}`);
      }
    });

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
    };
  }

  private async executeAgent(
    config: AgentConfig,
    workflow: N8NWorkflow,
    pipelineInput: unknown,
    logs: string[],
    agentId: string
  ): Promise<{ agentId: string; output: string; success: boolean }> {
    console.log(`[executeAgent] start ${agentId}`);

    try {
      if (!config.enabled) {
        throw new Error(`Agent ${agentId} is disabled`);
      }
      if (!config.spec) {
        throw new Error(`Agent ${agentId} missing spec`);
      }

      const context = this.memoryManager.getContextSnapshot(config.spec.id);
      const systemPrompt = `${config.spec.systemPrompt}\n\nYou must respond with a valid JSON object, optionally wrapped in markdown fences.`;

      let promptInputContent: unknown;
      let promptInputLabel: string;
      if (config.spec.inputs.required.agent_outputs) {
        promptInputContent = pipelineInput;
        promptInputLabel = "JSON data from other agents to be synthesized";
      } else {
        promptInputContent = workflow;
        promptInputLabel = "Workflow to analyze";
      }

      const prompt = `${
        config.spec.instructions
      }\n\n${promptInputLabel}:\n${JSON.stringify(
        promptInputContent,
        null,
        2
      )}`;

      const { text: output } = await generateText({
        model: google(config.geminiModel as any),
        system: systemPrompt,
        prompt: prompt,
        maxRetries: config.spec.maxRetries,
        temperature: 0.2,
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
      return { agentId, output, success: true };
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

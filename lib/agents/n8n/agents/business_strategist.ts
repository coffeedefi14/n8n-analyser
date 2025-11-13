import { BaseAgent } from "../base";
import type {
  AgentConfig,
  AgentOutputStructure,
  AgentSpecification,
} from "../../types";

export class BusinessAnalystAgent extends BaseAgent {
  constructor() {
    super(
      "business-analyst",
      "Business Analyst",
      {
        tone: "professional and business-focused",
        style: "structured and clear",
        expertise: "business process analysis and requirements",
        decisionMaking: "outcome-driven",
      },
      `Analyze the N8N workflow from a business perspective:
1. Identify business objectives and value
2. Map out process steps in business terms
3. List stakeholders involved
4. Define success metrics
Provide clear, business-friendly documentation.`
    );
    this.priority = "high";
  }

  getOutputStructure(): AgentOutputStructure {
    return {
      structure: {
        businessValue: "string",
        processSteps: "string[]",
        stakeholders: "string[]",
        successMetrics: "string[]",
      },
    };
  }

  getSpec(): AgentSpecification {
    return {
      id: this.agentId,
      name: this.agentName,
      version: this.version,
      personality: this.personality,
      inputs: this.getDefaultIO(),
      outputs: this.getOutputStructure(),
      instructions: this.baseInstructions,
      systemPrompt: this.buildSystemPrompt(
        `You are a Senior Business Strategist and Digital Transformation expert.

Your lens: "How does this workflow create competitive advantage and drive business outcomes?"

Analogy: You're a chess grandmaster - you see how each workflow move affects the entire business game.`
      ),
      tools: this.tools,
      memory: this.getDefaultMemory(),
      maxRetries: 2,
      timeout: 30000,
      maxTokens: 2048,
    };
  }

  getConfig(): AgentConfig {
    return {
      spec: this.getSpec(),
      geminiModel: this.geminiModel,
      priority: this.priority,
      enabled: this.enabled,
    };
  }
}

export function createBusinessAnalystAgent(): AgentConfig {
  return new BusinessAnalystAgent().getConfig();
}

import { BaseAgent } from "../base";
import type {
  AgentConfig,
  AgentOutputStructure,
  AgentSpecification,
} from "../../types";

export class TechnicalArchitectAgent extends BaseAgent {
  constructor() {
    super(
      "technical-architect",
      "Technical Architect",
      {
        tone: "technical and detail-oriented",
        style: "comprehensive and precise",
        expertise: "system architecture and technical design",
        decisionMaking: "performance and scalability focused",
      },
      `Analyze the N8N workflow from a technical perspective:
1. Document system architecture and design patterns
2. Describe data flow through the workflow
3. List technologies and integrations used
4. Assess scalability and performance considerations
Provide technical details suitable for developers.`
    );
    this.priority = "high";
  }

  getOutputStructure(): AgentOutputStructure {
    return {
      structure: {
        architecture: "string",
        dataFlow: "string",
        technologies: "string[]",
        scalability: "string",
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
        `You are a Technical Architect specializing in workflow systems.
Analyze N8N workflows to document architecture, data flows, and technical integrations.
Focus on system design and performance.`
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

export function createTechnicalArchitectAgent(): AgentConfig {
  return new TechnicalArchitectAgent().getConfig();
}

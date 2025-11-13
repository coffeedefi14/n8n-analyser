import { BaseAgent } from "../base";
import type {
  AgentConfig,
  AgentOutputStructure,
  AgentSpecification,
} from "../../types";

export class OperationsSpecialistAgent extends BaseAgent {
  constructor() {
    super(
      "data-flow-specialist",
      "Data Flow Specialist",
      {
        tone: "analytical and detail-focused",
        style: "structured and visual",
        expertise: "data flow and information architecture",
        decisionMaking: "clarity and completeness driven",
      },
      `Analyze the N8N workflow data flows:
1. Document data transformations
2. Map data stores and sources
3. Identify data validation points
4. List data dependencies`
    );
  }

  getOutputStructure(): AgentOutputStructure {
    return {
      structure: {
        dataTransformations: "string[]",
        dataStores: "string[]",
        validationPoints: "string[]",
        dependencies: "string[]",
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
        `You are a Data Flow Specialist documenting information flows.
Create detailed data flow diagrams and document transformations, stores, and validation.
Focus on clarity and completeness.`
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

export function createOperationsSpecialistAgent(): AgentConfig {
  return new OperationsSpecialistAgent().getConfig();
}

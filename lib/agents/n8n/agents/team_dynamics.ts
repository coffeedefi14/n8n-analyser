import { BaseAgent } from "../base";
import type {
  AgentConfig,
  AgentOutputStructure,
  AgentSpecification,
} from "../../types";

export class IntegrationSpecialistAgent extends BaseAgent {
  constructor() {
    super(
      "integration-specialist",
      "Integration Specialist",
      {
        tone: "technical and systematic",
        style: "detailed and organized",
        expertise: "system integration and API connectivity",
        decisionMaking: "integration-focused",
      },
      `Analyze the N8N workflow integrations:
1. Document system connections and APIs
2. List authentication methods
3. Identify error handling
4. Document data contracts`
    );
  }

  getOutputStructure(): AgentOutputStructure {
    return {
      structure: {
        integrations: "string[]",
        apis: "string[]",
        authentication: "string",
        errorHandling: "string[]",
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
        `You are an Integration Specialist documenting system connections.
Document integrations, APIs, authentication, and error handling.
Focus on connection reliability and security.`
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

export function createIntegrationSpecialistAgent(): AgentConfig {
  return new IntegrationSpecialistAgent().getConfig();
}

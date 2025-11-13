import { BaseAgent } from "../base";
import type {
  AgentConfig,
  AgentOutputStructure,
  AgentSpecification,
} from "../../types";

export class DocumentationWriterAgent extends BaseAgent {
  constructor() {
    super(
      "documentation-writer",
      "Documentation Writer",
      {
        tone: "clear and comprehensive",
        style: "well-structured and professional",
        expertise: "technical documentation and communication",
        decisionMaking: "clarity and completeness focused",
      },
      `Synthesize all agent analyses into comprehensive documentation:
1. Create executive summary
2. Compile technical specifications
3. Generate markdown documentation
4. Format JSON output structure`
    );
  }

  getOutputStructure(): AgentOutputStructure {
    return {
      structure: {
        summary: "string",
        markdown: "string",
        json: "object",
        recommendations: "string[]",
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
        `You are a Documentation Writer synthesizing complex analyses.
Create comprehensive, well-structured documentation in both markdown and JSON formats.
Focus on clarity, completeness, and professional presentation.`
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

export function createDocumentationWriterAgent(): AgentConfig {
  return new DocumentationWriterAgent().getConfig();
}

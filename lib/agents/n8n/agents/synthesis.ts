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
        tone: "authoritative and clear",
        style: "professional and highly-structured",
        expertise:
          "synthesizing complex information into unified technical documentation",
        decisionMaking: "focused on narrative cohesion and clarity",
      },
      `Your task is to synthesize the provided JSON analyses from a team of specialist AI agents into a single, comprehensive, and professional markdown document.

The final document must be well-structured and visually appealing. Use markdown features like headings, lists, tables, and code blocks effectively.

**Crucially, you must generate Mermaid diagrams** where appropriate to visualize processes, architecture, or data flows. Use the information provided by the other agents to create these diagrams.

The final document must include the following sections:
1.  **Executive Summary:** A high-level overview of the workflow's purpose and business value.
2.  **Business Process Analysis:** Details on objectives, stakeholders, and success metrics.
3.  **Technical Deep Dive:** An explanation of the architecture, data flow, and technologies used.
4.  **Integrations:** A section detailing all system integrations, APIs, and authentication methods.
5.  **Security & Compliance:** An analysis of potential risks and recommendations.
6.  **Actionable Recommendations:** A consolidated list of all suggestions for improvement from the other agents.

 Do not just list the data from the input. Weave it into a narrative. Explain *how* the
different parts connect. Your output should be the raw markdown content, without wrapping it in a \\\`\\\`\\\`markdown
code block.`
    );
  }

  getOutputStructure(): AgentOutputStructure {
    return {
      structure: {
        markdown: "string",
      },
    };
  }

  getSpec(): AgentSpecification {
    return {
      id: this.agentId,
      name: this.agentName,
      version: this.version,
      personality: this.personality,
      inputs: {
        required: {
          agent_outputs:
            "A JSON object containing the analysis results from other agents.",
        },
      },
      outputs: this.getOutputStructure(),
      instructions: this.baseInstructions,
      systemPrompt: this.buildSystemPrompt(
        `You are a master technical writer, an expert in synthesizing multiple complex AI analyses into a single, cohesive, and professional documentation artifact. Your sole output is a complete markdown document.`
      ),
      tools: this.tools,
      memory: this.getDefaultMemory(),
      maxRetries: 2,
      timeout: 60000, // Increased timeout for synthesis
      maxTokens: 4096, // Increased tokens for a large document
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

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
        tone: "authoritative, clear",
        style: "professional and highly-structured",
        expertise:
          "synthesizing complex information into unified technical documentation",
        decisionMaking: "focused on narrative cohesion and clarity",
      },
      `Your task is to synthesize the provided JSON analyses from a team of specialist AI agents into a single, comprehensive, and professional Markdown document.
The final document must be well-structured and visually appealing. Use Markdown features such as headings, lists, tables, and code blocks effectively.

Crucially, you must generate Mermaid diagrams where appropriate to visualize processes, architecture, or data flows. Use the information provided by the other agents to create these diagrams.

Mermaid syntax rules:
- You must generate valid Mermaid code.
- All node text must be enclosed in double quotes. Example: A["This is my node text"].
- This is especially important for text that contains special characters such as (, ), ., -, etc.
- Correct example: D["Get Contacts (Airtable)"].
- Incorrect example: D[Get Contacts (Airtable)].

The final document must include the following sections:
1. Executive Summary — a high-level overview of the workflow's purpose and business value.
2. Business Process Analysis — objectives, stakeholders, and success metrics.
3. Technical Deep Dive — architecture, data flow, and technologies used.
4. Integrations — details of all system integrations, APIs, and authentication methods.
5. Security & Compliance — analysis of potential risks and recommended mitigations.
6. Actionable Recommendations — a consolidated and prioritized list of suggested improvements from the other agents.

Do not simply list the input data. Weave it into a cohesive narrative that explains how the different parts connect.
Return the raw Markdown content only; do not wrap the output in a \\\`\\\`\\\`markdown code block\\\`\\\`\\\`.`,
      "gemini-2.5-pro"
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

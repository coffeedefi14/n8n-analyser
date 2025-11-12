import type {
  AgentSpecification,
  AgentConfig,
  AgentPersonality,
  AgentIO,
  AgentOutputStructure,
  MemoryConfig,
  AgentTool,
  AgentPriority,
} from "../../types";

export abstract class BaseAgent {
  protected personality: AgentPersonality;
  protected baseInstructions: string;
  protected agentId: string;
  protected agentName: string;
  protected version: string = "1.0.0";
  protected tools: AgentTool[] = [];
  protected priority: AgentPriority = "normal";
  protected geminiModel: string = "gemini-2.0-flash";
  protected enabled: boolean = true;

  constructor(
    agentId: string,
    agentName: string,
    personality: AgentPersonality,
    baseInstructions: string
  ) {
    this.agentId = agentId;
    this.agentName = agentName;
    this.personality = personality;
    this.baseInstructions = baseInstructions;
  }

  protected buildSystemPrompt(basePrompt: string): string {
    return `${basePrompt}

Communication Style:
- Tone: ${this.personality.tone}
- Style: ${this.personality.style}
- Expertise Area: ${this.personality.expertise}
- Decision Making: ${this.personality.decisionMaking}`;
  }

  protected getDefaultMemory(): MemoryConfig {
    return {
      type: "short-term",
      maxItems: 50,
      ttl: 3600000, // 1 hour in ms
    };
  }

  protected getDefaultIO(): AgentIO {
    return {
      required: {
        workflow: "N8N workflow JSON object",
      },
    };
  }

  abstract getOutputStructure(): AgentOutputStructure;
  abstract getSpec(): AgentSpecification;
  abstract getConfig(): AgentConfig;
}

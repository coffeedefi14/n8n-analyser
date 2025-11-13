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
import { outputStructureToZodSchema } from "@/lib/agents/utils";
import { z } from "zod";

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

  // injected outputs (instance-level, take precedence)
  protected _injectedOutput?: AgentOutputStructure;

  constructor(
    agentId: string,
    agentName: string,
    personality: AgentPersonality,
    baseInstructions: string,
    geminiModel?: string,
    outputs?: AgentOutputStructure
  ) {
    this.agentId = agentId;
    this.agentName = agentName;
    this.personality = personality;
    this.baseInstructions = baseInstructions;
    if (geminiModel) {
      this.geminiModel = geminiModel;
    }

    if (outputs) {
      this._injectedOutput = outputs;

      // install instance-level wrapper that prefers injected output, otherwise
      // delegate to the subclass prototype implementation
      const protoGet = (
        Object.getPrototypeOf(this) as any
      ).getOutputStructure?.bind(this);
      this.getOutputStructure = () => {
        if (this._injectedOutput) return this._injectedOutput;
        if (protoGet) return protoGet();
        throw new Error(
          "No output structure provided and subclass does not implement getOutputStructure"
        );
      };
    }
  }

  protected buildSystemPrompt(basePrompt: string): string {
    return `${basePrompt}

<Agent Personality>:
- Tone: ${this.personality.tone}
- Style: ${this.personality.style}
- Expertise Area: ${this.personality.expertise}
- Decision Making: ${this.personality.decisionMaking}
</Agent Personality>`;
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

  protected getOutputSchema(): z.ZodSchema {
    return outputStructureToZodSchema(this.getOutputStructure().structure);
  }

  // keep as concrete method so instance wrapper can delegate to prototype safely
  getOutputStructure(): AgentOutputStructure {
    throw new Error(
      "Subclass must implement getOutputStructure or pass outputs"
    );
  }

  abstract getSpec(): AgentSpecification;
  abstract getConfig(): AgentConfig;
}

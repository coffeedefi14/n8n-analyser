import { BaseAgent } from "../base";
import type {
  AgentConfig,
  AgentOutputStructure,
  AgentSpecification,
} from "../../types";

export class SecurityAgent extends BaseAgent {
  constructor() {
    super(
      "security-agent",
      "Security Specialist",
      {
        tone: "cautious and security-focused",
        style: "thorough and risk-aware",
        expertise: "security and data protection",
        decisionMaking: "risk-mitigating",
      },
      `Analyze the N8N workflow for security vulnerabilities:
1. Identify potential security risks
2. Assess data protection measures
3. Check compliance requirements
4. Suggest mitigation strategies`
    );
    this.priority = "high";
  }

  getOutputStructure(): AgentOutputStructure {
    return {
      structure: {
        risks: "string[]",
        dataProtection: "string",
        compliance: "string[]",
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
        `You are a Security Specialist analyzing workflows for vulnerabilities.
Assess security risks, data protection, compliance, and provide mitigation strategies.
Focus on practical security measures.`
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

export function createSecurityAgentConfig(): AgentConfig {
  return new SecurityAgent().getConfig();
}

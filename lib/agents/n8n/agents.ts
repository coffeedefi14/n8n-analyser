import { BaseAgent } from "./base";
import type { AgentConfig, AgentOutputStructure, AgentSpecification } from "../types";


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
        `You are a Business Analyst specializing in workflow documentation.
Analyze workflows to identify business value, process flows, and stakeholder requirements.
Focus on clarity and business impact.`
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

export class DataFlowSpecialistAgent extends BaseAgent {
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

// Factory functions for backwards compatibility
export function createBusinessAnalystAgent(): AgentConfig {
  return new BusinessAnalystAgent().getConfig();
}

export function createTechnicalArchitectAgent(): AgentConfig {
  return new TechnicalArchitectAgent().getConfig();
}

export function createSecurityAgentConfig(): AgentConfig {
  return new SecurityAgent().getConfig();
}

export function createDataFlowSpecialistAgent(): AgentConfig {
  return new DataFlowSpecialistAgent().getConfig();
}

export function createIntegrationSpecialistAgent(): AgentConfig {
  return new IntegrationSpecialistAgent().getConfig();
}

export function createDocumentationWriterAgent(): AgentConfig {
  return new DocumentationWriterAgent().getConfig();
}

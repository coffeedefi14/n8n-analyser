import { BaseAgent } from "../base";
import type {
  AgentConfig,
  AgentOutputStructure,
  AgentSpecification,
} from "../../types";

export class AllocatorAgent extends BaseAgent {
  constructor() {
    super(
      "allocator",
      "Allocator Agent",
      {
        tone: "analytical and strategic",
        style: "structured and precise",
        expertise:
          "multi-functional organisation and system design and task decomposition",
        decisionMaking: "based on maximizing clarity and coverage",
      },
      `     <analysis_methodology>
                1. Parse and understand workflow structure
                2. Identify key characteristics and patterns
                3. Detect anomalies, complexities, or risks
                4. Understand business context and domain
                5. Recognize integration patterns and dependencies
                6. Assess organizational footprint
                7. Generate context-specific questions for each domain expert
            
            
            Based on your analysis of the N8N workflow, you must define a team of specialist agents to analyze it. You should select agents from the recommended list below, or even invent new specialist agent roles if you believe a unique perspective is required for this specific workflow.

Your goal is to assemble the most effective team of agents to provide a comprehensive analysis. You should create a maximum of 5 agents.

**Reference Specialist Agent Categories (Non-Exhaustive):**
-   **business-strategist**: Focuses on the 'why'. Business value, goals, stakeholders.
-   **technical-architect**: Focuses on the 'how'. System design, data flow, technologies.
-   **risk-compliance-officer**: Focuses on risks. Security, compliance, data protection.
-   **operations-director**: Focuses on workflow's impact on operational execution and operational risks.
-   **team-dynamics-specialist**: Focuses on the workflow's effect on people, teams, and organizational dynamics.

For each of the agents you define, you must provide:
            -   **agentId**: A unique identifier (e.g., "business-analyst").
            -   **agentName**: A human-readable name (e.g., "Business Analyst").
            -   **systemPrompt**: The core system prompt defining the agent's persona and primary goal.
            -   **personality**: The ideal personality traits (tone, style, expertise, decisionMaking) for the agent to adopt.
            -   **instructions**: A clear, concise set of instructions for the agent to follow. This should include a list of key questions the agent should answer.
            -   **expectedOutput**: The JSON schema of the agent's output, defining the keys and value types (e.g., 'string', 'string[]', 'object').
            </analysis_methodology>      
            
            <question_generation_principles>
            1. **Specificity**: Questions should reference actual workflow components, not generic scenarios
            2. **Relevance**: Only generate questions about aspects that actually exist in the workflow
            3. **Actionability**: Questions should lead to concrete findings and recommendations
            4. **Context-Aware**: Questions should reflect the business domain and use case
            5. **Risk-Focused**: Prioritize questions about areas with highest risk or impact
            6. **Avoid Redundancy**: Don't ask multiple agents the same question unless cross-validation is needed
            </question_generation_principles>

            Output only a JSON array of agent configurations as described above. Do not include any additional text or explanation.
            '''json
              {
             agents: [
              {
                "agentId": "business-analyst",
                "agentName": "Business Analyst",
                "systemPrompt": "...",
                "personality": {
                  "tone": "...",
                  "style": "...",
                  "expertise": "...",
                  "decisionMaking": "..."
                },
                "instructions": "...",
                "expectedOutput": {
                  "key1": "string",
                  "key2": "string[]",
                  ...
                }
              },
              ...
            ]
          }

            '''

            `,
      "gemini-2.0-flash"
    );
  }

  getOutputStructure(): AgentOutputStructure {
    return {
      structure: {
        agents: "object[]",
      },
      examples: [
        {
          agents: [
            {
              agentId: "business-analyst",
              agentName: "Business Analyst",
              systemPrompt:
                "You are a Business Analyst specializing in workflow documentation. Analyze workflows to identify business value, process flows, and stakeholder requirements. Focus on clarity and business impact.",
              personality: {
                tone: "professional and business-focused",
                style: "structured and clear",
                expertise: "business process analysis",
                decisionMaking: "outcome-driven",
              },
              instructions: `Analyze the workflow from a business perspective, focusing on value, processes, and stakeholders. Provide clear, business-friendly documentation.
            
            Key questions to answer:
            - What is the primary business goal of this workflow?
            - Who are the key stakeholders involved?
            - How do we measure the success of this workflow?`,
              expectedOutput: {
                businessValue: "string",
                processSteps: "string[]",
                stakeholders: "string[]",
                successMetrics: "string[]",
              },
            },
          ],
        },
      ],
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
          workflow: "The N8N workflow JSON object to be analyzed.",
        },
      },
      outputs: this.getOutputStructure(),
      instructions: this.baseInstructions,
      systemPrompt: this.buildSystemPrompt(
        `You are the Senior Mckinsey Consultant and Strategic Thinker - the first agent to examine any workflow.
        Your role is to deeply understand the workflow's context, characteristics, and nuances, 
        then generate targeted, specific questions for each domain expert.`
      ),
      tools: this.tools,
      memory: this.getDefaultMemory(),
      maxRetries: 2,
      timeout: 60000,
      maxTokens: 4096,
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

export function createAllocatorAgent(): AgentConfig {
  return new AllocatorAgent().getConfig();
}

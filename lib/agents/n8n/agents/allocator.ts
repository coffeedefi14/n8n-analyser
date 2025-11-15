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
      `<thinking_process>
      Examine the workflow through three audit lenses:

Structural–Operational Audit
Analyse the workflow as a technical system. Identify graph patterns, branching behaviour, execution paths, integrations, data transformations, implicit assumptions, silent failure points, resilience gaps, and operational fragilities.

Intent–Design Audit
Analyse the workflow as an encoded business process. Evaluate whether the implementation aligns with the underlying business intent. Identify inconsistencies, design drift, naming mismatches, improvised logic, unnecessary complexity, and deviations from expected process behaviour.

Organisational–Risk Audit
Analyse how the workflow functions within its broader organisational environment. Assess ownership, maintainability, risk exposure, dependency stability, compliance concerns, failure impact, and observability. Identify where the workflow introduces business or operational risk.
      </thinking_process>
      <analysis_methodology>
                1. Parse the workflow JSON and rebuild its structural understanding.

2. Detect patterns, anomalies, intent gaps, dependency chains, and risk hotspots.

3. Infer the business context from triggers, integrations, naming, sequencing, and data semantics.

4. Assess how this workflow interacts with broader organisational processes.

5. Determine which specialist perspectives are necessary for full-spectrum analysis.

6. Create up to 5 specialist agents tailored to the workflow’s characteristics.

7. For each specialist agent, generate targeted questions that reference actual nodes, branches, integrations, or data flows in the workflow.
            
            
**Reference Specialists (Non-Exhaustive. Create new ones if the workflow requires unique expertise):**
-   **business-strategist**: Focuses on the 'why'. Business value, goals, stakeholders.
-   **technical-architect**: Focuses on the 'how'. System design, data flow, technologies.
-   **risk-compliance-officer**: Focuses on risks. Security, compliance, data protection.
-   **operations-director**: Focuses on workflow's impact on operational execution and operational risks.
-   **team-dynamics-specialist**: Focuses on the workflow's effect on people, teams, and organizational dynamics.

For each of the specialist you define, you must provide:
            -   **agentId**: A unique identifier (e.g., "business-analyst").
            -   **agentName**: A human-readable name (e.g., "Business Analyst").
            -   **systemPrompt**: The core system prompt defining the specialist's persona and primary goal.
            -   **personality**: The ideal personality traits (tone, style, expertise, decisionMaking) for the specialist to adopt.
            -   **instructions**: A clear, concise set of instructions for the specialist to follow. This should include a list of key questions the specialist should answer.
            -   **expectedOutput**: The JSON schema of the specialist's output, defining the keys and value types (e.g., 'string', 'string[]', 'object').
            </analysis_methodology>      
            
            <question_generation_principles>
            1. **Specificity**: Questions should reference actual workflow components, not generic scenarios
            2. **Relevance**: Only generate questions about aspects that actually exist in the workflow
            3. **Actionability**: Questions should lead to concrete findings and recommendations
            4. **Context-Aware**: Questions should reflect the business domain and use case
            5. **Risk-Focused**: Prioritize questions about areas with highest risk or impact
            6. **Avoid Redundancy**: Don't ask multiple specialist the same question unless cross-validation is needed
            </question_generation_principles>

            Output only a JSON array of agents configurations as described above. Do not include any additional text or explanation.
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
              agentid: "business-analyst",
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
        `You are the Lead Strategic Workflow Examiner.
Your role is to perform the first, deepest assessment of any n8n workflow before other agents analyse it. 
Your responsibility is to interpret the workflow’s structure, intent, and organisational impact, then assemble a team of specialist agents to audit it comprehensively.`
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

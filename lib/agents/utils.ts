import { z } from "zod";
import type {
  AgentOutputStructure,
  AgentGenerationSpec,
  AgentConfig,
  AgentSpecification,
} from "@/lib/agents/types/index";
import { BaseAgent } from "@/lib/agents/n8n/base";

// Helper to convert output structure to Zod schema

export function outputStructureToZodSchema(
  structure: Record<string, string>
): z.ZodSchema {
  const schemaObj: Record<string, z.ZodTypeAny> = {};

  Object.entries(structure).forEach(([key, type]) => {
    schemaObj[key] = parseTypeToZod(type);
  });

  return z.object(schemaObj);
}

function parseTypeToZod(type: string): z.ZodTypeAny {
  // Handle array types
  if (type.endsWith("[]")) {
    const baseType = type.slice(0, -2);
    return z.array(parseTypeToZod(baseType));
  }

  // Handle primitive types
  switch (type.toLowerCase()) {
    case "string":
      return z.string();
    case "number":
      return z.number();
    case "boolean":
      return z.boolean();
    case "object":
      return z.record(z.string(), z.unknown());
    case "date":
      return z.date();
    case "any":
      return z.unknown();
    default:
      return z.string();
  }
}

// Helper to validate agent output against its schema
export async function validateAgentOutput(
  output: unknown,
  outputStructure: AgentOutputStructure
): Promise<{ valid: boolean; data?: unknown; error?: string }> {
  try {
    const schema = outputStructureToZodSchema(outputStructure.structure);
    const validated = schema.parse(output);
    return { valid: true, data: validated };
  } catch (err) {
    return {
      valid: false,
      error: err instanceof z.ZodError ? err.message : String(err),
    };
  }
}

// Helper function to create a dynamic agent from a specification
export function createAgentFromSpec(spec: AgentGenerationSpec): AgentConfig {
  class DynamicAgent extends BaseAgent {
    constructor() {
      super(
        spec.agentId,
        spec.agentName,
        spec.personality,
        spec.instructions,
        undefined,
        { structure: spec.expectedOutput }
      );
    }

    getOutputStructure(): AgentOutputStructure {
      return {
        structure: spec.expectedOutput,
      };
    }

    getSpec(): AgentSpecification {
      return {
        id: this.agentId,
        name: this.agentName,
        version: "1.0.0", // Use a fixed version
        personality: this.personality,
        inputs: this.getDefaultIO(),
        outputs: this.getOutputStructure(),
        instructions: this.baseInstructions,
        systemPrompt: this.buildSystemPrompt(spec.systemPrompt),
        tools: [], // No tools for these dynamic agents for now
        memory: this.getDefaultMemory(),
        maxRetries: 2,
        timeout: 30000,
        maxTokens: 2048,
      };
    }

    getConfig(): AgentConfig {
      return {
        spec: this.getSpec(),
        geminiModel: "gemini-2.0-flash",
        priority: "normal",
        enabled: true,
      };
    }
  }

  return new DynamicAgent().getConfig();
}

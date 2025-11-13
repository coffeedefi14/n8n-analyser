import type { z } from "zod";

export type MessageType =
  | "request"
  | "response"
  | "error"
  | "task"
  | "status"
  | "notification";
export type AgentMemoryType = "short-term" | "long-term" | "shared";
export type TaskStatus = "pending" | "running" | "completed" | "failed";
export type MessageStatus = "pending" | "delivered" | "failed";
export type AgentPriority = "low" | "normal" | "high";

export interface AgentPersonality {
  tone: string;
  style: string;
  expertise: string;
  decisionMaking: string;
}

export interface Message {
  id: string;
  fromAgent: string;
  toAgent: string;
  type: MessageType;
  payload: unknown;
  metadata: MessageMetadata;
  status: MessageStatus;
}

export interface MessageMetadata {
  timestamp: number;
  priority: AgentPriority;
  correlationId: string;
  retryCount: number;
}

export interface AgentIO {
  required: Record<string, string>;
  optional?: Record<string, string>;
}

export interface AgentOutputStructure {
  structure: Record<string, string>;
  examples?: unknown[];
}

export interface AgentTool {
  name: string;
  description: string;
  schema: z.ZodSchema;
  execute: (input: unknown) => Promise<unknown>;
}

export interface MemoryConfig {
  type: AgentMemoryType;
  maxItems: number;
  ttl?: number; // milliseconds
}

export interface AgentSpecification {
  id: string;
  name: string;
  version: string;
  personality: AgentPersonality;
  inputs: AgentIO;
  outputs: AgentOutputStructure;
  instructions: string;
  systemPrompt: string;
  tools: AgentTool[];
  memory: MemoryConfig;
  maxRetries: number;
  timeout: number; // milliseconds
  maxTokens: number;
}

export interface AgentConfig {
  spec: AgentSpecification;
  geminiModel: string;
  priority: AgentPriority;
  enabled: boolean;
}

// Define the structure of the agent specification that the AllocatorAgent will generate
export interface AgentGenerationSpec {
  agentId: string;
  agentName: string;
  systemPrompt: string;
  personality: AgentPersonality;
  instructions: string;
  expectedOutput: Record<string, string>;
}

export interface Task {
  id: string;
  agentId: string;
  input: unknown;
  status: TaskStatus;
  result?: unknown;
  error?: Error;
  timestamps: TaskTimestamps;
  retryCount: number;
  maxRetries: number;
}

export interface TaskTimestamps {
  createdAt: number;
  startedAt?: number;
  completedAt?: number;
}

export interface PipelineMetrics {
  totalDuration: number;
  taskCount: number;
  successCount: number;
  failureCount: number;
  averageTaskDuration: number;
  phaseMetrics: Record<string, PhaseMetric>;
}

export interface PhaseMetric {
  duration: number;
  agents: string[];
  taskCount: number;
  successCount: number;
}

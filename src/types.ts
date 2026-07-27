/**
 * Active navigation view identifiers for the Synchrony Platform layout.
 * Controls which major module is rendered in the main application viewport.
 */
export type ActiveView = 'overview' | 'gateway' | 'harness' | 'matrix' | 'sandbox' | 'about';

/**
 * Health check status response returned by the backend LLM Gateway health endpoint (/api/health).
 */
export interface GatewayStatus {
  /** Operational status flag (e.g., "operational") */
  status: string;
  /** Service identifier (e.g., "Synchrony-Enterprise-LLM-Gateway") */
  service: string;
  /** Gateway deployment semantic version */
  version: string;
  /** Environment mode (e.g., "ENTERPRISE_PROD_PROXY") */
  mode: string;
  /** Indicates whether a valid Gemini API key is configured on the server */
  has_api_key: boolean;
  /** List of active security guardrails enforced by the gateway */
  active_guardrails: string[];
  /** Count of connected Model Context Protocol (MCP) server endpoints */
  registered_mcp_servers: number;
  /** Count of registered custom enterprise agent skills */
  registered_skills: number;
}

/**
 * Granular telemetry log entry generated during agent execution through the Gateway and Harness.
 */
export interface ExecutionLog {
  /** ISO timestamp string when log event was created */
  timestamp: string;
  /** Latency duration in milliseconds for this execution step */
  latency_ms: number;
  /** Execution pipeline stage identifier (e.g., "GATEWAY_INGRESS", "HARNESS_EXEC") */
  stage: string;
  /** Human-readable event title or summary */
  title: string;
  /** Key-value metadata payloads associated with the event */
  details: Record<string, any>;
  /** Status level for telemetry categorization */
  status: 'SUCCESS' | 'WARNING' | 'INFO' | 'BLOCKED';
}

/**
 * Record of a single Model Context Protocol (MCP) or Skill tool call executed by the agent runtime.
 */
export interface ToolExecution {
  /** Name of the tool invoked (e.g., "check_plcc_credit_score") */
  toolName: string;
  /** Key-value object containing input arguments passed to the tool */
  input: Record<string, any>;
  /** Key-value object containing JSON output returned from the tool */
  output: Record<string, any>;
}

/**
 * Full execution payload returned by the live agent harness execution endpoint (/api/agent/execute).
 */
export interface HarnessExecutionResult {
  /** Overall execution success status */
  success: boolean;
  /** Unique execution correlation ID generated for audit tracing */
  executionId: string;
  /** Mode utilized during execution (e.g., "LIVE_GEMINI_AI" or "SIMULATED_HARNESS") */
  modeUsed: string;
  /** Final response text produced by the AI model/agent */
  finalOutput: string;
  /** List of tool calls executed during the task loop */
  toolExecutions: ToolExecution[];
  /** Complete sequence of telemetry logs for compliance audit */
  logs: ExecutionLog[];
  /** Total wall-clock time elapsed in milliseconds */
  totalLatencyMs: number;
  /** Summary of compliance audit metrics */
  auditSummary: {
    /** PII redaction evaluation result (e.g., "CLEAN - No PII detected") */
    pIIStatus: string;
    /** Number of enterprise security guardrails verified during execution */
    guardrailsPassed: number;
    /** Total tokens consumed across prompt and model generation */
    tokensUsed: number;
    /** Calculated financial cost in USD for the API execution */
    estimatedCostUsd: number;
  };
}

/**
 * Architectural comparison concept entry used in the MCP Matrix view.
 * Analyzes architectural differences between MCP, Skills, Prompts, and Instructions.
 */
export interface ComparisonConcept {
  /** Unique concept identifier */
  id: 'mcp' | 'skills' | 'prompts' | 'instructions';
  /** Short concept display title */
  name: string;
  /** Full architectural descriptive title */
  title: string;
  /** Classification category */
  category: string;
  /** Technical definition */
  definition: string;
  /** Scope and lifetime lifecycle analysis */
  scopeAndLifetime: string;
  /** Practical usage guidelines */
  whenToUse: string;
  /** Synchrony / FinTech specific enterprise use case */
  fintechExample: string;
  /** Concrete code snippet illustrating implementation */
  codeSnippet: string;
  /** List of architectural advantages */
  pros: string[];
  /** List of trade-offs or constraints */
  cons: string[];
}

/**
 * Pre-configured Synchrony FinTech agent profile preset for the live playground.
 */
export interface AgentPreset {
  /** Preset unique identifier string */
  id: string;
  /** Preset display name */
  name: string;
  /** Financial domain role title */
  role: string;
  /** High-level preset functional description */
  description: string;
  /** System instruction prompt guiding agent behavior and compliance */
  systemInstruction: string;
  /** List of skill capability identifiers enabled for this preset */
  customSkills: string[];
  /** List of MCP server tools attached to this preset */
  mcpServers: string[];
  /** Ready-to-use sample prompt triggers for quick evaluation */
  samplePrompts: string[];
  /** Financial risk guardrail limits and policies */
  guardrails: {
    /** Maximum dollar value per automated transaction */
    maxTransactionLimit: number;
    /** Dollar threshold triggering compulsory biometric MFA check */
    requireBiometricMFAAbove: number;
    /** Whether real-time PII redaction is enforced */
    piiRedaction: boolean;
    /** Whether prompt injection shield is active */
    promptInjectionShield: boolean;
  };
}


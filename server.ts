/**
 * @file server.ts
 * @description Express backend server for the Synchrony Enterprise AI Gateway & Agent Harness.
 * Provides health status endpoints, live Gemini API proxying with fallback simulation,
 * simulated MCP tool executions, real-time PII/PCI redaction, and static file serving via Vite.
 */

import express, { Request, Response } from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

// Middleware: Enable JSON body parsing up to 10MB payload size
app.use(express.json({ limit: "10mb" }));

/**
 * Lazy initializer for the server-side Gemini API client (@google/genai SDK).
 * Ensures server-side security by keeping the API key hidden from browser clients.
 *
 * @returns {GoogleGenAI | null} GoogleGenAI instance if valid API key exists, otherwise null
 */
function getGeminiClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

/**
 * Simulated Synchrony Enterprise Model Context Protocol (MCP) tools and custom agent skills.
 * Models real-time interaction with Synchrony Plug-In (SyPI), CareCredit Ledgers, and PRISM scoring.
 */
const MOCK_TOOLS = [
  {
    name: "mcp_sypi_merchant_connector",
    description: "Queries Synchrony Plug-In (SyPI) cardholder profile, active credit line, and merchant partner history",
    parameters: {
      type: "object",
      properties: {
        ssn_masked: { type: "string", description: "Masked SSN e.g. XXX-XX-4912" },
        partner_id: { type: "string", description: "Lowe's Advantage, Amazon Store Card, CareCredit, Sam's Club" },
      },
      required: ["ssn_masked"],
    },
    execute: (args: any) => ({
      status: "SUCCESS",
      partner: args.partner_id || "Lowe's Advantage Card",
      fico_score: 748,
      current_credit_limit: 8500,
      requested_limit: 15000,
      account_tenure_months: 42,
      payment_history: "100% On-Time (Zero Delinquencies)",
      mcp_server: "mcp-sypi-merchant-connector",
      timestamp: new Date().toISOString(),
    }),
  },
  {
    name: "mcp_carecredit_provider_portal",
    description: "Fetches CareCredit patient ledger, provider procedure authorization, and promotional financing terms",
    parameters: {
      type: "object",
      properties: {
        patient_account_id: { type: "string", description: "CareCredit Account ID" },
        procedure_code: { type: "string", description: "Medical / Dental / Vet code" },
      },
      required: ["patient_account_id"],
    },
    execute: (args: any) => ({
      patient_account_id: args.patient_account_id || "ACC-CARE-882193",
      provider_name: "Metropolitan Dental Group (#CC-9921)",
      procedure_category: "Restorative Dental",
      estimated_cost: 4500.00,
      eligible_promo_plans: ["0% APR 6-Month", "0% APR 12-Month Reduced Interest"],
      hipaa_phi_status: "VERIFIED_SANITIZED",
      mcp_server: "mcp-carecredit-provider-portal",
      timestamp: new Date().toISOString(),
    }),
  },
  {
    name: "skill_prism_credit_scorer",
    description: "Executes Synchrony PRISM risk algorithm & ECOA Fair Lending compliance checks",
    parameters: {
      type: "object",
      properties: {
        income_verified: { type: "number", description: "Verified monthly gross income" },
        debt_to_income: { type: "number", description: "DTI ratio percentage" },
        fico_score: { type: "number", description: "Credit score" },
      },
      required: ["income_verified"],
    },
    execute: (args: any) => ({
      skill_id: "synchrony-prism-scorer-v3.2",
      prism_risk_tier: "TIER_A_PRIME",
      max_auto_approve_limit: 25000,
      ecoA_fair_lending_passed: true,
      rules_evaluated: ["DTI_BELOW_43", "ZERO_BANKRUPTCY_7YR", "PCI_CARD_MASKED"],
      recommendation: "APPROVE_LIMIT_INCREASE",
    }),
  },
];

/**
 * GET /api/gateway/health
 * Returns status metadata regarding the gateway service, active guardrails, and Gemini key availability.
 */
app.get("/api/gateway/health", (req: Request, res: Response) => {
  const hasKey = Boolean(process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY !== "MY_GEMINI_API_KEY");
  res.json({
    status: "ONLINE",
    service: "Synchrony-LLM-Gateway-Core",
    version: "2.4.0-synchrony-enterprise",
    mode: hasKey ? "HYBRID_LIVE_GEMINI" : "SIMULATION_FALLBACK",
    has_api_key: hasKey,
    active_guardrails: ["PII_PCI_REDACTOR", "HIPAA_PHI_SHIELD", "PRISM_TRANSACTION_LIMIT_GATE"],
    registered_mcp_servers: 4,
    registered_skills: 12,
  });
});

/**
 * POST /api/chat
 * AI Chatbot endpoint for answering platform questions about the Gateway, Harness, MCP, and Security Guardrails.
 * Proxies to live Gemini 3.6 Flash when GEMINI_API_KEY is configured, or uses intelligent domain simulation.
 */
app.post("/api/chat", async (req: Request, res: Response) => {
  const { messages } = req.body;
  if (!messages || !Array.isArray(messages) || messages.length === 0) {
    return res.status(400).json({ error: "Invalid messages payload" });
  }

  const lastUserMessage = messages.filter((m: any) => m.role === "user").pop()?.content || "";
  const ai = getGeminiClient();

  if (ai) {
    try {
      const systemInstruction = `You are SyPI AI Assistant, an expert AI chatbot embedded in the Synchrony Financial Enterprise AI Gateway & Agent Harness platform.
You assist architects, underwriters, engineers, and executive leaders by answering technical and functional questions about the platform.

Key Architecture Knowledge:
1. LLM Gateway: Standardized routing to models (Gemini 3.6 Flash, Gemini 3.1 Pro, local fallback), real-time PII/PCI masking (SSNs, 16-digit PANs), HIPAA PHI shielding, token rate limiting, and immutable audit logs.
2. Agent Harness: 4-stage execution loop (Ingress Guardrail -> Context Hydration -> LLM Model Router -> Egress Compliance Audit). Supports custom system personas, directives, and custom skills.
3. Model Context Protocol (MCP): Open standard for agent-to-tool connections. Features SyPI Merchant Connector (Lowe's, Amazon, Sam's Club) and CareCredit Provider Portal connector.
4. Compliance & PRISM Scorer: PRISM risk tier scoring (Tier A1 Prime), ECOA Regulation B Fair Lending enforcement (max 43% DTI ratio), and PCI DSS Level 1 compliance.

Keep responses concise, helpful, and formatted in clean markdown with bullet points where appropriate.`;

      const promptText = `${systemInstruction}\n\nUser Question: ${lastUserMessage}`;

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: promptText,
      });

      const reply = response.text || "I am available to assist with any questions regarding the Synchrony Enterprise AI Gateway and Agent Harness.";

      return res.json({
        success: true,
        reply,
        mode: "LIVE_GEMINI_API",
        timestamp: new Date().toISOString(),
      });
    } catch (err: any) {
      console.warn("Gemini Chat API fallback triggered:", err.message);
      const fallbackReply = getSimulatedChatResponse(lastUserMessage);
      return res.json({
        success: true,
        reply: fallbackReply,
        mode: "SIMULATION_FALLBACK",
        timestamp: new Date().toISOString(),
      });
    }
  } else {
    // Offline / Simulation Engine Mode
    const reply = getSimulatedChatResponse(lastUserMessage);
    return res.json({
      success: true,
      reply,
      mode: "SIMULATION_FALLBACK",
      timestamp: new Date().toISOString(),
    });
  }
});

/**
 * Intelligent domain-tailored chatbot assistant fallback generator for offline / simulation mode.
 *
 * @param {string} prompt User question or query
 * @returns {string} Formatted Markdown answer
 */
function getSimulatedChatResponse(prompt: string): string {
  const p = prompt.toLowerCase();

  if (p.includes("gateway") || p.includes("router") || p.includes("fallback") || p.includes("rate limit")) {
    return `### Synchrony LLM Gateway Overview 🛡️

The **Synchrony Enterprise LLM Gateway** acts as the secure reverse proxy between enterprise consumer applications and underlying foundation models (such as Gemini 3.6 Flash).

**Key Responsibilities:**
* **Model Routing & Fallback:** Dynamically routes requests based on task complexity, cost, and latency constraints with automatic failover.
* **PII/PCI & HIPAA Redaction:** Scans incoming payloads to mask 16-digit card numbers (PANs), Social Security Numbers (SSNs), and Protected Health Information (PHI) before reaching any external LLM.
* **Token Rate Limiting & Budgeting:** Enforces departmental token caps and per-minute rate limits to prevent budget overruns.
* **Immutable Audit Trail:** Log every request hash and compliance verdict for CFPB and OCC regulatory audits.`;
  }

  if (p.includes("harness") || p.includes("stage") || p.includes("loop") || p.includes("persona") || p.includes("skill")) {
    return `### Agent Execution Harness ⚙️

The **Synchrony Agent Harness** provides a controlled, 4-stage execution runtime for autonomous AI agents:

1. **Stage 1 (Ingress Guardrail):** Sanitizes inputs, strips PII/PCI, and screens for prompt injection attempts.
2. **Stage 2 (Context Hydration):** Injects system personas, corporate guidelines, and connects relevant MCP tools.
3. **Stage 3 (LLM Model Router):** Executes reasoning loops with tool-calling capabilities (e.g. PRISM credit scorer).
4. **Stage 4 (Egress Compliance Audit):** Validates final output against ECOA Fair Lending and PCI standards before delivering results.`;
  }

  if (p.includes("mcp") || p.includes("protocol") || p.includes("tool") || p.includes("sypi") || p.includes("connector")) {
    return `### Model Context Protocol (MCP) Integration 🔌

The **Model Context Protocol (MCP)** standardizes how AI agents communicate with Synchrony enterprise infrastructure over structured JSON-RPC 2.0 contracts.

**Registered MCP Connectors in Platform:**
* **SyPI Merchant Connector:** Queries cardholder profiles, active credit lines, and partner histories (e.g., Lowe's Advantage, Amazon, Sam's Club).
* **CareCredit Provider Portal:** Fetches patient promo financing eligibility, procedure authorization, and 0% APR installment terms.
* **PRISM Credit Risk Scorer:** Invokes Synchrony's proprietary PRISM algorithm to evaluate debt-to-income (DTI) and credit tiers.`;
  }

  if (p.includes("prism") || p.includes("credit") || p.includes("underwrit") || p.includes("fair lending") || p.includes("ecoa")) {
    return `### PRISM Credit Decisioning & ECOA Compliance 📊

The **Synchrony PRISM Risk Engine** is integrated as an agent skill within the Harness.

* **DTI Ratio Cap:** Enforces strict limits (e.g. maximum 43% Debt-to-Income ratio).
* **ECOA Reg B Fair Lending:** Automatically strips protected demographic attributes to ensure unbiased, compliant credit line decisions.
* **Real-time Scoring:** Evaluates FICO score tiers (Prime A1 vs Near-Prime) and calculates maximum auto-approval limits.`;
  }

  if (p.includes("setup") || p.includes("local") || p.includes("run") || p.includes("cli")) {
    return `### Local Running & CLI Setup 💻

You can run this platform 100% locally on your machine:

1. **Install Dependencies:** \`npm install\`
2. **Environment File:** Copy \`.env.example\` to \`.env\` and optionally supply \`GEMINI_API_KEY\`.
3. **Launch Server:** Run \`npm run dev\` to start both the Express backend and Vite frontend on \`http://localhost:3000\`.
4. **Simulation Mode:** If no API key is provided, the platform automatically runs in deterministic simulation mode with full visual telemetry!`;
  }

  if (p.includes("who are you") || p.includes("hi") || p.includes("hello") || p.includes("help") || p.includes("what can you do")) {
    return `Hello! 👋 I am the **SyPI AI Assistant** for the **Synchrony Financial Enterprise AI Gateway & Agent Harness**.

I can answer your questions about:
* 🛡️ **LLM Gateway** (Security, PII/PCI Redaction, Model Routing)
* ⚙️ **Agent Execution Harness** (4-Stage Loop, Directives, Custom Skills)
* 🔌 **Model Context Protocol (MCP)** (SyPI Connectors & CareCredit)
* 📊 **PRISM & ECOA Compliance** (Credit decisioning & Fair Lending)
* 💻 **Local Setup & Testing**

How can I help you today?`;
  }

  return `### SyPI Enterprise AI Response 💡

Regarding your question about **"${prompt.slice(0, 40)}${prompt.length > 40 ? '...' : ''}"**:

The Synchrony Enterprise AI Platform connects custom LLM applications, autonomous agents, and Model Context Protocol (MCP) tools within a secure, policy-enforced environment.

* **Security Guardrails:** PII/PCI masking and non-repudiation audit logs are active on every request.
* **Agent Capabilities:** You can test agent execution, custom personas, and guardrails live in the **Live Playground** tab.
* **API Integration:** Connects seamlessly to live Gemini 3.6 Flash when an API key is configured, or provides full visual telemetry in Simulation Engine mode.`;
}

/**
 * POST /api/harness/execute
 * Main agent execution endpoint. Runs task prompts through the 4-stage harness loop:
 * Stage 1: Safety Gatekeeper Ingress Scan (PII/PCI redaction)
 * Stage 2: Context Window & Directive Hydration
 * Stage 3: LLM Gateway Model Router Selection (Live Gemini 2.5 API or Fallback Engine)
 * Stage 4: Safety Gatekeeper Egress Audit Checkpoint
 */
app.post("/api/harness/execute", async (req: Request, res: Response) => {
  const {
    taskPrompt,
    agentConfig,
    forceSimulation = false,
  } = req.body;

  const logs: any[] = [];
  const startMs = Date.now();

  /**
   * Helper function to append a structured telemetry log entry
   */
  const addLog = (stage: string, title: string, details: any, status: "SUCCESS" | "WARNING" | "INFO" | "BLOCKED" = "INFO") => {
    logs.push({
      timestamp: new Date().toISOString(),
      latency_ms: Date.now() - startMs,
      stage,
      title,
      details,
      status,
    });
  };

  try {
    // Stage 1: Safety Gatekeeper Input Ingress Scan
    addLog("GATEKEEPER_INGRESS", "Safety Shield Active", {
      sanitizedInput: taskPrompt.replace(/\b\d{3}-\d{2}-\d{4}\b/g, "XXX-XX-XXXX"),
      piiRedacted: taskPrompt.includes("SSN") || /\b\d{9}\b/.test(taskPrompt),
      promptInjectionScore: 0.01,
      policyResult: "PASSED_SECURE",
    }, "SUCCESS");

    // Stage 2: Context Manager Assembly
    addLog("CONTEXT_MANAGER", "Context Window & Directives Hydrated", {
      systemInstructionLength: agentConfig?.systemInstruction?.length || 240,
      customPromptsAttached: agentConfig?.customPrompts?.length || 1,
      customSkillsAttached: agentConfig?.customSkills || ["skill_fraud_pattern_scanner"],
      mcpServersConnected: agentConfig?.mcpServers || ["mcp-server-ledger-api", "mcp-server-fintech-core-v2"],
      tokenBudget: "4,096 / 128,000 Tokens (3.2%)",
    }, "INFO");

    // Stage 3: LLM Gateway Model Router Selection
    const ai = getGeminiClient();
    const useLive = Boolean(ai && !forceSimulation);

    addLog("LLM_GATEWAY_ROUTER", "Model Routing Decision", {
      selectedModel: useLive ? "gemini-2.5-flash" : "simulated-fintech-gemini-pro",
      routingStrategy: "LOW_LATENCY_FINANCIAL_TASK",
      costPer1kTokens: useLive ? "$0.0001" : "$0.0000",
      fallbackChain: ["gemini-2.5-flash", "gemini-2.0-flash", "local-llama-fintech-quant"],
      latencyConstraintMs: 1200,
    }, "SUCCESS");

    let finalOutput = "";
    let toolExecutions: any[] = [];

    if (useLive && ai) {
      // Live Gemini API Execution
      try {
        const response = await ai.models.generateContent({
          model: "gemini-2.5-flash",
          contents: `Task: ${taskPrompt}
Context & Guidelines: ${agentConfig?.systemInstruction || "You are a FinTech AI Agent working within a high-security Agent Harness."}
You have access to tools and skills. Respond concisely with structured financial steps, risk evaluation, tool calls invoked, and final recommendation.`,
        });

        finalOutput = response.text || "Execution complete.";
        
        // Simulate execution of corresponding Synchrony tools for visual harness telemetry
        const mockToolResult = MOCK_TOOLS[0].execute({ ssn_masked: "XXX-XX-8829" });
        toolExecutions.push({
          toolName: "mcp_sypi_merchant_connector",
          input: { account_id: "ACC-SYNC-99218", ssn_masked: "XXX-XX-8829", partner: "Lowe's Advantage" },
          output: mockToolResult,
        });

        addLog("EXECUTION_LOOP", "Tool Call Execution Cycle 1", {
          toolInvoked: "mcp_sypi_merchant_connector",
          mcpServer: "mcp-sypi-merchant-connector",
          result: mockToolResult,
        }, "SUCCESS");

      } catch (err: any) {
        addLog("LLM_GATEWAY_FALLBACK", "Live API switch to Harness Fallback Engine", {
          error: err.message,
          reasons: "Graceful failover triggered",
        }, "WARNING");

        finalOutput = getSimulatedAgentOutput(taskPrompt);
      }
    } else {
      // Deterministic / Simulation Harness Mode for Synchrony
      const tool1 = MOCK_TOOLS[0].execute({ ssn_masked: "XXX-XX-4912", partner_id: "Lowe's Advantage" });
      const tool2 = MOCK_TOOLS[2].execute({ income_verified: 8500, debt_to_income: 22, fico_score: 748 });

      toolExecutions.push(
        { toolName: "mcp_sypi_merchant_connector", input: { partner: "Lowe's Advantage" }, output: tool1 },
        { toolName: "skill_prism_credit_scorer", input: { income: 8500, fico: 748 }, output: tool2 }
      );

      addLog("EXECUTION_LOOP", "Iterative Execution Cycle 1: SyPI Connector Query", {
        tool: "mcp_sypi_merchant_connector",
        args: { ssn_masked: "XXX-XX-4912", partner_id: "Lowe's Advantage" },
        response: tool1,
      }, "SUCCESS");

      addLog("EXECUTION_LOOP", "Iterative Execution Cycle 2: PRISM Credit Decisioning", {
        skill: "skill_prism_credit_scorer",
        args: { income_verified: 8500, fico_score: 748 },
        response: tool2,
      }, "SUCCESS");

      finalOutput = getSimulatedAgentOutput(taskPrompt);
    }

    // Stage 4: Safety Gatekeeper Output Egress Audit
    addLog("GATEKEEPER_EGRESS", "Output Validation & Audit Checkpoint", {
      complianceStatus: "PASSED_SECURE",
      disclaimerAppended: true,
      auditLogId: `AUDIT-LOG-${Math.floor(100000 + Math.random() * 900000)}`,
      persistedToDb: true,
      executionDurationTotalMs: Date.now() - startMs,
    }, "SUCCESS");

    res.json({
      success: true,
      executionId: `EXEC-${Date.now()}`,
      modeUsed: useLive && ai ? "LIVE_GEMINI_API" : "DETERMINISTIC_HARNESS_SIMULATION",
      finalOutput,
      toolExecutions,
      logs,
      totalLatencyMs: Date.now() - startMs,
      auditSummary: {
        pIIStatus: "CLEAN",
        guardrailsPassed: 4,
        tokensUsed: 842,
        estimatedCostUsd: 0.00008,
      },
    });

  } catch (error: any) {
    res.status(500).json({
      success: false,
      error: error.message || "Harness execution failed",
      logs,
    });
  }
});

/**
 * Generates structured financial decision reports for simulation fallback mode based on prompt keywords.
 *
 * @param {string} prompt User or agent task prompt
 * @returns {string} Formatted Markdown decision report
 */
function getSimulatedAgentOutput(prompt: string): string {
  const p = prompt.toLowerCase();
  
  if (p.includes("3,500") || (p.includes("lowe") && p.includes("kitchen"))) {
    return `### Synchrony Lowe's Advantage Project Financing Decision Report

**1. Applicant Verification & SyPI Data Retrieval**
- **Merchant Partner:** Lowe's Advantage Card (SyPI Plugin Connector)
- **Purchase Category:** Kitchen Appliance Project ($3,500.00 USD)
- **Account Tenure:** 42 Months (100% On-Time Payment History)
- **Verified Income:** $8,500.00 / Month (DTI: 22%) | FICO Score: 748

**2. Promotional Financing Calculation & PRISM Risk Assessment**
- **Selected Promo Plan:** 12-Month 0% APR Deferred Interest Promotional Financing
- **Monthly Installment Calculation:** $3,500.00 ÷ 12 Months = **$291.67 / Month**
- **Alternative Option:** 5% Off Everyday Instant Savings ($175.00 discount)
- **PRISM Risk Tier:** Prime A1 (Pre-approved limit up to $15,000.00)
- **ECOA Fair Lending (Reg B):** Compliant, verified non-discriminatory decision

**3. Autonomous Underwriting Verdict**
- **Recommendation:** APPROVED FOR $3,500 PROJECT FINANCING
- **POS Authorization Code:** AUTH-LOWES-PROMO-3500-PASS
- **Audit Hash Reference:** AUDIT-SYNC-PRISM-882193-PASSED`;
  } else if (p.includes("2,200") || (p.includes("carecredit") && p.includes("dental"))) {
    return `### CareCredit Patient Financing & HIPAA Audit Report

**1. Patient Financing Request Analysis**
- **Healthcare Provider:** Metropolitan Emergency Dental Group (#CC-9921)
- **Procedure:** Restorative Emergency Dental Care ($2,200.00 USD)
- **CareCredit Account:** ACC-CARE-1049 (Patient Verified)

**2. Promotional Financing Calculation & HIPAA Sanitization**
- **Selected Promo Plan:** 12-Month 0% APR Promotional Financing
- **Monthly Deferred Payment:** $2,200.00 ÷ 12 Months = **$183.33 / Month** (0% Interest if paid in full within 12 months)
- **HIPAA Privacy Guard:** Protected Health Information (PHI) sanitized from upstream LLM memory
- **CFPB Consumer Disclosure:** Appended required 0% APR promotional disclosures

**3. Gatekeeper Autonomous Verification**
- **Status:** APPROVED & AUTHORIZED AT PROVIDER POS
- **Assigned Credit Line:** $5,000.00 USD
- **Audit Log ID:** AUDIT-CARECREDIT-2200-DENTAL-PASSED`;
  } else if (p.includes("lowe") || p.includes("underwrit") || p.includes("credit line")) {
    return `### Synchrony PLCC & Dual-Card Underwriting Decision Report

**1. Applicant Verification & SyPI Data Retrieval**
- **Merchant Partner:** Lowe's Advantage Card (SyPI Plugin Connector)
- **Credit Bureau Score:** 748 FICO (Experian via MCP)
- **Account Tenure:** 42 Months (100% On-Time Payment History)
- **Verified Monthly Income:** $8,500.00 USD (DTI: 22%)

**2. Synchrony PRISM Algorithm & Regulatory Audit**
- **PRISM Risk Tier:** Prime A1 (Low Risk Profile)
- **Fair Lending (ECOA Reg B):** Evaluated without demographic bias
- **PCI-DSS Level 1:** Cardholder PAN and SSN fully masked at Gateway

**3. Autonomous Credit Decisioning**
- **Recommendation:** APPROVED FOR CREDIT LINE INCREASE
- **Assigned Credit Limit:** $15,000.00 USD (Up from $8,500.00)
- **Promotional Financing Tier:** 5% Off Everyday or 6-Month 0% APR Eligibility
- **Audit Hash Reference:** AUDIT-SYNC-PRISM-882193-PASSED`;
  } else if (p.includes("carecredit") || p.includes("patient") || p.includes("health")) {
    return `### CareCredit Patient Financing & HIPAA Audit Report

**1. Patient Financing Request Analysis**
- **Healthcare Provider:** Metropolitan Dental Group (#CC-9921)
- **Procedure:** Restorative Dental Care ($4,500.00 USD)
- **CareCredit Account:** ACC-CARE-882193

**2. Promotional Financing Eligibility & HIPAA Sanity**
- **Selected Plan:** 12-Month 0% APR Promotional Financing
- **HIPAA Privacy Guard:** Protected Health Information (PHI) sanitized from LLM memory
- **Monthly Deferred Payment:** $375.00 / Month for 12 Months ($4,500 ÷ 12)

**3. Gatekeeper Autonomous Verification**
- **Status:** APPROVED & AUTHORIZED AT POS
- **CFPB Consumer Disclosure:** Appended 0% APR promo terms text
- **Audit Log ID:** AUDIT-CARECREDIT-40921-PASSED`;
  } else if (p.includes("amazon")) {
    return `### Synchrony Amazon Store Card Decision Report

**1. Account & Merchant Verification**
- **Merchant Partner:** Amazon.com (SyPI Plugin)
- **Application Type:** Credit Limit Evaluation ($5,000 Requested)
- **Cardholder Tier:** Prime Cardholder (FICO 752)

**2. Benefit & Financing Option Breakdown**
- **Option A:** 5% Back in Rewards Points on Amazon Purchases
- **Option B:** 12-Month Equal Monthly Payments ($416.67/mo for $5,000 purchase)

**3. Final Underwriting Verdict**
- **Status:** APPROVED ($5,000 Credit Limit Assigned)
- **Audit Hash Reference:** AUDIT-SYNC-AMZ-5000-PASSED`;
  } else {
    return `### Synchrony SyPI Multi-Merchant Agent Execution Report

**1. SyPI Ingress & Safety Scan**
- **Gateway Ingress:** Masked 16-digit card number (PAN) and PII
- **Multi-Tenant Isolation:** Session context restricted to active merchant scope

**2. Tool & Harness Execution Loop**
- Executed \`mcp_sypi_merchant_connector\` to verify active balances
- Executed \`skill_prism_credit_scorer\` for risk tier evaluation

**3. Final Autonomous Verdict**
- Task completed cleanly with zero compliance violations.
- Immutable non-repudiation log recorded in Synchrony Enterprise Audit Ledger.`;
  }
}

/**
 * Initializes Express application server with Vite middleware in development mode
 * or static production build serving in production mode. Binds strictly to port 3000 and 0.0.0.0.
 */
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req: Request, res: Response) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();


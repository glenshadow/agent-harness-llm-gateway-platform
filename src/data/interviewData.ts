/**
 * @file interviewData.ts
 * @description Static dataset containing comparison concepts for the Model Context Protocol (MCP)
 * comparison matrix and pre-configured Synchrony Financial enterprise agent presets.
 * Designed for Synchrony Financial Enterprise AI Architecture demonstration platform.
 */

import { ComparisonConcept, AgentPreset } from '../types';

/**
 * Comparison concept entries analyzing MCP, Skills, Prompts, and Instructions.
 * Highlights architectural definitions, FinTech use cases, code snippets, pros, and cons.
 */
export const COMPARISON_CONCEPTS: ComparisonConcept[] = [
  {
    id: 'mcp',
    name: 'MCP',
    title: 'Model Context Protocol',
    category: 'Protocol / Server-Client Architecture',
    definition: 'An open, standardized protocol that allows AI models to securely discover and query Synchrony core systems (SyPI Plug-In, CareCredit Provider Portal, POS Promotional Financing Engine, PRISM credit scoring) via standardized JSON-RPC client-server communication.',
    scopeAndLifetime: 'System/Enterprise Scope. Runs as a secure external client-server connection, surviving across conversations, merchant sessions, and partner application instances.',
    whenToUse: 'When connecting an agent to Synchrony core-banking databases, POS promotional credit limit lookups (`query_pos_promotional_credit_limit`), partner eligibility APIs (`check_partner_promo_eligibility`), or credit bureau connectors.',
    fintechExample: 'Connecting an underwriting agent to Synchrony\'s `mcp-sypi-merchant-connector` to securely query POS promotional credit limits ($3,500 kitchen project at Lowe\'s or $2,200 dental emergency at CareCredit) without exposing raw PII.',
    codeSnippet: `// Synchrony SyPI MCP Client Configuration & POS Promo Discovery
const sypiMcpClient = new MCPClient({
  serverUrl: "https://mcp-sypi.synchrony.internal/v1",
  auth: { bearerToken: process.env.SYNCHRONY_MCP_AUTH_TOKEN },
  partnerId: "PARTNER-LOWES-ADVANTAGE"
});

// Model automatically discovers Synchrony tools exposed by MCP server:
const tools = await sypiMcpClient.listTools();
// => [
//   { name: "query_pos_promotional_credit_limit", parameters: { merchantId: "string", amount: "number" } },
//   { name: "check_partner_promo_eligibility", parameters: { promoTermMonths: 12, apr: 0 } },
//   { name: "calculate_financing_installment_plan", parameters: { principal: "number", months: "number" } }
// ]`,
    pros: [
      'Standardized across all Synchrony merchant partner integrations (Amazon, Lowe\'s, CareCredit, Sam\'s Club)',
      'Direct integration with real-time POS promotional credit limit lookups & partner eligibility APIs',
      'Strict multi-tenant merchant data isolation prevents cross-partner data leakage',
      'Enterprise-grade PCI-DSS Level 1 & HIPAA security access controls'
    ],
    cons: [
      'Requires operating dedicated, highly available Synchrony MCP microservice servers',
      'Slight network RPC latency overhead (mitigated via Gateway caching)',
      'Requires strict mTLS certificate rotation across partner networks'
    ]
  },
  {
    id: 'skills',
    name: 'Custom Skills',
    title: 'Executable Custom Skills',
    category: 'Local Functional Abilities',
    definition: 'Targeted executable code modules or function declarations that give a Synchrony agent deterministic algorithmic capabilities (e.g. PRISM credit score calculation, Fair Lending ECOA validation, CareCredit 0% APR promo eligibility).',
    scopeAndLifetime: 'Agent Runtime Scope. Loaded into memory during the execution harness loop and available whenever the agent processes relevant credit tasks.',
    whenToUse: 'When a specific financial rule, PRISM risk algorithm, or Fair Lending non-discrimination test must be executed deterministically inside the agent loop.',
    fintechExample: 'A `skill_prism_credit_scorer` function that computes credit line increases for a Lowe\'s Advantage card based on gross monthly income, current balance, and FICO tier.',
    codeSnippet: `// Synchrony Custom Skill Definition
export const calculateSynchronyCreditLine = {
  name: "skill_prism_credit_scorer",
  description: "Computes PRISM risk score & credit line increase limits",
  parameters: {
    monthlyIncome: { type: "number" },
    currentCreditLimit: { type: "number" },
    ficoScore: { type: "number" }
  },
  execute: ({ monthlyIncome, currentCreditLimit, ficoScore }) => {
    const maxLimit = ficoScore >= 740 ? monthlyIncome * 0.45 : monthlyIncome * 0.25;
    return {
      approvedLimit: Math.min(maxLimit, 35000),
      ecoACompliant: true,
      riskTier: ficoScore >= 720 ? "PRIME_A1" : "STANDARD"
    };
  }
};`,
    pros: [
      'Sub-millisecond local execution speed for instant point-of-sale (POS) approvals',
      '100% deterministic logic for ECOA / Reg B Fair Lending compliance',
      'Easy to unit test with Vitest across all Synchrony card tier formulas',
      'Direct TypeScript type safety for loan parameters'
    ],
    cons: [
      'Tightly coupled to the application execution runtime environment',
      'Must be deployed alongside the host harness codebase',
      'Not automatically shared across non-JS legacy core banking systems'
    ]
  },
  {
    id: 'prompts',
    name: 'Custom Prompts',
    title: 'Reusable Prompt Templates',
    category: 'Task-Level Formatting & Workflows',
    definition: 'Parameterized text templates or engineered task specifications designed to structure how a Synchrony agent receives customer requests and formats structured credit outputs.',
    scopeAndLifetime: 'Task / Call Scope. Applied dynamically at runtime when a merchant checkout or CareCredit financing workflow is initiated.',
    whenToUse: 'When guiding the model through a multi-step credit evaluation, structured JSON risk report generation, or merchant dispute resolution framework.',
    fintechExample: 'A `CareCreditPatientFinancingPrompt` that inserts treatment cost, healthcare provider ID, and patient FICO variables into a standardized 4-part credit decision report.',
    codeSnippet: `// Synchrony Custom Prompt Template
export function buildCareCreditPrompt(patientName: string, treatmentAmount: number, promoTermMonths: number) {
  return \`Evaluate CareCredit promotional financing application for \${patientName}.
Requested Financing: $\${treatmentAmount.toLocaleString()}
Promotional Term: \${promoTermMonths} Months (0% APR)

Required Output Format:
1. CareCredit Approval Summary & Promo APR Plan
2. Key Credit Factors & DTI Validation
3. Autonomous Recommendation (APPROVE / REFER_TO_UNDERWRITER)
4. Required HIPAA & CFPB Consumer Disclosure Notes\`;
}`,
    pros: [
      'Easy to update and version-control without full application redeployments',
      'Ensures uniform formatting across point-of-sale credit responses',
      'Reduces token overhead through targeted merchant instructions',
      'Allows incorporating few-shot credit approval examples'
    ],
    cons: [
      'Does not provide executable capability on its own without underlying skills',
      'Subject to minor non-deterministic formatting if prompt guardrails are loose',
      'Consumes token context budget'
    ]
  },
  {
    id: 'instructions',
    name: 'Custom Instructions',
    title: 'System Instructions & Persona Directives',
    category: 'Global Identity & Guardrails',
    definition: 'Global background rules, operational boundary guidelines, and persona definitions passed into the system context to govern the model\'s identity, tone, and Synchrony regulatory constraints.',
    scopeAndLifetime: 'Session / Conversation Scope. Injected into every model call as the highest-priority system instruction.',
    whenToUse: 'To set foundational identity, PCI-DSS Level 1 data protection, HIPAA compliance for CareCredit, Fair Lending (ECOA) non-discrimination rules, and CFPB auditability.',
    fintechExample: 'System instruction: "You are an AI Tech Lead Underwriter at Synchrony Financial. Maintain strict compliance with Equal Credit Opportunity Act (Reg B). Redact SSNs and 16-digit card numbers (PAN). Enforce HIPAA PHI privacy for CareCredit."',
    codeSnippet: `// Synchrony Custom System Instruction Config
const config = {
  systemInstruction: \`You are an AI Credit Decisioning Officer for Synchrony Financial.
- Enforce strict PCI-DSS Level 1 cardholder masking and HIPAA PHI privacy.
- Comply with Fair Lending regulations (Equal Credit Opportunity Act / Reg B).
- Never share internal PRISM scoring weights or proprietary merchant risk tiers.
- Format all final decisions into structured JSON with an immutable audit hash.\`
};`,
    pros: [
      'Highest authority over agent behavior and compliance guardrails',
      'Applies universally across all tools and turns in a Synchrony cardholder session',
      'Prevents prompt injection leaks and cross-merchant data breaches'
    ],
    cons: [
      'Can cause over-refusal if compliance rules are overly restrictive',
      'Must be carefully tuned for multi-merchant partner workflows'
    ]
  }
];

/**
 * Pre-configured agent profile presets modeled for Synchrony Financial core business lines:
 * 1. PLCC & Dual-Card Underwriting Agent (Private label credit card decisioning)
 * 2. CareCredit Patient Financing & HIPAA Audit Agent (Healthcare financing)
 * 3. SyPI Multi-Merchant Fraud & Dispute Resolution Agent (Point-of-sale risk guardian)
 */
export const FINTECH_PRESET_AGENTS: AgentPreset[] = [
  {
    id: 'agent-underwriting',
    name: 'Synchrony PLCC & Dual-Card Underwriting Agent',
    role: 'Private Label & Co-Brand Credit Decisioning Lead',
    description: 'Evaluates point-of-sale credit applications and limit increases for Amazon, Lowe\'s, and Sam\'s Club cards via SyPI MCP and PRISM credit scoring.',
    systemInstruction: `You are an automated Synchrony Credit Decisioning Underwriter for co-branded retail cards (Lowe's Advantage, Amazon, Sam's Club).
Directives:
1. Process card applications via SyPI MCP connectors and evaluate PRISM risk tiers.
2. Enforce explicit financing calculation rules: For major project financing (e.g. $3,500 kitchen appliance purchase at Lowe's), calculate monthly installment schedules across 6, 12, or 18-month 0% APR promotional terms (e.g. $3,500 / 12 = $291.67/mo).
3. Validate Debt-to-Income (DTI <= 43%) and enforce Equal Credit Opportunity Act (ECOA Reg B) Fair Lending compliance.
4. Output structured underwriting decision reports with audit hash tracking.`,
    customSkills: ['skill_prism_credit_scorer', 'skill_fair_lending_compliance_check', 'skill_financing_calculator'],
    mcpServers: ['mcp-sypi-merchant-connector', 'mcp-synchrony-ledger-api'],
    samplePrompts: [
      'Lowe\'s Project Financing: Pre-qualify $3,500 kitchen appliance purchase on Lowe\'s Advantage card with 12-month 0% APR promo financing for account ACC-SYNC-99218.',
      'Evaluate credit line increase for Lowe\'s Advantage Card account ACC-SYNC-8821 requesting a $15,000 credit limit.',
      'Process new Amazon Store Card application for applicant Jane Smith requesting a $5,000 limit with 5% Back or Equal Pay option.'
    ],
    guardrails: {
      maxTransactionLimit: 35000,
      requireBiometricMFAAbove: 15000,
      piiRedaction: true,
      promptInjectionShield: true,
    }
  },
  {
    id: 'agent-fraud-shield',
    name: 'CareCredit Patient Financing & HIPAA Audit Agent',
    role: 'Health & Wellness Financing Specialist',
    description: 'Manages CareCredit dental, vision, and veterinary financing applications, calculating 0% APR promo terms while enforcing HIPAA PHI privacy.',
    systemInstruction: `You are a CareCredit Patient Financing Agent at Synchrony Financial.
Directives:
1. Evaluate patient financing applications for healthcare providers (dental, vision, veterinary, cosmetics).
2. Enforce explicit financing calculation rules: Calculate exact monthly payments for 0% APR 6/12/18-month promotional terms (e.g. $2,200 dental emergency / 12 months = $183.33/mo at 0% APR).
3. Strictly enforce HIPAA PHI sanitization (redact patient medical codes and procedure specifics from LLM logs).
4. Append required CFPB 0% APR promotional disclosure notes and log audit compliance IDs.`,
    customSkills: ['skill_carecredit_promo_eligibility', 'skill_hipaa_phi_sanitizer', 'skill_financing_calculator'],
    mcpServers: ['mcp-carecredit-provider-portal', 'mcp-synchrony-ledger-api'],
    samplePrompts: [
      'CareCredit Dental Emergency: Calculate 12-month 0% APR installment plan for $2,200 emergency dental procedure at Provider #CC-9921 for Patient ACC-CARE-1049.',
      'Audit CareCredit 12-Month 0% APR financing request for $4,500 dental procedure at Provider #CC-9921.',
      'Verify patient account ACC-CARE-1049 eligibility for veterinary emergency procedure financing of $2,800.'
    ],
    guardrails: {
      maxTransactionLimit: 25000,
      requireBiometricMFAAbove: 10000,
      piiRedaction: true,
      promptInjectionShield: true,
    }
  },
  {
    id: 'agent-portfolio-rebalance',
    name: 'SyPI Multi-Merchant Fraud & Dispute Resolution Agent',
    role: 'Point-of-Sale Anomaly & Dispute Safeguard',
    description: 'Monitors real-time transactions across PayPal, Venmo, Lowe\'s, and Amazon SyPI plugins, detecting velocity spikes and handling chargeback disputes.',
    systemInstruction: `You are a Senior SyPI Fraud & Dispute Resolution Officer at Synchrony.
Directives:
1. Monitor high-velocity POS transactions across retail plug-ins (PayPal, Lowe's, Sam's Club, Amazon).
2. Detect unauthorized checkout spikes and trigger step-up verification when risk scores exceed 0.75.
3. Validate POS merchant authorization tokens and format dispute resolutions with non-repudiation audit trails.`,
    customSkills: ['skill_fraud_pattern_scanner', 'skill_fair_lending_compliance_check'],
    mcpServers: ['mcp-sypi-merchant-connector', 'mcp-synchrony-ledger-api'],
    samplePrompts: [
      'Audit suspicious $12,500 checkout attempt on Synchrony PayPal Dual Card from IP 192.168.1.1 at Lowe\'s store #1042.',
      'Process cardholder dispute for transaction TXN-SYNC-99120 at Lowe\'s store #1042.',
      'Verify Sam\'s Club POS authorization for $4,800 commercial order checkout.'
    ],
    guardrails: {
      maxTransactionLimit: 50000,
      requireBiometricMFAAbove: 10000,
      piiRedaction: true,
      promptInjectionShield: true,
    }
  }
];



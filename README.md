# Enterprise Agent Harness & LLM Gateway Platform

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Visit%20Website-0052CC?style=for-the-badge&logo=google-chrome&logoColor=white)](https://examplesofmywork.com/agent-harness-llm-gateway-platform)

**Live Platform Demo**: [https://examplesofmywork.com/agent-harness-llm-gateway-platform](https://examplesofmywork.com/agent-harness-llm-gateway-platform)

An enterprise-grade reference architecture and interactive platform demonstrating the power of **LLM Gateway Management** and **Agentic Harness Systems**. Built for modern AI engineering teams, this platform illustrates how organizations can centralize model routing, manage rate limits and cost optimization, enforce safety guardrails, and orchestrate complex multi-step autonomous agent workflows.

---

## 🏛️ Architectural Overview

![Enterprise Agent Harness & LLM Gateway Platform Architecture](./public/architecture_diagram.jpg)

The platform provides a dual-layer architectural model:
1. **LLM Gateway Proxy Layer**: Serves as a centralized, high-throughput model router providing security policy enforcement, dynamic load balancing, fallback rules, token accounting, and unified API interfaces across diverse model providers.
2. **Agentic Harness Layer**: Provides a structured execution environment for autonomous agents, managing environment observation, context assembly, dynamic tool execution, memory retention, safety checks, and iterative goal satisfaction.

---

## 🚀 Key Features

* **LLM Gateway Management & Visualizer**:
  * **Dynamic Multi-Provider Routing**: Seamlessly route prompts across Gemini 2.5 Flash, Gemini 2.5 Pro, Claude 3.5 Sonnet, and GPT-4o based on latency, cost, or capability requirements.
  * **Resilient Failover & Rate Limiting**: Automatic model fallback and adaptive rate-limit handling to eliminate service disruptions.
  * **Token & Cost Analytics**: Real-time tracking of input/output token counts, latency metrics, and projected cost savings.

* **Agent Harness Loop Visualizer**:
  * **Step-by-Step Lifecycle Tracing**: Visualize the full agent loop—from initial task input and environment setup to tool selection, response evaluation, and state persistence.
  * **Tool Call Sandbox**: Observe how agents interface with external tools, APIs, and databases under strict policy guardrails.
  * **Context Window Management**: Dynamic context compression and short-term/long-term memory allocation.

* **Interactive Live Sandbox**:
  * **Hands-on Prompt & Task Execution**: Test custom agent tasks and observe model routing and tool invocation in real time.
  * **Dual Execution Modes**: Operates live via server-side Gemini API proxy or with high-fidelity simulated telemetry when API keys are not provided.

* **Comprehensive Comparison Matrix**:
  * **Architectural Evaluation**: Side-by-side comparison matrix assessing direct API integration vs. LLM Gateway vs. Full Agent Harness across latency, cost, statefulness, tool integration, and governance.

* **SyPI AI Assistant Chatbot**:
  * **Embedded Architectural Guide**: Server-proxied interactive AI assistant powered by Gemini 2.5 Flash (`@google/genai` SDK) to answer technical questions and explain platform patterns in real time.

* **Enterprise Governance & Security**:
  * **Zero Client-Side Key Exposure**: Full-stack proxy architecture ensuring API keys and secrets remain isolated on the backend server.
  * **Pre-Execution Guardrails**: Built-in content sanitization, PII filtering, and safety policy verification.

---

## 🛠️ Tech Stack

### **Frontend**
* **Framework**: React 18 with TypeScript
* **Build Tool**: Vite
* **Styling**: Tailwind CSS with custom Synchrony enterprise design system
* **Icons**: Lucide React
* **Animations**: Motion (`motion/react`)

### **Backend & API**
* **Runtime**: Node.js with Express server
* **TypeScript Engine**: `tsx` (Dev) / `esbuild` (Production CommonJS bundling)
* **AI Engine**: `@google/genai` (Google Gen AI SDK v0.1.1)

---

## 💻 Local Setup & Development

Follow these steps to run the platform on your local environment.

### **1. Prerequisites**
* **Node.js**: v18.0.0 or higher
* **npm**: v9.0.0 or higher

### **2. Clone & Install Dependencies**
```bash
git clone https://github.com/your-org/agent-harness-llm-gateway-platform.git
cd agent-harness-llm-gateway-platform
npm install
```

### **3. Environment Configuration**
Create a `.env` file in the project root (or copy from `.env.example`):

```env
# Optional: Server-side Gemini API Key for live AI responses
GEMINI_API_KEY=your_gemini_api_key_here
PORT=3000
```

> **Note:** If `GEMINI_API_KEY` is omitted, the app will run seamlessly in simulated mode for all gateway routing and agent execution features!

### **4. Run Development Server**
Start the development server with live reload:

```bash
npm run dev
```

Open your browser and navigate to `http://localhost:3000`.

### **5. Production Build & Execution**
To bundle the frontend with Vite and compile the Express backend using `esbuild`:

```bash
# Build frontend assets and bundle server.ts -> dist/server.cjs
npm run build

# Start the production server
npm start
```

---

## 📂 Project Structure

```
.
├── server.ts                 # Express backend server & Gemini API proxy routes
├── src/
│   ├── App.tsx               # Main application shell and tab navigator
│   ├── main.tsx              # React DOM entry point
│   ├── types.ts              # Global TypeScript interfaces for Gateway & Harness
│   ├── components/
│   │   ├── ExecutiveOverview.tsx     # Platform high-level overview & ROI
│   │   ├── LlmGatewayVisualizer.tsx  # LLM Gateway interactive dashboard
│   │   ├── AgentHarnessVisualizer.tsx# Agent Harness loop visualizer
│   │   ├── LiveHarnessSandbox.tsx    # Hands-on interactive sandbox
│   │   ├── ComparisonMatrix.tsx      # Feature comparison matrix
│   │   ├── AiChatbot.tsx             # SyPI AI assistant floating widget
│   │   ├── Header.tsx                # Enterprise navigation header
│   │   ├── LocalSetupGuide.tsx       # Local setup & CLI guide modal
│   │   └── SynchronyLogo.tsx         # SVG Logo asset
│   └── data/                 # Architectural mock telemetry & configuration data
├── public/
│   └── architecture_diagram.jpg # Architectural overview diagram graphic
├── package.json              # Project dependencies and npm scripts
└── README.md                 # Project documentation
```

---

## 📄 License
Licensed under the MIT License.

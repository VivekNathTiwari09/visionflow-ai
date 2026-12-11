# VisionFlow Ops AI (`visionflow-ops-ai`)

Enterprise AI agent platform that automates healthcare operations across document vision extraction, appointment scheduling, patient data sync, and insurance verification.

## Features

- **Operations Center (`/`):** Automation vs manual throughput KPIs, agent performance scores, appointment volume, and live execution feed
- **Vision Agent (`/vision-agent`):** Intake form and document vision extraction pipeline visualization
- **Operations Modules:**
  - **Appointment Center (`/appointments`)** & **Availability Center (`/availability`)**
  - **Patient Operations (`/patients`)**
  - **Insurance Verification (`/insurance`)**
- **Workflow & Platform Tooling:**
  - **Workflow Automation (`/workflows`):** Visual node-based workflow orchestrator
  - **API Integrations (`/integrations`):** Connected EHR, scheduling, insurance, and notification endpoints
  - **Agent Monitoring (`/monitoring`), Audit Logs (`/audit`), & Settings (`/settings`)**

## Project Structure

```text
visionflow-ops-ai/
├── .env.example                 # Environment variable template
├── package.json                 # Dependencies and scripts
├── vite.config.ts               # Vite + TanStack Start + Nitro configuration
└── src/
    ├── backend/                 # Server-only backend layer
    │   ├── api/
    │   │   └── example.functions.ts  # Typed TanStack Start server functions (createServerFn)
    │   ├── config.server.ts     # Server-only environment config (never bundled to client)
    │   ├── error-capture.ts     # Out-of-band SSR error capture
    │   └── error-page.ts        # Fallback HTML error page
    ├── components/              # Frontend UI & layout components
    │   └── ui/                  # Reusable Radix/shadcn UI primitives
    ├── hooks/                   # Custom React hooks
    ├── lib/                     # Shared utilities
    ├── routes/                  # TanStack Router file-based frontend pages
    ├── router.tsx               # Client/SSR router initialization
    ├── server.ts                # SSR server entry
    ├── start.ts                 # Server request middleware
    └── styles.css               # Tailwind CSS v4 theme tokens & utilities
```

### Extending the Backend

- Add typed backend endpoints inside `src/backend/api/*.functions.ts` using `createServerFn` and Zod validators.
- Keep third-party EHR/payer credentials and database clients inside `src/backend/*.server.ts` so they never ship to the browser.
- Copy `.env.example` to `.env` when integrating external agent services or databases.

## Getting Started

### Prerequisites

- Node.js 20+ (tested on Node v22)
- npm 10+

### Installation & Running

```bash
npm install
cp .env.example .env   # optional
npm run dev
```

The development server starts on `http://localhost:3000` by default (use `npm run dev -- --port 3003` to choose a different port).

### Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start Vite + TanStack Start development server |
| `npm run build` | Build production client and Nitro SSR server bundle into `.output/` |
| `npm run preview` | Preview the production Nitro build locally |
| `npm run lint` | Run ESLint across the codebase |
| `npm run format` | Format source files with Prettier |
| `npx tsc --noEmit` | Run TypeScript typechecking |


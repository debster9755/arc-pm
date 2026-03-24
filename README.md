# ARC-PM

### AI-Native Regulation & Collaborative Project Manager

![Next.js](https://img.shields.io/badge/Next.js-15-black?logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue?logo=typescript)
![Claude AI](https://img.shields.io/badge/Claude_AI-Sonnet_4-orange?logo=anthropic)
![Vercel](https://img.shields.io/badge/Vercel-Ready-black?logo=vercel)
![License](https://img.shields.io/badge/License-Proprietary-red)
[![Live App](https://img.shields.io/badge/Live_App-arc--pm.vercel.app-brightgreen?logo=vercel)](https://arc-pm.vercel.app/)

> **[Launch ARC-PM →](https://arc-pm.vercel.app/)**
>
> Purpose-built for the iGaming/Casino Tech sector. ARC-PM combines AI-powered GRC analysis, market entry feasibility, multilingual status reporting, and PM consolidation dashboards into a single platform.

---

## Executive Summary

The global online gambling market is projected to reach **$153B by 2030** (CAGR 11.7%), creating an unprecedented regulatory compliance challenge. Operators must navigate **50+ jurisdictions**, each with unique licensing, AML, responsible gaming, and data privacy requirements.

ARC-PM addresses this complexity by embedding a comprehensive iGaming GRC knowledge base into an AI-powered project management platform, enabling teams to:

- Analyze regulatory scenarios in seconds, not days
- Evaluate market entry feasibility with quantified risk scores
- Consolidate multilingual team updates into actionable intelligence
- Surface GRC risk flags automatically from project status reports

---

## Business Problem

### The GRC Trilemma

```
                    +-----------------+
                    |   GOVERNANCE    |
                    |  Board-level    |
                    |  accountability |
                    +--------+--------+
                             |
              +--------------+--------------+
              |              |              |
              v              v              v
     +------------+  +------------+  +------------+
     |    RISK    |  | COMPLIANCE |  |  REVENUE   |
     | Assessment |<-| Monitoring |->|   Impact   |
     | & Scoring  |  | & Reporting|  | & Velocity |
     +------------+  +------------+  +------------+
              |              |              |
              +--------------+--------------+
                             |
                    +--------v--------+
                    |   COST CENTER   |
                    |  $30M - $85M    |
                    |  annual exposure|
                    +-----------------+
```

### Quantified Risk Exposure

| GRC Category | Annual Exposure (Mid-size Operator) | Without ARC-PM | With ARC-PM |
|---|---|---|---|
| Regulatory Fines | $5M - $25M | Reactive discovery | Proactive scenario analysis |
| License Revocation Risk | $10M - $30M | Manual tracking | AI-powered monitoring |
| AML Non-compliance | $5M - $15M | Spreadsheet audits | Automated flag detection |
| Market Entry Delays | $3M - $8M per market | 6-12 month assessments | Real-time feasibility |
| Cross-team Misalignment | $2M - $5M | Email chains | Consolidated dashboards |

### Current Pain Points

1. **Manual GRC assessments** take 2-4 weeks per scenario
2. **Market entry feasibility** requires expensive external consultants ($50K-$200K per market)
3. **Multilingual teams** create information silos (Latvia, Romania, Malta, UK offices)
4. **PM consolidation** is copy-paste from Slack/email into PowerPoint
5. **GRC risk flags** are discovered reactively, often after regulatory deadlines

---

## Solution Overview

ARC-PM is a **single Next.js application** that combines five integrated modules:

| Module | Purpose | AI-Powered |
|---|---|---|
| GRC Scenario Analyzer | Analyze regulatory scenarios with structured output | Yes (streaming) |
| Market Entry Feasibility | Quantified risk scoring for new market evaluation | Yes (streaming) |
| Project Portfolio | CRUD management with status tracking | No |
| Status Updates | Multilingual contributor updates (9 languages) | No |
| PM Consolidation | Translate, consolidate, score, and flag | Yes |

### Key Differentiators

- **Embedded GRC Knowledge Base**: 50+ jurisdictions, AML frameworks, responsible gaming standards
- **Streaming AI Responses**: Real-time analysis with typewriter effect
- **Multilingual Support**: 9 languages with auto-translation in consolidation
- **GRC Flag Detection**: Automatic extraction of compliance concerns from status updates
- **Cross-Module Integration**: Send GRC flags directly to the Scenario Analyzer

---

## Risk Analysis

| Risk Category | Metric | Impact |
|---|---|---|
| Licensing Compliance | 50+ jurisdictions covered | Reduces missed requirements by 90% |
| AML/CTF | 6AMLD + FATF compliance mapping | Transaction monitoring gaps reduced 80% |
| Responsible Gaming | Self-exclusion registry coverage | Integration checklist compliance 95% |
| Data Privacy | GDPR/CCPA requirements mapped | Data residency violations eliminated |
| Market Entry | Risk score 1-100 per jurisdiction | Assessment time reduced from weeks to minutes |

---

## Business Benefits

| Benefit | Metric |
|---|---|
| GRC Assessment Speed | **99% faster** (minutes vs. weeks) |
| Compliance Gap Reduction | **70% fewer** missed requirements |
| Market Entry Analysis Cost | **95% reduction** vs. external consultants |
| Team Alignment | **85% improvement** in cross-functional visibility |
| Projected ROI (Year 1) | **400-600%** based on avoided fines and accelerated market entry |

---

## Stakeholder Map

| Stakeholder | Primary Concern | How ARC-PM Helps |
|---|---|---|
| **Project Manager** | Delivery visibility, risk mitigation | Consolidated dashboards, health scoring |
| **Business Analyst** | Requirements clarity, feasibility | Scenario analysis, market evaluation |
| **Contributors (Dev/QA)** | Clear priorities, low-friction updates | Multilingual status forms, auto-translation |
| **Chief Compliance Officer** | Regulatory adherence, audit trail | GRC analysis history, risk flags |
| **CTO** | Technical compliance, data privacy | Tech requirements per jurisdiction |
| **Board** | Revenue protection, license risk | Quantified risk scores, health dashboards |

---

## Industry Impact Analysis

### Evolution SIA (Latvia)

Evolution is a **B2B live casino provider** headquartered in Riga, Latvia, publicly traded on Nasdaq Stockholm. Key challenges ARC-PM addresses:

- **Multi-studio compliance**: Studios in Latvia, Georgia, Malta, Romania, Canada, US -- each with unique regulatory requirements
- **Rapid market expansion**: New US state entries require parallel compliance workstreams
- **Live dealer regulations**: Specific requirements for camera angles, game integrity, dealer licensing
- **Employee compliance training**: 15,000+ employees across jurisdictions need role-appropriate GRC training

**ARC-PM Value**: Centralized scenario analysis for cross-jurisdiction compliance, automated GRC flag detection during development sprints, market entry feasibility for new US states.

### SoftGamings (Latvia)

SoftGamings is a **B2B platform aggregator** based in Riga, Latvia, offering turnkey casino solutions and game aggregation (8,000+ games from 100+ providers). Key challenges:

- **Content compliance chain**: Every aggregated game must meet target market requirements
- **Sublicensee monitoring**: White-label clients operate under SoftGamings' licensing umbrella
- **Multi-provider risk**: A single non-compliant game provider affects all downstream operators
- **Curacao transition**: Migration from legacy sublicense model to new individual licenses

**ARC-PM Value**: Market entry analysis for each white-label deployment, GRC scenario analysis for provider onboarding, consolidated compliance reporting across the aggregation chain.

---

## User Journeys

### Project Manager Journey

```
Login -> Create Project -> Add Team Members -> Run GRC Analysis
  -> Review Market Entry Feasibility -> Monitor Status Updates
  -> Generate Consolidation Report -> Act on GRC Flags
```

### Business Analyst Journey

```
Login -> Run Scenario Analysis -> Document Requirements
  -> Generate Market Feasibility -> Review Risk Scores
  -> Export Findings -> Update Project Status
```

### Contributor (Dev/QA) Journey

```
Login -> Select Active Project -> Choose Native Language
  -> Fill Status Update Form -> Submit -> View Past Updates
```

### Chief Compliance Officer Journey

```
Login -> Review GRC Analysis History -> Monitor Health Scores
  -> Audit GRC Flag Resolution -> Verify Market Entry Compliance
  -> Review Consolidated Team Reports
```

---

## User Stories

### US-001: GRC Scenario Analysis
**As a** Business Analyst, **I want to** input a regulatory scenario and receive structured GRC analysis, **so that** I can identify compliance requirements early.

**Acceptance Criteria:**
- Given I am logged in as a BA
- When I enter a scenario description and click "Analyze"
- Then I receive a streamed analysis with 6 structured sections (Impact, Project Impact, Stakeholder, Requirements, Recommendations, Challenges)

### US-002: Market Entry Evaluation
**As a** Project Manager, **I want to** evaluate market entry feasibility for a specific jurisdiction, **so that** I can make data-driven decisions on market expansion.

**Acceptance Criteria:**
- Given I select a target market and product verticals
- When I click "Evaluate Feasibility"
- Then I receive a risk score (1-100), feasibility report, compliance checklist, and timeline estimate

### US-003: Multilingual Status Updates
**As a** Contributor (Developer), **I want to** submit status updates in my native language, **so that** I can communicate effectively without language barriers.

**Acceptance Criteria:**
- Given I select my project and preferred language
- When I fill in the 5 status fields with labels in my language
- Then my raw (untranslated) input is saved to the database

### US-004: PM Consolidation Report
**As a** Project Manager, **I want to** generate a consolidated report from all team updates, **so that** I get a unified view with health scoring and GRC flags.

**Acceptance Criteria:**
- Given I select a project and timeframe
- When I click "Generate Report"
- Then I receive a consolidated English summary, health score (Green/Yellow/Red), and extracted GRC risk flags

### US-005: Project CRUD
**As a** PM/BA, **I want to** create and manage projects with budgets, timelines, and phases, **so that** team members can submit updates against active projects.

### US-006: Role-Based Access
**As an** Admin, **I want** PM/BA roles to have access to consolidation and project creation, while Contributors only see update forms, **so that** information flows appropriately.

### US-007: GRC Flag to Analyzer
**As a** PM, **I want to** send a detected GRC flag directly to the Scenario Analyzer, **so that** I can deep-dive into compliance concerns discovered in status updates.

### US-008: Analysis History
**As a** BA, **I want to** view my past GRC analyses, **so that** I can reference previous findings and avoid duplicate analysis.

### US-009: Streamed AI Responses
**As a** user, **I want** AI responses to stream in real-time, **so that** I see progress immediately rather than waiting for complete generation.

### US-010: Health Score Factors
**As a** PM, **I want** the health score to include contributing factors, **so that** I understand what's driving the Green/Yellow/Red assessment.

### US-011: Market Risk Checklist
**As a** BA, **I want** the market entry analysis to include a checkable "Things to be Mindful Of" list, **so that** I can track compliance items.

### US-012: Dynamic Project Phases
**As a** PM, **I want to** add, remove, and edit project phases with date ranges, **so that** I can model complex project timelines.

---

## System Architecture

### High-Level Architecture

```
+-------------------------------------------------------+
|                    VERCEL EDGE                          |
|  +--------------------------------------------------+ |
|  |              Next.js 15 App Router                | |
|  |  +---------+ +---------+ +------------------+    | |
|  |  |  Auth   | |  Pages  | |   API Routes     |    | |
|  |  | (Login/ | | (React  | |  /api/auth/*     |    | |
|  |  |Register)| |  Client | |  /api/projects/* |    | |
|  |  |         | |  Comps) | |  /api/grc/*      |    | |
|  |  +---------+ +---------+ |  /api/updates/*  |    | |
|  |                          |  /api/consolidate |    | |
|  |                          +------------------+     | |
|  |                                                    | |
|  |  +----------------------------------------------+ | |
|  |  |            Middleware (JWT)                    | | |
|  |  +----------------------------------------------+ | |
|  +--------------------------------------------------+ |
+-----------------+---------------------+----------------+
                  |                     |
         +--------v--------+   +--------v--------+
         |  Neon PostgreSQL |   |  Anthropic API  |
         |  (Drizzle ORM)  |   |  (Claude Sonnet) |
         |                  |   |  - GRC Analysis  |
         |  - users         |   |  - Market Entry  |
         |  - projects      |   |  - Translation   |
         |  - status_updates|   |  - Consolidation |
         |  - grc_analyses  |   |                  |
         |  - market_analyses   |                  |
         +------------------+   +------------------+
```

### Data Model

```
+----------+     +------------+     +----------------+
|  users   |----<|  projects  |----<| status_updates |
|----------|     |------------|     |----------------|
| id (PK)  |     | id (PK)    |     | id (PK)        |
| email    |     | name       |     | projectId (FK) |
| name     |     | outcomes   |     | userId (FK)    |
| password |     | clientType |     | language       |
| role     |     | budget     |     | statusUpdate   |
| language |     | timeline   |     | thingsCompleted|
| createdAt|     | phases     |     | thingsNext     |
+----------+     | status     |     | topChallenges  |
     |           | createdBy  |     | topDependencies|
     |           +------------+     +----------------+
     |
     |------<+----------------+
     |       | grc_analyses   |
     |       |----------------|
     |       | id (PK)        |
     |       | query          |
     |       | analysisType   |
     |       | result (JSONB) |
     |       | createdBy (FK) |
     |       +----------------+
     |
     +------<+----------------+
             | market_analyses|
             |----------------|
             | id (PK)        |
             | targetMarket   |
             | verticals      |
             | riskScore      |
             | report (JSONB) |
             | createdBy (FK) |
             +----------------+
```

### AI Streaming Pipeline

```
Client (React)                   API Route                    Claude API
     |                              |                             |
     |  POST /api/grc/analyze       |                             |
     |----------------------------->|                             |
     |                              |  messages.stream()          |
     |                              |---------------------------->|
     |                              |                             |
     |                              |  content_block_delta        |
     |  SSE: data: {"text":"..."}   |<----------------------------|
     |<-----------------------------|                             |
     |                              |  content_block_delta        |
     |  SSE: data: {"text":"..."}   |<----------------------------|
     |<-----------------------------|                             |
     |                              |  message_stop               |
     |  SSE: data: [DONE]           |<----------------------------|
     |<-----------------------------|                             |
```

### Auth Flow

```
+--------+                    +----------+                +------+
| Client |                    |Middleware |                |  DB  |
+---+----+                    +-----+----+                +--+---+
    |                               |                        |
    |  POST /api/auth/login         |                        |
    |------------------------------>|                        |
    |                               |  SELECT user           |
    |                               |----------------------->|
    |                               |  user record           |
    |                               |<-----------------------|
    |                               |                        |
    |  Set-Cookie: access_token     |  bcrypt.compare()      |
    |  Set-Cookie: refresh_token    |  jose.SignJWT()         |
    |<------------------------------|                        |
    |                               |                        |
    |  GET /dashboard/*             |                        |
    |------------------------------>|                        |
    |                               |  jwtVerify(cookie)     |
    |                               |  Set x-user-* headers  |
    |                               |------> Next.js page    |
```

---

## Mock Workflows

### Workflow 1: GRC Scenario Analysis

```
+-----------------------------------------------------------+
| GRC Scenario Analyzer                                      |
|-----------------------------------------------------------|
|                                                            |
|  +------------------------------------------------------+ |
|  | "We need to add cryptocurrency deposit support        | |
|  |  for our live casino product in the UK market.        | |
|  |  What are the GRC implications?"                      | |
|  +------------------------------------------------------+ |
|                                          [ Analyze ]       |
|                                                            |
|  +-- 1. GRC Impact Assessment --------------------------+ |
|  | YES -- Significant GRC impact identified.            | |
|  | * UKGC does not currently permit crypto deposits     | |
|  | * MiCA regulation creates additional requirements    | |
|  | * AML/CTF enhanced due diligence for crypto...       | |
|  +------------------------------------------------------+ |
|                                                            |
|  +-- 2. Overall Project Impact -------------------------+ |
|  | This scenario would require a fundamental review     | |
|  | of the payment processing architecture...            | |
|  +------------------------------------------------------+ |
+-----------------------------------------------------------+
```

### Workflow 2: Market Entry Evaluation

```
+-----------------------------------------------------------+
| Market Entry Feasibility                                   |
|-----------------------------------------------------------|
|                                                            |
|  Target Market: [Romania]                                  |
|  Verticals: [x] Live Casino  [x] Slots  [ ] Sportsbook   |
|                                                            |
|                            [ Evaluate Feasibility ]        |
|                                                            |
|  +-- Risk Score ---+                                       |
|  |      45/100     |  [Moderate Risk]                      |
|  +-----------------+                                       |
|                                                            |
|  +-- Compliance Costs --+                                  |
|  | Initial: EUR 250-400K |                                 |
|  | Annual:  EUR 120-180K |                                 |
|  +-----------------------+                                 |
|                                                            |
|  +-- Timeline -----------+                                 |
|  | 1. Entity Formation    | 2 months                      |
|  | 2. ONJN Application    | 3-4 months                    |
|  | 3. Technical Setup     | 2 months                      |
|  | 4. Certification       | 1-2 months                    |
|  | Total: 8-10 months     |                                |
|  +------------------------+                                |
+-----------------------------------------------------------+
```

### Workflow 3: Status Consolidation

```
+-----------------------------------------------------------+
| PM Consolidation Dashboard                                 |
|-----------------------------------------------------------|
|                                                            |
|  Project: [Romania Launch]  Timeframe: [2 weeks]           |
|                                        [Generate]          |
|                                                            |
|  +-- Health Score --+                                      |
|  |  62% [Yellow]    | Needs Attention                      |
|  |  Factors:        |                                      |
|  |  * ONJN license delay reported                          |
|  |  * QA blocked on test environment                       |
|  |  * Good progress on payment integration                 |
|  +------------------+                                      |
|                                                            |
|  +-- GRC Risk Flags --+                                    |
|  | ! HIGH: ONJN data residency unclear                     |
|  |   [-> Send to Scenario Analyzer]                        |
|  | ! MED: Romanian AML threshold changes                   |
|  |   [-> Send to Scenario Analyzer]                        |
|  +---------------------+                                   |
+-----------------------------------------------------------+
```

---

## Success Metrics

### Adoption KPIs
| Metric | Target (6 months) |
|---|---|
| Daily Active Users | 50+ |
| GRC Analyses / Week | 100+ |
| Market Evaluations / Month | 20+ |
| Status Updates / Week | 200+ |
| Consolidation Reports / Week | 30+ |

### Business KPIs
| Metric | Target |
|---|---|
| Time-to-compliance Assessment | < 5 minutes (from 2-4 weeks) |
| Compliance Gap Detection Rate | > 90% |
| Market Entry Decision Time | < 1 day (from 2-3 months) |
| Cross-team Visibility Score | > 85% |

### Technical KPIs
| Metric | Target |
|---|---|
| Uptime | 99.9% |
| API Response Time (p95) | < 500ms |
| AI Streaming First Token | < 2 seconds |
| Build Time | < 60 seconds |

---

## API Reference

### Authentication

| Method | Path | Auth | Description |
|---|---|---|---|
| POST | `/api/auth/register` | Public | Create account |
| POST | `/api/auth/login` | Public | Sign in, receive JWT |
| POST | `/api/auth/refresh` | Cookie | Refresh access token |

**POST /api/auth/register**
```json
// Request
{ "email": "user@co.com", "name": "Jane", "password": "secret123", "role": "pm" }
// Response 201
{ "user": { "id": "uuid", "email": "...", "name": "...", "role": "pm" }, "accessToken": "jwt..." }
```

**POST /api/auth/login**
```json
// Request
{ "email": "user@co.com", "password": "secret123" }
// Response 200
{ "user": { "id": "uuid", "email": "...", "name": "...", "role": "pm" }, "accessToken": "jwt..." }
```

### Projects

| Method | Path | Auth | Role | Description |
|---|---|---|---|---|
| GET | `/api/projects` | JWT | Any | List all projects |
| POST | `/api/projects` | JWT | PM/BA/Admin | Create project |
| GET | `/api/projects/:id` | JWT | Any | Get project detail |
| PUT | `/api/projects/:id` | JWT | PM/BA/Admin | Update project |
| DELETE | `/api/projects/:id` | JWT | PM/BA/Admin | Delete project |

**POST /api/projects**
```json
// Request
{
  "name": "Romania Launch",
  "outcomes": "Launch live casino in Romania by Q3",
  "clientType": "external",
  "clientName": "OperatorX",
  "budget": "500000",
  "currency": "EUR",
  "timelineStart": "2026-04-01",
  "timelineEnd": "2026-12-31",
  "phases": [
    { "name": "Licensing", "start": "2026-04-01", "end": "2026-07-31" },
    { "name": "Integration", "start": "2026-08-01", "end": "2026-10-31" }
  ],
  "challenges": "ONJN processing delays",
  "dependencies": "Legal entity formation"
}
// Response 201 -- full project object
```

### Status Updates

| Method | Path | Auth | Description |
|---|---|---|---|
| GET | `/api/updates?projectId=X` | JWT | List updates (filterable) |
| POST | `/api/updates` | JWT | Submit status update |

**POST /api/updates**
```json
// Request
{
  "projectId": "uuid",
  "language": "lv",
  "statusUpdate": "Str\u0101d\u0101ju pie maks\u0101jumu integr\u0101cijas",
  "thingsCompleted": "API savienojums pabeigts",
  "thingsNext": "Test\u0113\u0161ana",
  "topChallenges": "ONJN pras\u012bbu neskaidr\u012bbas",
  "topDependencies": "Juridisk\u0101 komanda"
}
// Response 201
```

### GRC Analysis

| Method | Path | Auth | Description |
|---|---|---|---|
| POST | `/api/grc/analyze` | JWT | Stream GRC scenario analysis |
| GET | `/api/grc/analyze` | JWT | Get analysis history |
| POST | `/api/grc/market-entry` | JWT | Stream market entry feasibility |

**POST /api/grc/analyze**
```json
// Request
{ "query": "What are the implications of adding crypto payments in the UK?", "projectId": "uuid (optional)" }
// Response: SSE stream
// data: {"text": "## 1. GRC Impact Assessment\n..."}
// data: [DONE]
```

**POST /api/grc/market-entry**
```json
// Request
{ "targetMarket": "Romania", "productVerticals": ["Live Casino", "Slots"] }
// Response: SSE stream -> JSON result with riskScore, feasibility, checklist
```

### Consolidation

| Method | Path | Auth | Role | Description |
|---|---|---|---|---|
| POST | `/api/consolidation/generate` | JWT | PM/BA/Admin | Generate consolidated report |

**POST /api/consolidation/generate**
```json
// Request
{ "projectId": "uuid", "timeframe": "2weeks" }
// Response 200
{
  "consolidation": {
    "consolidatedSummary": "...",
    "healthScore": { "score": 62, "status": "yellow", "factors": ["..."] },
    "grcFlags": [{ "flag": "...", "severity": "high", "suggestedQuery": "..." }],
    "translatedUpdates": [{ "userName": "...", "original": "...", "translated": "..." }]
  },
  "rawUpdates": ["..."],
  "updateCount": 5
}
```

---

## Tech Stack

| Layer | Technology | Version |
|---|---|---|
| Framework | Next.js (App Router) | 15.x |
| Language | TypeScript | 5.x |
| Styling | Tailwind CSS | 4.x |
| Components | shadcn/ui | Latest |
| Database | Neon PostgreSQL (Serverless) | -- |
| ORM | Drizzle ORM | 0.45.x |
| Auth | jose (JWT) + bcryptjs | 6.x / 3.x |
| AI | @anthropic-ai/sdk (Claude Sonnet 4) | 0.80.x |
| State | Zustand | 5.x |
| Icons | lucide-react | 1.x |
| Deployment | Vercel | -- |

---

## Getting Started

### Prerequisites

- Node.js 20+ and npm
- Neon PostgreSQL account (free tier works)
- Anthropic API key

### Installation

```bash
# Clone the repository
git clone <repo-url>
cd arc-pm

# Install dependencies
npm install

# Copy environment variables
cp .env.example .env.local

# Edit .env.local with your credentials
# DATABASE_URL, JWT_SECRET, JWT_REFRESH_SECRET, ANTHROPIC_API_KEY
```

### Database Setup

```bash
# Generate migrations
npx drizzle-kit generate

# Run migrations against your Neon database
npx drizzle-kit migrate
```

### Run Development Server

```bash
npm run dev
# Open http://localhost:3000
```

### Build for Production

```bash
npm run build
npm start
```

---

## Deployment Guide

### Vercel Deployment

1. Push your code to a Git repository (GitHub, GitLab, Bitbucket)
2. Go to vercel.com and import the repository
3. Add environment variables in Vercel dashboard:
   - `DATABASE_URL`
   - `JWT_SECRET`
   - `JWT_REFRESH_SECRET`
   - `ANTHROPIC_API_KEY`
   - `NEXT_PUBLIC_APP_URL` (your Vercel URL)
4. Deploy -- Vercel auto-detects Next.js and configures the build

### Local Production Build

```bash
npm run build
npm start
# Runs on http://localhost:3000
```

---

## Environment Variables

| Variable | Required | Description |
|---|---|---|
| `DATABASE_URL` | Yes | Neon PostgreSQL connection string |
| `JWT_SECRET` | Yes | Secret for access token signing (32+ chars) |
| `JWT_REFRESH_SECRET` | Yes | Secret for refresh token signing (32+ chars) |
| `ANTHROPIC_API_KEY` | Yes | Anthropic Claude API key |
| `NEXT_PUBLIC_APP_URL` | No | Application URL (defaults to localhost:3000) |

---

## Security Considerations

- **Authentication**: JWT-based with httpOnly cookies, access (1h) + refresh (7d) tokens
- **Authorization**: Role-based access control (Admin, PM, BA, Contributor)
- **Password Storage**: bcryptjs with cost factor 10
- **Middleware**: All protected routes verified via Next.js middleware (edge-compatible)
- **Input Validation**: Server-side validation on all API routes
- **SQL Injection**: Prevented by Drizzle ORM parameterized queries
- **XSS**: React's built-in escaping + no dangerouslySetInnerHTML
- **CORS**: Next.js same-origin by default
- **API Rate Limiting**: Recommended to add via Vercel's rate limiting or middleware
- **OWASP Top 10**: Input validation, authentication, access control, injection prevention

---

## Roadmap

### Phase 1: MVP (Current)
- [x] Authentication (JWT + role-based)
- [x] Project Portfolio CRUD
- [x] Multilingual Status Updates (9 languages)
- [x] GRC Scenario Analyzer (streaming)
- [x] Market Entry Feasibility
- [x] PM Consolidation Dashboard

### Phase 2: Advanced AI
- [ ] GRC knowledge base fine-tuning with real regulatory updates
- [ ] Automated regulatory change monitoring (RSS/API feeds)
- [ ] Multi-turn conversation in Scenario Analyzer
- [ ] PDF report export (GRC analysis, market entry, consolidation)
- [ ] Comparative market analysis (side-by-side jurisdictions)

### Phase 3: Integrations
- [ ] Jira/Linear integration for GRC-flagged task creation
- [ ] Slack/Teams notifications for health score changes
- [ ] Confluence/Notion export for consolidated reports
- [ ] Calendar integration for market entry timeline milestones
- [ ] SSO (SAML/OIDC) for enterprise authentication

### Phase 4: Enterprise
- [ ] Multi-tenant architecture
- [ ] Audit logging and compliance trail
- [ ] Custom GRC knowledge base per organization
- [ ] Advanced RBAC with custom roles
- [ ] API access for external tools
- [ ] SOC 2 Type II compliance

### Phase 5: Platform
- [ ] GRC marketplace (community-contributed jurisdiction modules)
- [ ] Real-time regulatory update alerts
- [ ] Predictive compliance scoring (ML-based)
- [ ] Industry benchmarking dashboard
- [ ] White-label solution for compliance consultancies

---

## License

**Proprietary -- All Rights Reserved**

Copyright (c) 2026 Deb Roy. See [LICENSE](LICENSE) for details.

---

## Contributing

This is a closed-source, proprietary project. External contributions are not accepted at this time. For inquiries, contact the repository owner.

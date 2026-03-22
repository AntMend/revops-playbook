# RevOps Maturity Assessment

An interactive diagnostic tool that evaluates revenue operations maturity across 6 dimensions and delivers personalized, actionable recommendations. Built to simulate real consulting engagements — not a quiz, but a strategic assessment engine.

**[Live Demo →](https://antmend.github.io/revops-playbook)**

## What It Does

A VP of Revenue, Head of Sales Ops, or anyone responsible for revenue operations answers 24 targeted questions across 6 dimensions. The tool scores each dimension on a 4-level maturity model (Reactive → Defined → Optimized → Predictive) and generates:

- **A radar chart** showing the maturity profile across all dimensions
- **A verdict hook** — a single provocative sentence that captures the overall state (e.g., *"Your revenue operation is running on instinct. That works until it doesn't."*)
- **Per-dimension diagnostics** with specific next steps, not generic advice — each recommendation reads like it came from a consultant who understands the business
- **Cross-dimensional insights** — pattern detection across dimensions that reveals hidden risks (e.g., scoring high on Tech Stack but low on Data Foundation triggers: *"You've automated the distribution of garbage at high speed."*)
- **Key metrics** for each dimension to track improvement over time

## The 6 Dimensions

| Dimension | What It Evaluates |
|---|---|
| **Data Foundation & Quality** | CRM hygiene, data governance, single source of truth |
| **Pipeline Management & Forecasting** | Stage definitions, forecast accuracy, pipeline reviews |
| **Lead to Revenue Process** | MQL/SQL definitions, handoff SLAs, unit economics |
| **Tech Stack & Integration** | Tool rationalization, integration health, automation |
| **Reporting & Analytics** | Dashboard maturity, metric standardization, self-serve analytics |
| **Cross Functional Alignment** | Shared objectives, revenue team cadences, RevOps role |

## Architecture

The assessment engine uses a dimension × level recommendation matrix (24 blocks) instead of combinatorial mapping. This keeps the content manageable while feeling personalized:

- **24 questions** (4 per dimension), each with 4 response options mapping to maturity levels
- **24 recommendation blocks** (6 dimensions × 4 levels) with hooks, diagnostics, action plans, and metrics
- **12 cross-dimensional rules** — conditional insights that fire based on score patterns across dimensions
- **Scoring engine** that computes per-dimension averages and maps to maturity levels
- **Tooltip system** on technical terms so non-experts can navigate the assessment confidently

## Why It Matters for RevOps

Most maturity assessments are either too generic ("improve your processes") or too gated behind consulting fees. This tool bridges the gap: it's specific enough to be actionable, structured enough to feel like a real engagement, and accessible enough that anyone in a revenue org can use it.

The content is synthesized from established RevOps maturity frameworks (Forrester, SiriusDecisions, LeanData) into a cohesive model that covers the full spectrum: data, pipeline, lead management, tech stack, reporting, and organizational alignment.

## Stack

- React 18 + Vite 5
- SVG radar chart (custom, no chart library dependency)
- Playfair Display + DM Sans typography
- GitHub Pages deployment

## Part of the RevOps Portfolio

This is project 5 of 6 in a RevOps portfolio demonstrating hands-on operational competency:

| # | Project | Competency | Status |
|---|---------|-----------|--------|
| 1 | [Pipeline Intelligence Dashboard](https://antmend.github.io/pipeline-dashboard) | Data Visualization | ✅ Live |
| 2 | [CRM Data Quality Auditor](https://github.com/AntMend/crm-auditor) | Data Operations | ✅ Live |
| 3 | [RevCast](https://antmend.github.io/revcast) | Financial Modeling | ✅ Live |
| 4 | [Lead Scoring Engine](https://antmend.github.io/lead-scoring) | Process Automation | ✅ Live |
| 5 | **RevOps Maturity Assessment** | Strategic Analysis | ✅ Live |
| 6 | GTM Systems Teardown | Systems Architecture | ⬜ Next |

## Local Development

```bash
npm install
npm run dev
```

## Author

**Antonio Mendoza** — [github.com/AntMend](https://github.com/AntMend)

# Roadmap: Azure Blueprint

Goal: a free, visual course where people learn Azure architecture, Infrastructure as Code and YAML pipelines on any CI/CD platform, and learn to debug pipelines with pictures. The step-through format is inspired by Designed to Scale, with its own look and Azure content.

Source material: the guides *Azure AI Chat Visual YAML Pipelines* and *Build Azure Architecture with YAML* (Bicep template, `deploy.sh`, GitHub Actions, Azure DevOps and GitLab pipelines).

## Phases

| Phase | Scope | Status |
|---|---|---|
| 1 | Site shell, course menu, router, step-through diagram engine, progress, dark theme, search, 3 lessons | **Done** |
| 2 | Signature tools: live YAML → pipeline graph editor (with bug detection), pipeline run simulator with failure injection | **Done** |
| 2.5 | Visual redesign with DesignFactory: "drafting sheet" identity, design-system package, self-hosted fonts, AA in both themes | **Done** |
| 3 | Write the remaining lessons (modules 01–07) | **Done**: all 26 lessons ready |
| 4 | Practice tab ("fix the graph" exercises), Cheatsheets tab, Spanish translation, better mobile diagrams | **Done** |
| 5 | Deploy to Azure Static Web Apps with its own GitHub Actions pipeline | Planned |

## Lessons

✅ = ready

**01 Azure Foundations**
- ✅ Where Things Live in Azure: tenant → management group → subscription → resource group → resource, plus ARM
- ✅ Regions & Resource Groups
- ✅ How Resource Manager Works

**02 Architecture**
- ✅ Read an Architecture Diagram
- ✅ Anatomy of a Web Workload: web app, plan, storage, App Insights, Log Analytics, managed identity
- ✅ Identity & Managed Identity
- ✅ Monitoring & Telemetry

**03 Infrastructure as Code**
- ✅ Why Infrastructure as Code
- ✅ Bicep Step by Step
- ✅ Dependencies & Outputs (Bicep visualizer view)
- ✅ Preview Changes with What-if

**04 Pipelines**
- ✅ YAML in 10 Minutes
- ✅ Watch a Pipeline Deploy: lint → what-if → approval → deploy → smoke test, plus a failure case
- ✅ Jobs, Needs & Stages
- ✅ The Three-Layer Pattern (pipeline YAML → deploy.sh → Bicep)
- ✅ Sign In to Azure with OIDC

**05 Any CI/CD Platform**
- ✅ GitHub Actions
- ✅ Azure DevOps
- ✅ GitLab CI
- ✅ One Pipeline, Three Dialects (side-by-side translation)

**06 Visualize & Debug**
- ✅ Three Kinds of Pictures (YAML structure, pipeline graph, infrastructure graph)
- ✅ Read a Pipeline Graph
- ✅ Common YAML Bugs (missing needs, wrong job id, indentation, cycles)
- ✅ Turn On Debug Logs

**07 Whole Systems**
- ✅ Azure AI Chat Architecture (from the first guide)
- ✅ Dev, Test & Prod

## Phase 3: what was built

All 26 lessons in the seven modules: 208 steps. The diagram engine gained what-if markers: create (+), modify (~), delete (-), no change (=) and ignore (*).

## Phase 4: what was built

- **Practice** (`#/practice`): 10 "fix the graph" exercises across GitHub Actions, Azure DevOps and GitLab CI (missing needs, display name vs id, cycle, indentation, parallel checks, approval gate, stage order, deployment job, missing GitLab stage, GitLab needs). Live goals, your graph next to the target graph, hint, solution, start over; drafts and progress saved in the browser.
- **Cheatsheets** (`#/cheatsheets`): YAML essentials, pipeline dialects, Bicep, Azure CLI for deployments, what-if symbols and run states, debugging pipelines, KQL starter queries, OIDC sign-in. Print layout and copy buttons.
- **Phones:** lesson, Playground and Practice drawings keep a readable size, scroll sideways and pan to each step's focus; a toggle switches to fit-to-screen. Compact lesson header on small screens. Long labels shrink to fit their boxes.
- **Spanish:** ES/EN switch in the header. Interface, all 26 lessons, Practice, Cheatsheets, Playground messages and parser problems. `tools/check_es.js` verifies the Spanish files line up with the English ones.

## Security and legal audit

Audited with the ECC toolkit (AgentShield 1.6.0, the security-review, production-audit and OWASP web-perimeter checklists) plus a detect-secrets scan. Result: no secrets; machine paths, design-tool working files and generator prompts removed; strict Content Security Policy and no-referrer policy added; Playground text saved only after the reader edits it; a CC0 1.0 public-domain dedication (no ownership claimed), third-party notices, legal and security policies, and an in-app Legal page with a "delete my saved data" button. Contact: info@techtaris.net.

Next: phase 5 (deploy to Azure Static Web Apps with its own GitHub Actions pipeline, sending the security headers listed in `SECURITY.md`).

## Phase 2: what was built

- `#/playground`: editor with line numbers (Tab inserts spaces), example picker (4 samples, 4 find-the-bug files), live job graph, problems list that jumps to the line.
- Platform detection for GitHub Actions, Azure DevOps (stages, jobs, deployment jobs, `dependsOn`) and GitLab CI (stages, `needs`, `extends`, `when: manual`).
- Checks: YAML parse errors, tabs, unknown job in `needs` (with a hint when a display name was used), missing stages, cycles (drawn as a red loop), unknown `extends`, deploy-like jobs with nothing before them.
- Run simulator: parallel jobs, approval gates with Approve/Reject, "make a job fail", skipped downstream jobs, stuck jobs in a cycle, and a timestamped run log.
- Lesson "Watch a Pipeline Deploy" links to the Playground from its last step.

Ideas for later: highlight the matching YAML lines when a node is clicked; share a pipeline by URL; support `strategy.matrix`; read GitHub reusable workflows.

## Conventions

- One idea per step, 6–10 steps per lesson, plain English. Every lesson starts with a problem and ends with a recap or a debug case.
- Placeholders only: `rg-demo-dev`, `demoapp`, `MY-ORG`. No real names, keys or IDs.
- Code shown in lessons must match the files in the guide's samples zip.
- Accessibility: keyboard controls, `prefers-reduced-motion` respected, text contrast checked in both themes.

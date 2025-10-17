<!--
Sync Impact Report
Version change: 0.0.0 → 1.0.0
Modified principles: Initial adoption (Vanilla-Only Implementation; Single-Page Scope Lock; Rapid Delivery Discipline)
Added sections: Core Principles; Implementation Constraints; Development Workflow; Governance
Removed sections: Principle 4; Principle 5
Templates requiring updates:
  ✅ .specify/templates/plan-template.md
  ✅ .specify/templates/tasks-template.md
  ✅ .specify/templates/spec-template.md (no changes required)
Follow-up TODOs:
  - TODO(author): Identify constitution owner.
  - TODO(alias): Provide Microsoft alias for owner.
  - TODO(category): Select publishing category.
-->
---
post_title: "Agentic SSD Constitution"
author1: "TODO(author)"
post_slug: "agentic-ssd-constitution"
microsoft_alias: "TODO(alias)"
featured_image: ""
categories:
  - TODO(category)
tags:
  - constitution
  - governance
ai_note: "Generated with AI assistance"
summary: "Governing principles for shipping single-page static web apps with a vanilla stack."
post_date: 2025-10-17
---

# Agentic SSD Constitution

## Core Principles

### Vanilla-Only Implementation
- Deliver the experience with plain HTML, CSS, and browser-native JavaScript; frameworks, build systems, transpilers, and CDNs that supply runtime code are prohibited.
- External dependencies MUST remain at zero; unavoidable third-party snippets require explicit repository owner approval and must be self-hosted.
- All assets MUST ship as static files checked into the repository and compatible with evergreen browsers without polyfills.

Rationale: Eliminating tooling and runtime dependencies keeps the project maintenance-free and ensures the team can reason about every byte shipped.

### Single-Page Scope Lock
- Scope is limited to a single HTML document and its supporting static assets; multi-page navigation, client-side routing, or server rendering are not allowed.
- New functionality MUST be achievable through in-page DOM updates, CSS state changes, or calls to pre-approved APIs without expanding surface area.
- Any request that requires additional pages or navigation paradigms triggers a constitution amendment before implementation can begin.

Rationale: Constraining the surface keeps delivery predictable and prevents scope creep from derailing fast releases.

### Rapid Delivery Discipline
- Delivery MUST complete within one working iteration; defer enhancements that extend timeline beyond the next release window.
- Automated unit, integration, or smoke tests are intentionally excluded; verification happens through a documented manual browser checklist stored with the feature plan.
- CI/CD steps MUST remain minimal: formatting and static checks are optional, and deployment uses a single static publish step.

Rationale: Prioritizing speed over ceremony lets the team ship value immediately while maintaining accountability through lightweight manual checks.

## Implementation Constraints
- The repository MAY contain only static assets (HTML, CSS, JS, images, fonts); introducing backend code or build outputs requires governance approval.
- CSS payload per release MUST stay under 50 KB unminified and JavaScript under 30 KB unminified; exceeding these budgets requires rationale in the plan and governance sign-off.
- Keep file layout simple: `index.html`, `styles.css`, `main.js`, and an optional `assets/` directory; additional structure demands written justification aligned with the plan.
- No package managers (`package.json`, `requirements.txt`, etc.) or bundlers are allowed; any utility scripts MUST be shell or Python standard library only.

## Development Workflow
1. Capture the desired behavior in `/specs/.../spec.md`, explicitly confirming it fits within the single-page constraint and does not require automated tests.
2. Produce the implementation plan in `/specs/.../plan.md` that lists manual verification steps and budgets against the constitution.
3. Build the static assets directly in the repository, keeping commits small and reviewable.
4. Execute the manual browser checklist, record results in the plan, and obtain reviewer acknowledgment that principles remain satisfied.
5. Publish the static files via the agreed deployment channel and update any launch notes within one working day.

## Governance
- This constitution supersedes all other development practices for the project; every pull request reviewer MUST confirm adherence before approval.
- Amendments require consensus from at least two maintainers, documentation of the change in the pull request, and an updated version number in this document.
- Semantic versioning applies: MAJOR for breaking shifts (e.g., allowing frameworks), MINOR for new principles or sections, PATCH for clarifications.
- Compliance reviews occur at each feature kickoff: the plan template's constitution gate MUST explicitly sign off on the three core principles.
- Store amendment history in the repository changelog or pull request log to preserve traceability.

**Version**: 1.0.0 | **Ratified**: 2025-10-17 | **Last Amended**: 2025-10-17

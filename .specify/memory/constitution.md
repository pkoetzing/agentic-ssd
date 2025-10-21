
<!--
Sync Impact Report
Version change: [none] → 1.0.0
Modified principles: all placeholders replaced
Added sections: Simplicity First, Manual Verification, Fast Delivery, Constraints, Workflow
Removed sections: Principle 4, Principle 5, extra template comments
Templates requiring updates: ✅ plan-template.md, ✅ spec-template.md, ✅ tasks-template.md
Follow-up TODOs: TODO(RATIFICATION_DATE): Original ratification date unknown, please supply if available.
-->

# Static Web App Constitution

## Core Principles


### I. Simplicity First
All features must be implemented using only vanilla HTML, CSS, and JavaScript. No frameworks, build tools, or package managers are permitted. Code must be as minimal as possible to meet requirements.
**Rationale**: Reduces complexity, maximizes maintainability, and ensures broad compatibility.


### II. Manual Verification
All features and fixes must be verifiable by manual browser testing. No automated tests or CI/CD test gates are required or expected.
**Rationale**: For small static sites, manual checks are sufficient and reduce overhead.


### III. Fast Delivery
Prioritize speed of implementation and deployment. Features should be delivered as quickly as possible, with minimal process overhead.
**Rationale**: Enables rapid iteration and value delivery for simple projects.



## Constraints
* No external dependencies (no npm, yarn, or CDN libraries)
* CSS ≤ 50 KB (unminified), JS ≤ 30 KB (unminified)
* Single static HTML page with supporting assets only
* Manual browser checklist replaces automated tests


## Workflow
* All changes must be reviewed for compliance with the above principles and constraints
* Manual browser verification is required for each feature and fix
* No automated test or CI/CD test gates are required

## Governance

This constitution supersedes all other development practices for this project. Amendments require documentation of the change, approval by project maintainers, and a clear migration plan if breaking changes are introduced. All reviews must verify compliance with the principles and constraints above. Versioning follows semantic versioning: MAJOR for breaking/removal, MINOR for new principles/sections, PATCH for clarifications.

**Version**: 1.0.0 | **Ratified**: TODO(RATIFICATION_DATE): Original ratification date unknown | **Last Amended**: 2025-10-21

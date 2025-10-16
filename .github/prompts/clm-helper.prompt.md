# Constrained Language Mode (CLM) Helper Prompt

## Description

Helper prompt for converting repository PowerShell scripts to be compatible
with PowerShell Constrained Language Mode (CLM). Use this prompt
when an agent or reviewer needs to scan `.specify/scripts/powershell/*.ps1`
and produce safe, minimal edits that avoid non-core types
and disallowed operations in CLM.

## Tasks

1. MUST RUN (every time, before editing or executing scripts):
`powershell -NoProfile -Command "Get-ChildItem -Path '.specify\\scripts\\powershell\\*.ps1' | Unblock-File"`
This clears the downloaded-file (Zone.Identifier) block on every script in `.specify/scripts/powershell` so edits and static analysis are not interfered with by OS-level blocks.

2. Read all scripts in `.specify/scripts/powershell/`, identify any non-CLM-safe constructs and apply minimal, deterministic fixes that keep behavior unchanged and document the rationale before applying them.

## CLM Compatibility Guidelines

- Do NOT run any smoke tests from this agent. Do NOT execute repository scripts that may modify system state or require credentials. The agent should produce edits and recommendations only
- Ensure scripts do not rely on PSCustomObject conversions that fail in CLM.
- Ensure scripts are compatible with PowerShell 5.1 (the common baseline for CI/legacy hosts): avoid language/features introduced in PowerShell Core/7+ (for example, experimental operators, some newer cmdlet parameter behaviors, or implicit JSON conversion differences). When in doubt, prefer constructs that are valid in PowerShell 5.1.
- Avoid ConvertTo-Json on complex objects; if JSON is required, build JSON strings using only strings, arrays, and hashtables.
 - For PowerShell 5.1 compatibility: avoid relying on ConvertTo-Json behavior that changed in later versions (depth handling and type conversion). If using ConvertTo-Json, pass explicit -Depth and convert complex objects to primitive structures first.
- Avoid parameter binding patterns that require complex type coercion in CLM.
- Prefer hashtables and indexer access (`$h['KEY']`) over property access on
complex objects that may be PSCustomObject.
- Keep changes small and reversible; add compatibility paths rather than remove  original implementations.

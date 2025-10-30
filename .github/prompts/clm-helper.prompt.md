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

## Handling the InternalPSCustomObject conversion error

- If you see an error like:

	"Cannot convert value to type 'System.Management.Automation.LanguagePrimitives+InternalPSCustomObject'. Only core types are supported in this language mode."

	then the script is creating or returning a PSCustomObject (or relying on implicit conversions) which is not allowed in CLM. Recommended minimal fixes:

	- Change functions that return complex PSCustomObject values to return plain hashtables instead. Example: replace `[PSCustomObject]@{ ... }` with `@{ ... }`.
	- Update callers to use indexer access (`$h['KEY']`) instead of property access (`$h.KEY`). This avoids attempts to coerce the hashtable into an InternalPSCustomObject in the caller's scope.
	- Avoid pipeline conversions that implicitly create PSCustomObject instances. When JSON output is required, pipe a hashtable to `ConvertTo-Json -Depth <n>` rather than converting PSCustomObject instances.
	- Keep changes minimal and add comments near each change explaining the CLM rationale.

## Post-edit verification (safe)

- After applying edits, run a non-destructive verification that checks the edited scripts load under CLM without producing the InternalPSCustomObject error. Follow these rules:

	1. DO NOT run scripts that modify system state. Only dot-source or execute them in a safe mode that doesn't perform writes.
	2. Run `check-prerequisites.ps1` (dot-source or invoke) to ensure the common helpers and JSON output paths do not trigger CLM conversion errors.
		 - It's acceptable and expected in many contexts for `check-prerequisites.ps1` to emit: "ERROR: Feature directory not found: <path>" when the repo lacks feature directories. Treat that specific message as non-blocking — it indicates the script ran but the working repo doesn't have a feature scaffold yet.
		 - Treat any runtime error that mentions "InternalPSCustomObject" or other non-core-type conversion messages as a failure requiring edits.

	3. Example safe verification sequence (for a reviewer or agent):

		 - Ensure scripts unblocked (MUST RUN step above).
		 - In PowerShell session, dot-source `check-prerequisites.ps1` and capture errors; do not allow further scripts to make changes.

			 Example (conceptual, do not run destructive commands):

			 powershell -NoProfile -Command \
				 "try { . '.specify/scripts/powershell/check-prerequisites.ps1'; Write-Output 'OK' } catch { Write-Output $_.Exception.Message; exit 1 }"

		 - If the output contains the specific 'Feature directory not found' message, consider verification successful for CLM purposes. If the output contains 'InternalPSCustomObject' or similar conversion errors, revert or fix as described above and re-run verification.

	4. Document the verification outcome (pass / acceptable 'feature dir not found' / fail with conversion error) alongside the applied edits.

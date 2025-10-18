# Agentic Coding with Specification

### Spec Kit

https://github.com/github/spec-kit

Installed release: [spec-kit-0.0.69](https://github.com/github/spec-kit/releases/download/v0.0.69/spec-kit-template-copilot-ps-v0.0.69.zip)

Run clm-helper.prompt.md after every update to unblock downloaded .ps1 files 
and make them compatible with powershell's contrained language mode.

## Artifacts

### constitution.md

Non-negotiable, governing principles and development guidelines for the project.

```
/speckit.constitution  
```

### spec.md

Create a separate specification file for each feature or user story. 
Define what to build, requirements and user stories. 
No technical details, just business logic.
**Creates a new feature branch.**

```
/speckit.spec
```

### plan.md

Technical implementation plan with a chosen tech stack

```
/speckit.plan 
```

### task.md

Actionable task list for implementation

```
/speckit.task
```
### implement

Execute all tasks to build the feature according to the plan.

```
/speckit.implement
```


## Helper Scripts

### /speckit.clarify

Clarify underspecified areas, must be run before /speckit.plan

### /speckit.analyze

Check cross-artifact consistency & coverage analysis, 
run after /speckit.task, before /speckit.implement

### /speckit.checklist

Generate custom quality checklists that validate requirements completeness, 
clarity, and consistency


---

### Copilot prompts and instructions

https://github.com/github/awesome-copilot

A curated collection of prompts, instructions, and chat modes to supercharge your GitHub Copilot experience across different domains, languages, and use cases.

- `Awesome Prompts` - Focused, task-specific prompts for generating code, documentation, and solving specific problems

- `Awesome Instructions` - Comprehensive coding standards and best pr
actices that apply to specific file patterns or entire projects

- `Awesome Chat Modes` - Specialized AI personas and conversation modes for different roles and contexts

- `Awesome Collections` - Curated collections of related prompts, instructions, and chat modes organized around specific themes and workflows

## Alternative spec driven development tools

- OpenSpec: https://github.com/Fission-AI/OpenSpec
- Amazon Kiro: https://kiro.dev/


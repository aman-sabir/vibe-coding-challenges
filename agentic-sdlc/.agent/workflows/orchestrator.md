---
description: Master SDLC Orchestrator - End-to-end automation from requirements to verification.
---
# Agentic SDLC Orchestrator

**Goal:** Automate the entire SDLC by chaining specialized agent workflows in a disciplined, spec-driven sequence.

## WORKFLOW ARCHITECTURE

This master workflow coordinates the 5 core phases of the Agentic SDLC:

1. **Analysis** → 2. **Architecture** → 3. **Backlog** → 4. **Implementation** → 5. **Verification**

---

## EXECUTION SEQUENCE

### Phase 1: Business Analysis & Requirements
1. **Trigger Phase 1**: Act as the **BA Agent** and execute [01-analysis.md](file:///Users/amansabir/Documents/workspace/antigravity/agentic-sdlc/.agent/workflows/01-analysis.md).
2. **Halt**: Wait for user approval of the PRD link in Google Docs.

### Phase 2: Technical Architecture
1. **Trigger Phase 2**: Use the **Architect Agent** to execute [02-architecture.md](file:///Users/amansabir/Documents/workspace/antigravity/agentic-sdlc/.agent/workflows/02-architecture.md).
2. **Design Review**: Ensure the architecture doc is stored and linked correctly.

### Phase 3: Backlog Generation
1. **Trigger Phase 3**: Use the **BA Agent** to execute [03-backlog.md](file:///Users/amansabir/Documents/workspace/antigravity/agentic-sdlc/.agent/workflows/03-backlog.md).
2. **Review**: Ensure the user approves the `proposed_stories.md` artifact before pushing to Jira.

### Phase 4: Development (TDD)
1. **Story Selection**: Prompt the user to select one of the Jira stories for implementation.
2. **Trigger Phase 4**: Use the **Developer Agent** to execute [04-implementation.md](file:///Users/amansabir/Documents/workspace/antigravity/agentic-sdlc/.agent/workflows/04-implementation.md) for the selected story.

### Phase 5: QA & Verification
1. **Trigger Phase 5**: Use the **Tester Agent** to execute [05-verification.md](file:///Users/amansabir/Documents/workspace/antigravity/agentic-sdlc/.agent/workflows/05-verification.md).
2. **Record Evidence**: Ensure the browser recording and results are stored in Google Drive.

---

## COMPLETION
Once all phases are complete, provide a final summary report to the user including links to all Specs (PRD, Architecture, Jira stories) and the Verification Artifacts.

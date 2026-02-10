---
description: Stage 2 - Generate technical architecture and system design.
---
# Step 2: Technical Design & Architecture

## Objective
Generate a technical design based on the PRD.

## Instructions
1.  **Analyze**: Use the **Architect Agent** persona to read the PRD from Google Docs.
2.  **Design**: Generate technical specifications (System Architecture, Data Schema, API endpoints).
3.  **Document Creation**:
    - Call `google-docs.create_document` (or append to PRD) to create `[Project Name] - Architecture`.
    - Write the architectural design to the document.
4.  **Interface Specification**:
    - **OpenAPI Spec**: Generate a formal `openapi.yaml` file that defines all endpoints, request/response models, and authentication requirements.
    - Store the `openapi.yaml` in the project root or specified docs directory.
5.  **Visuals & Diagrams**:
    - **Data Flow Diagram (DFD)**: Use the [create-excalidraw-dataflow](file:///.agent/workflows/create-excalidraw-dataflow.md) workflow to visualize how data moves through the system.
    - **Component Diagram**: Use the [create-excalidraw-diagram](file:///.agent/workflows/create-excalidraw-diagram.md) workflow to design the high-level software components and their interactions.
    - **Architecture Visualization**: Use **Nano Banana Pro** (via `generate_image`) to create a high-fidelity visual representation of the system architecture.
    - Include these diagrams in the [Project Name] - Architecture document.
6.  **Review**: Present the document, diagrams, and OpenAPI spec to the team for approval.

# Project Context: Steam Game Official Website

## Overview
This project is the official website for a Steam game.

## Technology Stack
- **Framework:** Next.js
- **Language:** TypeScript
- **Deployment:** Static Export (SSG)

## Constraints & Requirements
1.  **Static Deployment:**
    -   The application must be strictly static.
    -   **NO** Server-Side Rendering (SSR) or Node.js runtime features.
    -   Must use `output: 'export'` configuration.
2.  **Quality Control:**
    -   **Modular Development:** Develop one module/feature at a time.
    -   **Mandatory Checks:** After generating any module, **MUST** run linting and ensure successful compilation before moving to the next task.
    -   **Strict verification:** No broken code should be left behind between steps.

## Development Mode
- **Plan-then-Do:** Always analyze and propose a plan for the specific module/feature before writing the code.

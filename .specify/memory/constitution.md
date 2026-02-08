<!--
SYNC IMPACT REPORT
==================
Version Change: [TEMPLATE] → 1.2.0
Date: 2026-02-08

Modified Principles:
- NEW: Spec-Driven Development
- NEW: AI-Assisted Implementation
- NEW: Iterative Refinement
- NEW: Phase-by-Phase Evolution
- NEW: Clean Architecture

Added Sections:
- Key Standards (SpecKitPlus Workflow, Technology Stack, Full-Stack Data Integrity, Security and Auth, AI Agent Governance)
- Workflow Rules

Templates Requiring Updates:
✅ spec-template.md - Aligned (user stories with priorities, independent testing)
✅ plan-template.md - Aligned (constitution check gate, technical context)
✅ tasks-template.md - Aligned (user story organization, test-first approach)

Follow-up TODOs:
- RATIFICATION_DATE marked as TODO - needs historical date or approval date
-->

# Todo App Hackathon Constitution

## Core Principles

### I. Spec-Driven Development

No code shall be written without approved specifications. All development MUST follow the sequence: specify → plan → task → implement.

**Rationale**: Prevents scope creep, ensures alignment with requirements, and maintains traceability from user needs to implementation. Specifications serve as the single source of truth for what needs to be built.

### II. AI-Assisted Implementation

All code MUST be generated via Claude Code. Manual coding without proper specification is prohibited.

**Rationale**: Ensures consistency, leverages AI capabilities for rapid development, and maintains adherence to specifications. Human developers focus on design and validation rather than manual coding.

### III. Iterative Refinement

Specifications MUST be refined iteratively until correct output is achieved through feedback loops.

**Rationale**: Acknowledges that perfect specifications are rare on first attempt. Iteration allows for discovery of edge cases, clarification of ambiguities, and validation of assumptions before implementation.

### IV. Phase-by-Phase Evolution

Each phase (Console → Web/DB → AI) MUST build on the previous one. Sequential development ensures continuity.

**Rationale**: Prevents big-bang integration failures. Each phase delivers working functionality that can be validated before adding complexity. Enables incremental value delivery and risk reduction.

### V. Clean Architecture

Systems MUST follow modular design with clear separation between Frontend (Next.js), Backend (FastAPI), and Database (PostgreSQL).

**Rationale**: Separation of concerns enables independent testing, parallel development, and technology substitution. Clear boundaries reduce coupling and improve maintainability.

## Key Standards

### SpecKitPlus Workflow

The SpecKitPlus workflow MUST be followed strictly for all development activities. All features MUST progress through: `/sp.specify` → `/sp.plan` → `/sp.tasks` → `/sp.implement`.

**Enforcement**: Pull requests without corresponding specification artifacts SHALL be rejected.

### Technology Stack

The following technology stack is MANDATORY for this project:

- **Backend**: Python 3.14+ with FastAPI, SQLModel, Uvicorn
- **Frontend**: TypeScript with Next.js 16+, Tailwind CSS 4
- **Database**: Neon PostgreSQL with asyncpg driver
- **AI (Phase 3)**: LangGraph or OpenAI SDK

**Rationale**: Standardization reduces cognitive load, enables code reuse, and ensures team members can contribute across components.

### Full-Stack Data Integrity

- All database schema changes MUST be defined in SQLModel models first
- The backend MUST target the `phase2` schema to ensure isolation from other projects
- API responses MUST follow a consistent JSON structure with proper error codes
- Database migrations MUST be versioned and reversible

**Rationale**: Schema-first approach prevents drift between code and database. Schema isolation prevents cross-project contamination. Consistent API contracts enable reliable frontend integration.

### Security and Auth

- **JWT**: All protected routes MUST require a valid Bearer Token in the Authorization header
- **Bcrypt**: Passwords MUST be hashed with bcrypt (minimum 10 rounds). Plain text storage is STRICTLY PROHIBITED
- **Secrets**: Environment variables MUST be used for `DATABASE_URL`, `JWT_SECRET`, and all sensitive configuration. Hardcoding secrets is STRICTLY PROHIBITED and grounds for immediate rejection
- **Validation**: All user input MUST be validated at API boundaries before processing

**Rationale**: Security is non-negotiable. JWT provides stateless authentication. Bcrypt is industry-standard for password hashing. Environment variables prevent credential leakage in version control.

### AI Agent Governance (Phase 3)

- **Tool-Calling**: AI Agents MUST interact with data via defined tools (MCP), not direct string manipulation of the database
- **Safety**: Agents MUST verify `user_id` ownership before modifying or deleting any task
- **Audit**: All AI agent actions MUST be logged with user context and timestamp
- **Fallback**: System MUST gracefully handle AI failures without data corruption

**Rationale**: Prevents AI agents from bypassing security controls. Tool-based interaction provides audit trail and enables permission enforcement. Ownership verification prevents unauthorized data access.

## Workflow Rules

All development MUST follow this command sequence:

1. **`/sp.constitution`** - Defines principles and governance (this document)
2. **`/sp.specify`** - Defines requirements and user stories with priorities
3. **`/sp.plan`** - Defines architecture, technical approach, and design artifacts
4. **`/sp.tasks`** - Generates actionable, dependency-ordered task list
5. **`/sp.implement`** - Executes tasks with validation gates

**Checkpoints**:
- After `/sp.specify`: User approval required before planning
- After `/sp.plan`: Constitution check MUST pass before task generation
- After `/sp.tasks`: Task review required before implementation
- During `/sp.implement`: Tests MUST fail before implementation (if tests requested)

**Parallel Work**: User stories SHOULD be designed for independent implementation to enable parallel development once foundational infrastructure is complete.

## Governance

### Amendment Process

This constitution supersedes all other development practices. Amendments require:

1. Documented rationale for the change
2. Impact analysis on existing specifications and code
3. Approval from project stakeholders
4. Migration plan for affected artifacts
5. Version bump following semantic versioning

### Versioning Policy

- **MAJOR**: Backward incompatible governance changes or principle removals
- **MINOR**: New principles added or materially expanded guidance
- **PATCH**: Clarifications, wording improvements, non-semantic refinements

### Compliance Review

All pull requests and code reviews MUST verify compliance with this constitution. Violations MUST be documented in the Complexity Tracking section of `plan.md` with explicit justification.

### Runtime Guidance

For day-to-day development guidance, refer to `CLAUDE.md` in the repository root. That file provides operational instructions for AI agents working within this constitutional framework.

**Version**: 1.2.0 | **Ratified**: TODO(RATIFICATION_DATE): Needs approval date | **Last Amended**: 2026-02-08

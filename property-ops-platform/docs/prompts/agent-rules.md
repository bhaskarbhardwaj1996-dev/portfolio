# Agent Rules for Future Implementation

## Scope Discipline
- Stay within the property operations and maintenance domain.
- Do not introduce CRM, rent, billing, or generic support features unless explicitly approved.
- Keep every change tied to practical operations workflows.

## Efficiency Rules
- Prefer small, well-scoped changes over broad rewrites.
- Avoid creating unnecessary files, abstractions, or speculative modules.
- Favor simple implementations that can be extended later.

## Product Rules
- Design for non-technical client teams and operations users.
- Optimize for clarity, speed, and reliability over novelty.
- Keep workflows understandable and usable in day-to-day operations.

## Architecture Rules
- Preserve a simple foundation that can evolve without major rework.
- Do not over-engineer for enterprise complexity in early phases.
- Favor proven patterns and straightforward data models.

## Documentation Rules
- When changing scope, update the relevant product or architecture document.
- Keep documentation concise and implementation-oriented.
- Capture decisions, constraints, and assumptions clearly.

## Implementation Guardrails
- Do not propose UI screens in detail unless the request explicitly requires it.
- Do not generate database schema unless asked for architecture planning.
- Do not jump to implementation before the relevant documentation is aligned.

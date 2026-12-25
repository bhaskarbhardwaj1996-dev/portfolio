# Decision Log

## ADR Format
Each architecture decision should record:
- Title
- Context
- Decision
- Consequences
- Status

## Initial Decisions

### ADR-001: Build a focused operations and maintenance platform
Status: Accepted
Context: The product must serve property operations workflows for multi-property teams without becoming a CRM or rent-management system.
Decision: Build a standalone platform centered on work tracking, maintenance coordination, and operational visibility.
Consequences: The product stays focused and easier to deliver in MVP, but it will not cover unrelated real estate workflows.

### ADR-002: Keep the MVP lean and practical
Status: Accepted
Context: The team is small and will iterate over time with limited AI assistance.
Decision: Prioritize core issue tracking, maintenance coordination, ownership, and visibility in MVP.
Consequences: Early delivery is faster, but advanced analytics and complex automation are deferred.

### ADR-003: Favor simple, extensible architecture
Status: Accepted
Context: The platform needs to grow later without major rework.
Decision: Start with a straightforward foundation and keep modules clearly separated.
Consequences: The first version may be less feature-rich, but it is easier to extend and maintain.

### ADR-004: Assume an India-first go-to-market posture
Status: Accepted
Context: The initial product must fit how property teams in India often coordinate work across sites, vendors, and client stakeholders.
Decision: Prioritize practical usability, simple workflows, and clear accountability over heavy customization.
Consequences: The product will feel more relevant to the target market, but it may not be optimized for highly specialized international workflows at first.

### ADR-005: Keep the MVP web-first
Status: Accepted
Context: The first release should be usable quickly by operations teams without requiring a large mobile or field-operations rollout.
Decision: Focus the MVP on web-based operations workflows and portal-style access.
Consequences: The product will be faster to launch, but mobile-first field use is deferred.

### ADR-006: Keep the product operations-focused
Status: Accepted
Context: The platform should solve execution and coordination pain rather than expand into unrelated property-management functions.
Decision: Keep the product centered on issue handling, maintenance work, vendor coordination, and operational visibility.
Consequences: The product remains commercially focused, but broader ERP-style capabilities are not part of the first phase.

### ADR-007: Include preventive maintenance in basic form in MVP
Status: Accepted
Context: Property teams need recurring upkeep and scheduled follow-up, not only reactive issue handling.
Decision: Include basic preventive maintenance tracking in the MVP.
Consequences: The MVP becomes more practical for real estate operations, while advanced asset lifecycle planning remains future work.

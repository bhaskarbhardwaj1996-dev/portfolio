# RBAC Policy Matrix

## Assumption
The application will use a small set of internal roles mapped from Auth0 claims. Authorization is enforced in the API and mirrored in the UI route guards.

| Role | Resource | Action | Allowed / Denied | Conditions | Audit Required |
| --- | --- | --- | --- | --- | --- |
| Super Admin | companies | create | Allowed | No conditions | Yes |
| Super Admin | companies | update | Allowed | Any company | Yes |
| Super Admin | users | create | Allowed | Any company | Yes |
| Super Admin | work_orders | close | Allowed | Any scope | Yes |
| Company Admin | properties | create | Allowed | Within company | Yes |
| Company Admin | vendors | create | Allowed | Within company | Yes |
| Company Admin | users | assign_role | Allowed | Within company | Yes |
| Central Operations Head | tickets | view | Allowed | All visible properties in portfolio | No |
| Central Operations Head | work_orders | reassign | Allowed | Any visible property | Yes |
| Property Manager | tickets | create | Allowed | Assigned properties only | Yes |
| Property Manager | work_orders | create | Allowed | Assigned properties only | Yes |
| Property Manager | work_orders | close | Allowed | Assigned properties only | Yes |
| Site Supervisor | incidents | create | Allowed | Assigned sites only | Yes |
| Site Supervisor | incidents | close | Allowed | Assigned sites only | Yes |
| Helpdesk Executive | tickets | create | Allowed | Helpdesk queue and property scope | Yes |
| Helpdesk Executive | tickets | assign | Allowed | Assigned property scope | Yes |
| Helpdesk Executive | tickets | close | Denied | Critical incidents require supervisor approval | Yes |
| Maintenance Lead | work_orders | create | Allowed | Assigned properties or maintenance scope | Yes |
| Maintenance Lead | vendors | approve | Allowed | Within company | Yes |
| Technician | work_orders | update | Allowed | Only assigned work orders | Yes for safety changes |
| Technician | work_orders | submit_proof | Allowed | Only assigned work orders | Yes |
| Vendor | assignments | accept | Allowed | Only assigned to vendor | Yes |
| Vendor | work_orders | submit_completion | Allowed | Only assigned dispatches | Yes |
| Resident | tickets | create | Allowed | Own property or unit only | Yes |
| Resident | tickets | view | Allowed | Own submitted cases only | No |
| Auditor | audit_events | view | Allowed | Permitted scope only | Yes |
| Auditor | work_orders | view | Allowed | Permitted scope only | No |
| Any role | attachments | upload | Allowed | Only if parent entity is visible | Yes for sensitive items |
| Any role | notifications | read | Allowed | Own notifications only | No |

## Enforcement Notes
- Route guards should block UI actions even when the API is not called.
- The API should enforce permission checks at the service layer as the final guard.
- Deny-by-default rules should apply to all unknown or missing role mappings.
- Cross-company access should require an explicit grant and create an audit event when used.

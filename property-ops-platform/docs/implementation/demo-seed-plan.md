# Demo Seed Plan

## Goal
Create a realistic pilot dataset for one company with 2 to 3 properties. The seed should be sufficient to demonstrate tickets, incidents, work orders, vendor dispatch, SLA escalation, and dashboard visibility without requiring full production data.

## Company and Property Setup
- Company: Horizon Property Group
- Properties:
  - North Tower
  - Riverside Residence
  - Harbor Offices

## Sample Users by Role
- Super Admin: Nina Patel
- Company Admin: Daniel Brooks
- Central Operations Head: Priya Shah
- Property Manager: Omar Hassan
- Site Supervisor: Leila Gomez
- Helpdesk Executive: Samuel Chen
- Maintenance Lead: Malik Reed
- Technician: Tarek Mendez
- Vendor: BrightLine Services
- Resident: Amina Yusuf

## Sample Vendors
- BrightLine Services: plumbing and general maintenance
- SafeGuard Electrical: electrical and safety inspections
- Harbor HVAC: HVAC and climate control
- GreenSpace Facilities: cleaning and housekeeping

## Sample Assets
- North Tower: HVAC unit 1, main water pump, elevator control panel
- Riverside Residence: boiler room sensor, access gate controller, rooftop HVAC unit
- Harbor Offices: backup generator, fire panel, restroom plumbing line

## Sample Open Tickets
- North Tower: leaking kitchen sink reported by resident, priority high
- Riverside Residence: noisy HVAC unit affecting two apartments, priority medium
- Harbor Offices: access card failure affecting front desk, priority high

## Sample Incidents
- North Tower: water leak near service corridor, severity high, safety risk true
- Riverside Residence: power flicker in common area, severity medium
- Harbor Offices: security alarm false trigger, severity medium

## Sample Work Orders
- Water leak containment and repair at North Tower
- HVAC service call at Riverside Residence
- Access card system check at Harbor Offices

## Sample SLA Scenarios
- One urgent ticket with due time within 30 minutes and an escalation warning triggered at 70 percent of SLA
- One standard work order that becomes overdue by 2 hours and enters escalation state
- One vendor dispatch that is rejected once and re-routed automatically

## Sample Dashboard Metrics
- 6 open work items
- 2 overdue work orders
- 1 critical incident in monitoring state
- 2 completed work orders with proof attached
- 1 vendor dispatch pending acceptance
- 1 preventive task due this week

## Seed Notes
- Seed data should include realistic comments, attachments, and status history so the UI can demonstrate audit trails.
- Use realistic timestamps so SLA warnings and overdue views are meaningful in the demo environment.
- Ensure that each record is scoped to Horizon Property Group and the correct property.

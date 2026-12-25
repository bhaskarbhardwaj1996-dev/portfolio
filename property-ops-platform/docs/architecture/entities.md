# Core Business Entities

## Portfolio
Represents a collection of properties or projects managed together.
Relationship: contains many properties and shared operational views.

## Property
Represents a physical site, building, or asset under operational management.
Relationship: belongs to a portfolio and can have many work items.

## Work Item
Represents an issue, service request, maintenance task, or work order.
Relationship: belongs to a property and may be assigned to a user or vendor.

## Work Order
Represents a structured maintenance or operational task that requires follow-up and closure.
Relationship: is a type of work item with status, owner, due date, and completion history.

## User
Represents an internal operator, manager, or client team member using the platform.
Relationship: creates, owns, or updates work items and belongs to one or more roles.

## Vendor
Represents an external maintenance or service partner.
Relationship: can be assigned to many work items and may complete work against them.

## Activity Record
Represents an operational update, note, status change, or action history on a work item.
Relationship: belongs to a work item and a user.

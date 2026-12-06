
# Functional Requirements

| ID | Requirement | Priority |
|---|---|---|
| FR-01 | Create a customer request | High |
| FR-02 | Display incoming requests | High |
| FR-03 | Classify requests | High |
| FR-04 | Retrieve customer information | High |
| FR-05 | Generate response drafts | High |
| FR-06 | Require approval for sensitive actions | High |
| FR-07 | Record agent activities | High |
| FR-08 | Display request history | Medium |
| FR-09 | Run operational health checks | Medium |
| FR-10 | Evaluate agent responses | Medium |

## Non-Functional Requirements

- The system must use modular architecture.
- API credentials must never be exposed in frontend code.
- All initial customer data must be synthetic.
- Sensitive actions must require human approval.
- Errors must be logged.
- Core business logic must be testable.
- The application must support local development through documented instructions.

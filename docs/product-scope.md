
# Product Scope

## 1. Product Vision

Build a modular platform that demonstrates how AI agents can assist business operations through integrations, automation, and controlled workflows.

## 2. Target Users

- Customer support employees
- Operations teams
- Business administrators

## 3. Main Workflow

1. A customer request enters the system.
2. The system classifies the request.
3. Relevant customer and order information is retrieved.
4. An AI provider prepares a response draft.
5. Sensitive actions are submitted for human approval.
6. The system records all relevant actions.

## 4. MVP Scope

The first working version will support:

- Creating and viewing customer requests
- Classifying requests
- Retrieving synthetic customer data
- Generating response drafts
- Approving or rejecting proposed actions
- Recording activity logs

## 5. Out of Scope

The MVP will not:

- Send real customer emails
- Process real payments or refunds
- Modify real customer accounts
- Execute sensitive actions without human approval
- Use private customer information

## 6. AI Integration Strategy

The initial version will use a MockAIProvider.

The architecture will allow a real LLM provider to be integrated later without changing the core business logic.

Mock responses must always be identified as simulated.

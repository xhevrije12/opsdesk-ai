
# System Architecture

## 1. Overview

OpsDesk AI follows a modular architecture that separates the frontend, backend, AI processing, data storage, and operational infrastructure.

## 2. Current Implementation

- Frontend: React
- Build Tool: Vite
- Language: JavaScript
- Linter: ESLint
- Development Server: Vite

The frontend has been successfully scaffolded and launched locally.

## 3. Planned Architecture

| Component | Technology | Responsibility |
|---|---|---|
| Frontend | React | Operations dashboard |
| Backend | Node.js / Express | REST API and business logic |
| Database | MySQL | Customers, requests and audit logs |
| AI Provider | MockAIProvider initially | Request classification and response drafting |
| Automation | Python | Health checks and operational scripts |
| Containers | Docker | Consistent application environments |
| CI/CD | GitHub Actions | Automated testing |
| Infrastructure | Terraform | Infrastructure as Code |

## 4. Main Request Lifecycle

1. Receive a customer request.
2. Validate and store the request.
3. Classify the request.
4. Retrieve relevant customer information.
5. Generate a response draft.
6. Request human approval for sensitive actions.
7. Record the complete activity history.

## 5. Architecture Principles

- Separation of concerns
- Modular components
- Backend-controlled AI integrations
- Secure environment configuration
- Human oversight
- Structured logging
- Testable business logic

## 6. Security Considerations

- API credentials must remain on the backend.
- Synthetic data will be used during development.
- Sensitive actions require human approval.
- Simulated AI outputs must be clearly identified.

## 7. Current Limitations

The Node.js backend, MySQL database, AI provider, automation scripts and cloud infrastructure have not yet been implemented.

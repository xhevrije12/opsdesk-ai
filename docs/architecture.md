
# OpsDesk AI - System Architecture

## 1. Overview

OpsDesk AI is a modular AI operations platform designed to demonstrate how AI agents can assist business workflows through API integrations, data retrieval, controlled actions, and operational monitoring.

The system separates the frontend, backend, AI processing, data storage, and infrastructure responsibilities.

## 2. Current Implementation

### Frontend
- React 19
- JavaScript
- Vite
- ESLint
- Fetch API
- API connection status management

### Backend
- Node.js
- Express 5
- ES Modules
- REST API
- CORS middleware
- JSON request handling

### Implemented API Endpoint

| Method | Endpoint | Description |
|---|---|---|
| GET | /health | Returns backend service status |

### Frontend-Backend Communication

The React frontend communicates with the Express backend through HTTP requests.

The frontend currently supports:
- Checking backend availability.
- Displaying ONLINE and OFFLINE states.
- Handling connection errors.
- Manually retrying failed requests.

Manual integration tests have verified backend availability, failure detection, and recovery.

## 3. Planned Architecture Components

| Component | Technology | Responsibility |
|---|---|---|
| Frontend | React | Operations dashboard |
| Backend | Node.js / Express | API and business logic |
| Database | MySQL | Customers, requests and audit logs |
| AI Provider | MockAIProvider initially | Classification and response drafting |
| Agent Tools | JavaScript | Customer and order retrieval |
| Automation | Python | Operational health checks |
| Containers | Docker | Application containerization |
| CI/CD | GitHub Actions | Automated testing and builds |
| Infrastructure | Terraform | Infrastructure as Code |
| Monitoring | Prometheus / Grafana | Metrics and observability |

## 4. Planned Request Lifecycle

1. Receive a customer request.
2. Validate and store the request.
3. Classify the request.
4. Retrieve relevant customer information.
5. Generate a response draft.
6. Request human approval for sensitive actions.
7. Record relevant operations in audit logs.

## 5. Repository Structure

```text
opsdesk-ai/
├── apps/
│   ├── web/
│   │   └── src/
│   │       └── services/
│   └── api/
│       └── src/
│           ├── controllers/
│           ├── routes/
│           ├── app.js
│           └── server.js
├── automation/
├── infrastructure/
├── tests/
└── docs/
```

## 6. Engineering Principles

- Separation of concerns.
- Modular and maintainable code.
- Backend-controlled AI integrations.
- Secure configuration and credential handling.
- Testable business logic.
- Structured logging and error handling.
- Human oversight for sensitive actions.
- Transparent AI behavior.

## 7. Security Considerations

- Use synthetic customer data during development.
- Never expose API credentials in frontend code.
- Store secrets in environment variables.
- Require human approval for sensitive actions.
- Keep an auditable history of operations.

## 8. Current Limitations

The following components have not yet been implemented:

- MySQL database integration.
- Customer and order management APIs.
- Live LLM integration.
- AI agent tools and workflows.
- Human approval backend.
- Automated AI evaluation.
- Python automation scripts.
- Docker-based deployment.
- CI/CD pipeline.
- Cloud infrastructure.

## 9. Development Status

The React frontend and Express backend are operational and communicate successfully through the health endpoint.

The next development phase focuses on the application dashboard and core business functionality.

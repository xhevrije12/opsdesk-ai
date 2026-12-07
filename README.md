# OpsDesk AI

**A human-supervised AI operations and automation platform.**

OpsDesk AI is an independent portfolio project exploring how AI agents can support business operations through API integrations, structured workflows, data retrieval, human approval, and operational monitoring.

The project focuses on building reliable AI-assisted workflows while keeping sensitive decisions under human control.

## Project Vision

Businesses handle repetitive customer requests that require employees to retrieve information, review business policies, and prepare responses.

OpsDesk AI aims to automate repetitive parts of this process through an integrated platform that combines backend services, AI capabilities, and operational automation.

## Core Features

The planned platform will support:

- Customer request classification
- Customer and order information retrieval
- AI-assisted response drafting
- Human approval for sensitive actions
- Activity and audit logging
- AI evaluation and automated testing
- Python-based operational health checks
- Containerized application deployment
- CI/CD automation

## Technology Stack

| Area | Technology |
|---|---|
| Frontend | React, JavaScript, Vite |
| Code Quality | ESLint |
| Backend | Node.js, Express |
| API Communication | REST, Fetch API |
| Database | MySQL (planned) |
| AI Integration | Mock AI provider initially; live LLM integration planned |
| Automation | Python (planned) |
| Containers | Docker (planned) |
| CI/CD | GitHub Actions (planned) |
| Infrastructure | Terraform (planned) |

## Current Implementation Status

### Completed

- Initialized the GitHub repository and project structure.
- Created the React frontend using Vite.
- Configured ESLint.
- Implemented the Node.js and Express backend.
- Created the `GET /health` endpoint.
- Configured CORS for local frontend-backend communication.
- Integrated the React frontend with the Express API using the Fetch API.
- Implemented frontend connection states: checking, online, and offline.
- Added error handling and manual connection retry.
- Verified backend availability, failure detection, and recovery through manual integration tests.

### In Progress

- Dashboard interface and navigation.
- Customer request management.
- Database architecture and implementation.
- AI provider abstraction and request classification.

## Project Architecture

```text
opsdesk-ai/
│
├── apps/
│   ├── web/              # React frontend
│   │   └── src/
│   │       ├── services/
│   │       └── ...
│   │
│   └── api/              # Node.js backend
│       └── src/
│           ├── controllers/
│           ├── routes/
│           ├── app.js
│           └── server.js
│
├── automation/           # Python automation (planned)
├── infrastructure/       # Infrastructure as Code (planned)
├── tests/                # Automated tests (planned)
│
└── docs/
    ├── product-scope.md
    ├── requirements.md
    ├── architecture.md
    └── integration-testing.md
```

## Local Development

### Prerequisites

- Node.js 24+
- npm
- Git

### 1. Clone the repository

```bash
git clone https://github.com/xhevrije12/opsdesk-ai.git
cd opsdesk-ai
```

### 2. Start the backend

```bash
cd apps/api
npm install
npm run dev
```

The API runs at:

`http://localhost:4000`

Health endpoint:

`http://localhost:4000/health`

### 3. Start the frontend

Open a second terminal:

```bash
cd apps/web
npm install
npm run dev
```

The frontend runs at:

`http://localhost:5173`

### 4. Verify the integration

Open the frontend dashboard and check the backend connection.

The dashboard should display the API connection status.

## Engineering Principles

- Separation of concerns and modular architecture.
- Clear separation between frontend and backend.
- Secure handling of configuration and credentials.
- Testable business logic.
- Structured error handling and logging.
- Human oversight for sensitive AI actions.
- Transparent AI behavior and evaluation.
- Incremental development with documented changes.

## AI Integration Strategy

The initial implementation will use a clearly identified `MockAIProvider` for development and testing.

The architecture will support future integration with a real Large Language Model provider without tightly coupling AI logic to the application.

Simulated AI outputs will never be presented as real model-generated responses.

## Security and Data Handling

- Only synthetic customer data will be used.
- API credentials must remain on the backend.
- Environment variables must not be committed to Git.
- Sensitive actions must require human approval.
- The system will record relevant operations for auditability.

## Project Roadmap

1. Project foundation and requirements.
2. React and Node.js application setup.
3. Operations dashboard.
4. MySQL database and REST API.
5. AI provider abstraction and request classification.
6. Agent tools and customer data retrieval.
7. Human approval workflow.
8. Audit logging and observability.
9. AI evaluation and automated testing.
10. Python automation.
11. Docker containerization.
12. GitHub Actions CI/CD.
13. Terraform and cloud deployment preparation.

## Project Disclaimer

OpsDesk AI is an independent educational and portfolio project developed using synthetic data.


# Frontend and Backend Integration Testing

## 1. Objective

Verify communication between the React frontend and Node.js Express backend.

## 2. Local Services

| Service | URL | Port |
|---|---|---|
| React Frontend | http://localhost:5173 | 5173 |
| Express Backend | http://localhost:4000 | 4000 |
| Health Endpoint | http://localhost:4000/health | 4000 |

## 3. Test Cases

### Test 1: Backend Available

- Start the Express server.
- Open the React dashboard.
- Click Check connection.
- Expected: API status is ONLINE.

Result: PASSED

### Test 2: Backend Unavailable

- Stop the Express server.
- Click Check connection.
- Expected: API status changes to OFFLINE.

Result: PASSED

### Test 3: Backend Recovery

- Restart the Express server.
- Click Check connection again.
- Expected: API status returns to ONLINE.

Result: PASSED

## 4. Implementation Details

- React communicates with Express using HTTP requests.
- The Fetch API handles communication.
- CORS restricts local frontend access.
- API errors are handled by the frontend.
- Connection checks can be manually retried.

## 5. Current Limitations

- No automatic periodic health checks.
- No production cloud deployment.
- No live LLM provider connected yet.

## 6. Conclusion

The React frontend and Express backend successfully communicate through the health endpoint.

Both backend failure detection and recovery have been manually tested.

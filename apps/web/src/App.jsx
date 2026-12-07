
import { useEffect, useState } from "react";
import { getApiHealth } from "./services/healthService";
import "./App.css";

function App() {
  // Store the backend connection status.
  const [health, setHealth] = useState({
    status: "checking",
    data: null,
    error: null,
  });

  // Used to trigger a new health check.
  const [retryCount, setRetryCount] = useState(0);

  // Synchronize the React component with the backend API.
  useEffect(() => {
    const controller = new AbortController();

    getApiHealth({ signal: controller.signal })
      .then((data) => {
        setHealth({
          status: "online",
          data,
          error: null,
        });
      })
      .catch((error) => {
        if (error.name !== "AbortError") {
          setHealth({
            status: "offline",
            data: null,
            error: error.message,
          });
        }
      });

    return () => {
      controller.abort();
    };
  }, [retryCount]);

  // Handle manual connection checks.
  const handleRetry = () => {
    setHealth({
      status: "checking",
      data: null,
      error: null,
    });

    setRetryCount((count) => count + 1);
  };

  return (
    <main className="app-shell">
      <header className="topbar">
        <div className="brand">
          <div className="brand-logo">OD</div>

          <div>
            <p className="eyebrow">OPSDESK AI</p>
            <h1>Operations Platform</h1>
          </div>
        </div>

        <span className="environment">
          LOCAL DEVELOPMENT
        </span>
      </header>

      <section className="main-content">
        <p className="eyebrow">SYSTEM OVERVIEW</p>

        <h2>Service connectivity</h2>

        <p className="description">
          Monitor the connection between the OpsDesk
          frontend and backend services.
        </p>

        <article className={`status-card ${health.status}`}>
          <div className="status-heading">
            <div>
              <p className="card-label">BACKEND API</p>

              <h3>
                {health.status === "checking" &&
                  "Checking connection..."}

                {health.status === "online" &&
                  "API is operational"}

                {health.status === "offline" &&
                  "API is unavailable"}
              </h3>
            </div>

            <span className={`status-badge ${health.status}`}>
              {health.status.toUpperCase()}
            </span>
          </div>

          {health.data && (
            <div className="api-details">
              <p>Service: {health.data.service}</p>
              <p>Status: {health.data.status}</p>
              <p>Uptime: {health.data.uptimeSeconds} seconds</p>
            </div>
          )}

          {health.error && (
            <p className="error-message">{health.error}</p>
          )}

          <button
            className="retry-button"
            onClick={handleRetry}
            disabled={health.status === "checking"}
          >
            Check connection
          </button>
        </article>
      </section>
    </main>
  );
}

export default App;


import { useEffect, useState } from "react";
import { getApiHealth } from "./services/healthService";
import Sidebar from "./components/layout/Sidebar";
import "./App.css";

function App() {
  const [activePage, setActivePage] = useState("Overview");

  const [health, setHealth] = useState({
    status: "checking",
    data: null,
    error: null,
  });

  const [retryCount, setRetryCount] = useState(0);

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

    return () => controller.abort();
  }, [retryCount]);

  const handleRetry = () => {
    setHealth({
      status: "checking",
      data: null,
      error: null,
    });

    setRetryCount((count) => count + 1);
  };

  const renderPage = () => {
    if (activePage !== "Overview") {
      return (
        <section className="module-placeholder">
          <span className="eyebrow">
            {activePage.toUpperCase()}
          </span>

          <h2>{activePage}</h2>

          <p>
            This module will be implemented in a
            future development phase.
          </p>

          <span className="module-status">
            Planned module
          </span>
        </section>
      );
    }

    return (
      <>
        <div className="page-heading">
          <p className="eyebrow">SYSTEM OVERVIEW</p>

          <h2>Operations overview</h2>

          <p className="description">
            Monitor your AI operations platform and
            backend service connectivity.
          </p>
        </div>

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
              <p>
                Uptime: {health.data.uptimeSeconds} seconds
              </p>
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
      </>
    );
  };

  return (
    <div className="app-shell">
      <Sidebar
        activePage={activePage}
        onNavigate={setActivePage}
      />

      <div className="app-main">
        <header className="topbar">
          <div>
            <p className="eyebrow">WORKSPACE</p>
            <h1>{activePage}</h1>
          </div>

          <span className="environment">
            LOCAL DEVELOPMENT
          </span>
        </header>

        <main className="main-content">
          {renderPage()}
        </main>
      </div>
    </div>
  );
}

export default App;

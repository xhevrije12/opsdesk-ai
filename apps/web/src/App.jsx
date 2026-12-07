
import { useEffect, useState } from "react";

import { getApiHealth } from "./services/healthService";
import Sidebar from "./components/layout/Sidebar";
import Dashboard from "./components/dashboard/Dashboard";

import "./App.css";

function App() {
  const [activePage, setActivePage] = useState("Overview");

  const [health, setHealth] = useState({
    status: "checking",
    data: null,
    error: null,
  });

  const [retryCount, setRetryCount] = useState(0);

  // Check backend API health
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

  // Retry backend connection
  const handleRetry = () => {
    setHealth({
      status: "checking",
      data: null,
      error: null,
    });

    setRetryCount((count) => count + 1);
  };

  // Render the selected page
  const renderPage = () => {
    if (activePage === "Overview") {
      return (
        <Dashboard
          health={health}
          onRetry={handleRetry}
        />
      );
    }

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

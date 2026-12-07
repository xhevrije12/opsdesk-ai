
function Dashboard({ health, onRetry }) {
  return (
    <>
      <section className="page-heading">
        <p className="eyebrow">SYSTEM OVERVIEW</p>

        <h2>Operations overview</h2>

        <p className="description">
          Monitor your AI operations platform and
          backend service connectivity.
        </p>
      </section>

      <section
        className="dashboard-grid"
        aria-label="Dashboard overview"
      >
        {/* Backend API health */}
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
            onClick={onRetry}
            disabled={health.status === "checking"}
          >
            Check connection
          </button>
        </article>

        {/* Future request overview */}
        <article className="dashboard-panel">
          <div className="dashboard-panel-heading">
            <div>
              <p className="card-label">WORK QUEUE</p>
              <h3>Request overview</h3>
            </div>

            <span className="module-status">Coming soon</span>
          </div>

          <p className="panel-description">
            Customer requests and their processing
            status will appear here.
          </p>
        </article>

        {/* Future AI activity */}
        <article className="dashboard-panel dashboard-panel-wide">
          <div className="dashboard-panel-heading">
            <div>
              <p className="card-label">AUTOMATION</p>
              <h3>Agent activity</h3>
            </div>

            <span className="module-status">Coming soon</span>
          </div>

          <p className="panel-description">
            AI classification, drafted responses and
            automation events will be displayed here.
          </p>
        </article>
      </section>
    </>
  );
}

export default Dashboard;

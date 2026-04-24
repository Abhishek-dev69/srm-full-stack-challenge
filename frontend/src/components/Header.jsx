function Header({ apiBaseUrl }) {
  return (
    <header className="hero-card">
      <div className="hero-copy">
        <p className="eyebrow">SRM Full Stack Engineering Challenge</p>
        <h1>Hierarchy Intelligence Dashboard</h1>
        <p className="hero-text">
          Submit node relationships, validate edge quality, and inspect the processed hierarchy response
          exactly as the evaluator will.
        </p>
      </div>

      <div className="hero-meta">
        <div className="pill">REST API: POST /bfhl</div>
        <div className="pill pill-accent">GET /health</div>
        <div className="api-badge">
          <span>API base URL</span>
          <strong>{apiBaseUrl}</strong>
        </div>
      </div>
    </header>
  );
}

export default Header;


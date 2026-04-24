function ResponseJson({ response }) {
  if (!response) {
    return null;
  }

  return (
    <section className="panel-card">
      <div className="panel-header">
        <div>
          <p className="section-label">Raw Output</p>
          <h2>JSON response</h2>
        </div>
      </div>

      <pre className="json-viewer">{JSON.stringify(response, null, 2)}</pre>
    </section>
  );
}

export default ResponseJson;


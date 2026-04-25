import LoadingButton from "./LoadingButton";

function InputPanel({
  value,
  onChange,
  onSubmit,
  onFillSample,
  onReset,
  isLoading,
  isWarmingUp,
  parsedCount,
}) {
  return (
    <section className="panel-card">
      <div className="panel-header">
        <div>
          <p className="section-label">Input</p>
          <h2>Node relationships</h2>
        </div>
        <span className="counter-chip">{parsedCount} parsed entries</span>
      </div>

      <form onSubmit={onSubmit} className="input-form">
        <label className="field-label" htmlFor="edge-input">
          Enter comma-separated or line-separated edges
        </label>

        <textarea
          id="edge-input"
          className="edge-textarea"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={"A->B\nA->C\nB->D"}
          rows={14}
          spellCheck="false"
        />

        <p className="input-hint">
          Valid examples: <code>A-&gt;B</code>, <code>A-&gt;C</code>, <code>B-&gt;D</code>. Empty separators are
          ignored in the frontend preview, while backend validation handles the submitted payload safely.
        </p>

        {isWarmingUp ? (
          <p className="input-hint input-hint-status">
            Waking the hosted backend in the background so the first request returns faster.
          </p>
        ) : null}

        <div className="button-row">
          <LoadingButton type="submit" isLoading={isLoading} className="button-primary">
            Run hierarchy analysis
          </LoadingButton>
          <button type="button" className="button button-secondary" onClick={onFillSample}>
            Fill sample
          </button>
          <button type="button" className="button button-ghost" onClick={onReset}>
            Reset
          </button>
        </div>
      </form>
    </section>
  );
}

export default InputPanel;

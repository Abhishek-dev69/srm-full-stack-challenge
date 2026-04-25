import { useEffect, useState } from "react";

import { API_BASE_URL, postBfhl, warmUpApi } from "./api/bfhlApi";
import ErrorMessage from "./components/ErrorMessage";
import Header from "./components/Header";
import HierarchyCard from "./components/HierarchyCard";
import InputPanel from "./components/InputPanel";
import ResponseJson from "./components/ResponseJson";
import SummaryCards from "./components/SummaryCards";
import { SAMPLE_INPUT, parseInput } from "./utils/parseInput";

function App() {
  const [inputValue, setInputValue] = useState(SAMPLE_INPUT);
  const [response, setResponse] = useState(null);
  const [errorState, setErrorState] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isWarmingUp, setIsWarmingUp] = useState(false);

  const parsedEntries = parseInput(inputValue);

  useEffect(() => {
    let isActive = true;

    const primeBackend = async () => {
      setIsWarmingUp(true);
      await warmUpApi();

      if (isActive) {
        setIsWarmingUp(false);
      }
    };

    const handleWindowFocus = () => {
      void primeBackend();
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState === "visible") {
        void primeBackend();
      }
    };

    void primeBackend();
    window.addEventListener("focus", handleWindowFocus);
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      isActive = false;
      window.removeEventListener("focus", handleWindowFocus);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsLoading(true);
    setErrorState(null);

    try {
      await warmUpApi();
      const payload = { data: parsedEntries };
      const nextResponse = await postBfhl(payload);
      setResponse(nextResponse);
    } catch (error) {
      setResponse(null);
      setErrorState({
        message: error.message,
        statusCode: error.statusCode,
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleFillSample = () => {
    setInputValue(SAMPLE_INPUT);
  };

  const handleReset = () => {
    setInputValue("");
    setResponse(null);
    setErrorState(null);
  };

  return (
    <div className="app-shell">
      <div className="background-orb background-orb-left" />
      <div className="background-orb background-orb-right" />

      <main className="page-layout">
        <Header apiBaseUrl={API_BASE_URL} />

        <div className="content-grid">
          <div className="column-stack">
            <InputPanel
              value={inputValue}
              onChange={setInputValue}
              onSubmit={handleSubmit}
              onFillSample={handleFillSample}
              onReset={handleReset}
              isLoading={isLoading}
              isWarmingUp={isWarmingUp}
              parsedCount={parsedEntries.length}
            />

            <section className="panel-card">
              <div className="panel-header">
                <div>
                  <p className="section-label">Payload Preview</p>
                  <h2>Request body</h2>
                </div>
              </div>

              <pre className="json-viewer">{JSON.stringify({ data: parsedEntries }, null, 2)}</pre>
            </section>
          </div>

          <div className="column-stack">
            <ErrorMessage message={errorState?.message} statusCode={errorState?.statusCode} />
            <SummaryCards summary={response?.summary} />

            {response ? (
              <>
                <section className="panel-card">
                  <div className="panel-header">
                    <div>
                      <p className="section-label">Identity</p>
                      <h2>Submission fields</h2>
                    </div>
                  </div>

                  <div className="identity-grid">
                    <div className="detail-row">
                      <span>User ID</span>
                      <strong>{response.user_id}</strong>
                    </div>
                    <div className="detail-row">
                      <span>Email</span>
                      <strong>{response.email_id}</strong>
                    </div>
                    <div className="detail-row">
                      <span>Roll number</span>
                      <strong>{response.college_roll_number}</strong>
                    </div>
                  </div>
                </section>

                <section className="panel-card">
                  <div className="panel-header">
                    <div>
                      <p className="section-label">Hierarchies</p>
                      <h2>Processed components</h2>
                    </div>
                  </div>

                  <div className="hierarchy-grid">
                    {response.hierarchies.length > 0 ? (
                      response.hierarchies.map((hierarchy, index) => (
                        <HierarchyCard key={`${hierarchy.root}-${index}`} hierarchy={hierarchy} index={index} />
                      ))
                    ) : (
                      <p className="muted-text">No valid components were produced for this payload.</p>
                    )}
                  </div>
                </section>

                <section className="flag-grid">
                  <article className="panel-card flag-card">
                    <div className="panel-header">
                      <div>
                        <p className="section-label">Invalid Entries</p>
                        <h2>{response.invalid_entries.length}</h2>
                      </div>
                    </div>

                    {response.invalid_entries.length > 0 ? (
                      <ul className="tag-list">
                        {response.invalid_entries.map((entry, index) => (
                          <li key={`invalid-${entry}-${index}`} className="tag-item tag-item-invalid">
                            {entry === "" ? '""' : entry}
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="muted-text">No invalid edge entries were found.</p>
                    )}
                  </article>

                  <article className="panel-card flag-card">
                    <div className="panel-header">
                      <div>
                        <p className="section-label">Duplicate Edges</p>
                        <h2>{response.duplicate_edges.length}</h2>
                      </div>
                    </div>

                    {response.duplicate_edges.length > 0 ? (
                      <ul className="tag-list">
                        {response.duplicate_edges.map((entry) => (
                          <li key={`duplicate-${entry}`} className="tag-item tag-item-duplicate">
                            {entry}
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="muted-text">No duplicate edges were detected.</p>
                    )}
                  </article>
                </section>
              </>
            ) : (
              <section className="panel-card placeholder-card">
                <p className="section-label">Ready</p>
                <h2>Run the analysis to inspect the hierarchy response.</h2>
                <p className="hero-text">
                  The dashboard will render summary metrics, hierarchy cards, invalid entries, duplicate edges,
                  and the raw JSON payload in one place.
                </p>
              </section>
            )}

            <ResponseJson response={response} />
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;

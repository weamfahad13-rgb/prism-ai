function ReportPage({ goBack, reportData }) {
  const executiveSummary =
    reportData?.executiveSummary || "No summary generated yet.";

  const keyPoints = reportData?.keyPoints || [];

  const shortSummary =
    executiveSummary.length > 260
      ? executiveSummary.substring(0, 260) + "..."
      : executiveSummary;

  const visibleKeyPoints = keyPoints.slice(0, 5);

  function getFullReportText() {
    return `
PRISM AI - Professional Report

Executive Summary:
${executiveSummary}

Key Points:
${keyPoints.map((point) => `• ${point}`).join("\n")}
`;
  }

  function handleCopyResult() {
    navigator.clipboard.writeText(getFullReportText());
    alert("Result copied");
  }

  function handleDownloadReport() {
    const reportText = getFullReportText();

    const blob = new Blob([reportText], {
      type: "text/plain;charset=utf-8",
    });

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = "prism-ai-report.txt";

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    URL.revokeObjectURL(url);
  }

  return (
    <main className="report-page">
      <button className="report-back-button" onClick={goBack}>
        Back
      </button>

      <h1 className="report-title">professional report</h1>

      <section className="report-cards">
        <div className="report-card">
          <h2>Executive summary</h2>

          <div className="summary-text">
            {shortSummary}
          </div>

          {executiveSummary.length > 260 && (
            <p className="preview-note">
              ...
              <br />
              Full summary available via
              <br />
              <strong>Copy & Download</strong>
            </p>
          )}
        </div>

        <div className="report-card">
          <h2>key point</h2>

          <ul className="key-points-list">
            {visibleKeyPoints.map((point, index) => (
              <li key={index}>{point}</li>
            ))}
          </ul>

          {keyPoints.length > 5 && (
            <p className="preview-note">
              ...
              <br />
              Full key points available via
              <br />
              <strong>Copy & Download</strong>
            </p>
          )}
        </div>
      </section>

      <section className="report-actions">
        <button onClick={handleCopyResult}>copy result</button>
        <button onClick={handleDownloadReport}>Download report</button>
      </section>
    </main>
  );
}

export default ReportPage;
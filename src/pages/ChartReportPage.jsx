function ChartReportPage({ goBack, chartData }) {
  const dataAnalysis =
    chartData?.dataAnalysis || "No data analysis generated yet.";

  const smartInsights =
    chartData?.smartInsights || "No smart insights generated yet.";

  function getChartText() {
    return `Data Analysis:

${dataAnalysis}

Smart Insights:

${smartInsights}`;
  }

  function handleCopyResult() {
    navigator.clipboard.writeText(getChartText());
    alert("Result copied");
  }

  function handleDownloadReport() {
    const blob = new Blob([getChartText()], {
      type: "text/plain;charset=utf-8",
    });

    const url = window.URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = "chart-analysis-report.txt";

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    window.URL.revokeObjectURL(url);
  }

  return (
    <main className="report-page">
      <button className="report-back-button" onClick={goBack}>
        Back
      </button>

      <h1 className="report-title">Chart Analysis</h1>

      <section className="report-cards">
        <div className="report-card">
          <h2>Data analysis</h2>

          <p className="meeting-text">
            {dataAnalysis.length > 220
              ? dataAnalysis.substring(0, 220) + " ..."
              : dataAnalysis}
          </p>

          {dataAnalysis.length > 220 && (
            <p className="preview-note">
              ...
              <br />
              Full analysis available via
              <br />
              <strong>Copy & Download</strong>
            </p>
          )}
        </div>

        <div className="report-card">
          <h2>Smart Insights</h2>

          <p className="meeting-text">
            {smartInsights.length > 220
              ? smartInsights.substring(0, 220) + " ..."
              : smartInsights}
          </p>

          {smartInsights.length > 220 && (
            <p className="preview-note">
              ...
              <br />
              Full insights available via
              <br />
              <strong>Copy & Download</strong>
            </p>
          )}
        </div>
      </section>

      <section className="report-actions">
        <button onClick={handleCopyResult}>
          copy result
        </button>

        <button onClick={handleDownloadReport}>
          Download Report
        </button>
      </section>
    </main>
  );
}

export default ChartReportPage;
import { useState } from "react";
const API_URL = import.meta.env.VITE_API_URL || "https://prism-ai-hzfi.onrender.com";
function ChartPage({ goBack, goToChartReport }) {
  const [chartName, setChartName] = useState("");
  const [chartFile, setChartFile] = useState(null);
  const [loading, setLoading] = useState(false);

  function handleChartChange(event) {
    const file = event.target.files[0];

    if (file) {
      setChartName(file.name);
      setChartFile(file);
    }
  }

  async function handleGenerateAnalysis() {
    if (!chartFile) {
      alert("Please upload a chart image first");
      return;
    }

    setLoading(true);

    const formData = new FormData();
    formData.append("chart", chartFile);

    try {
      const response = await fetch(`${API_URL}/api/analyze-chart`, {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

    if (!response.ok) {
  if (data.error === "USAGE_LIMIT_REACHED") {
    alert("The free analysis limit has been reached. Please try again later to continue using PRISM AI");
  } else {
    alert(data.error || "Something went wrong");
  }

  setLoading(false);
  return;
}

      goToChartReport(data);
    } catch (error) {
      console.error(error);
      alert("Cannot connect to server");
      setLoading(false);
    }
  }

  return (
    <main className="pdf-page">
      <button className="pdf-back-button" onClick={goBack}>
        Back
      </button>

      <label className="pdf-upload-box">
        <input
          type="file"
          accept="image/png,image/jpeg,image/jpg"
          onChange={handleChartChange}
          hidden
        />

        <div className="pdf-icon">📊</div>

        <h2>{chartName ? chartName : "Upload Chart"}</h2>

        <p>
          {chartName ? "Chart selected successfully" : "Drag & Drop or Click"}
        </p>

        {!chartName && <p>Supported: PNG / JPG</p>}
      </label>

      <button
        className="generate-transcript-button"
        onClick={handleGenerateAnalysis}
        disabled={loading}
      >
        {loading ? "Generating..." : "Generate analysis"}
      </button>
    </main>
  );
}

export default ChartPage;
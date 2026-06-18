import { useState } from "react";

const API_URL = import.meta.env.VITE_API_URL || "https://prism-ai-hzfi.onrender.com";

function PdfPage({ goBack, goToReport }) {
  const [fileName, setFileName] = useState("");
  const [pdfFile, setPdfFile] = useState(null);
  const [loading, setLoading] = useState(false);

  function handleFileChange(event) {
    const file = event.target.files[0];

    if (file) {
      setFileName(file.name);
      setPdfFile(file);
    }
  }

  async function handleGenerateReport() {
    if (!pdfFile) {
      alert("Please upload a PDF first");
      return;
    }

    setLoading(true);

    const formData = new FormData();
    formData.append("pdf", pdfFile);

    try {
      const response = await fetch(`${API_URL}/api/analyze-pdf`, {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        if (data.error === "USAGE_LIMIT_REACHED") {
          alert(
            data.message ||
              "The free analysis limit has been reached. Please try again later to continue using PRISM AI."
          );
        } else {
          alert(data.error || "Something went wrong");
        }

        setLoading(false);
        return;
      }

      goToReport(data);
    } catch (error) {
      alert("Cannot connect to server");
      console.error(error);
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
          accept="application/pdf"
          onChange={handleFileChange}
          hidden
        />

        <div className="pdf-icon">📄</div>

        <h2>{fileName ? fileName : "Upload your PDF"}</h2>

        <p>
          {fileName ? "PDF selected successfully" : "Drag & Drop or Click"}
        </p>
      </label>

      <button
        className="generate-report-button"
        onClick={handleGenerateReport}
        disabled={loading}
      >
        {loading ? "Generating..." : "Generate Report"}
      </button>
    </main>
  );
}

export default PdfPage;
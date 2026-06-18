import { useState } from "react";
const API_URL = import.meta.env.VITE_API_URL || "https://prism-ai-hzfi.onrender.com";

function EmailPage({ goBack, goToEmailReport }) {
  const [emailRequest, setEmailRequest] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleGenerateEmail() {
    if (!emailRequest.trim()) {
      alert("Please write your email request first");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(`${API_URL}/api/generate-email`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          emailRequest: emailRequest,
        }),
      });

      const data = await response.json();

     if (!response.ok) {
  if (data.error === "USAGE_LIMIT_REACHED") {
    alert("The free analysis limit has been reached. Please try again later to continue using PRISM AI.");
  } else {
    alert(data.error || "Something went wrong");
  }

  setLoading(false);
  return;
}

      goToEmailReport(data);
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

      <div className="email-request-box">
        <h2>Enter your request...</h2>

        <div className="email-textarea-wrapper">
          <textarea
            placeholder="Write an email asking..."
            value={emailRequest}
            onChange={(e) => setEmailRequest(e.target.value)}
          />

          <span className="email-icon">✉️</span>
        </div>
      </div>

      <button
        className="generate-email-button"
        onClick={handleGenerateEmail}
        disabled={loading}
      >
        {loading ? "Generating..." : "Generate Email"}
      </button>
    </main>
  );
}

export default EmailPage;
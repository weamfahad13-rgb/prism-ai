import { useState } from "react";

const API_URL = import.meta.env.VITE_API_URL || "https://prism-ai-hzfi.onrender.com";

function MeetingPage({ goBack, goToMeetingReport }) {
  const [audioName, setAudioName] = useState("");
  const [audioFile, setAudioFile] = useState(null);
  const [loading, setLoading] = useState(false);

  function handleAudioChange(event) {
    const file = event.target.files[0];

    if (file) {
      setAudioName(file.name);
      setAudioFile(file);
    }
  }

  async function handleGenerateTranscript() {
    if (!audioFile) {
      alert("Please upload an audio file first");
      return;
    }

    setLoading(true);

    const formData = new FormData();
    formData.append("audio", audioFile);

    try {
      const response = await fetch(`${API_URL}/api/analyze-audio`, {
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

      goToMeetingReport(data);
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
          accept="audio/*,video/*,.mp4"
          onChange={handleAudioChange}
          hidden
        />

        <div className="pdf-icon">🎙️</div>

        <h2>{audioName ? audioName : "Upload Audio"}</h2>

        <p>
          {audioName ? "Audio selected successfully" : "Drag & Drop or Click"}
        </p>
      </label>

      <button
        className="generate-transcript-button"
        onClick={handleGenerateTranscript}
        disabled={loading}
      >
        {loading ? "Generating..." : "Generate Transcript"}
      </button>
    </main>
  );
}

export default MeetingPage;
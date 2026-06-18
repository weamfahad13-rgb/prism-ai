function MeetingReportPage({ goBack, meetingData }) {
  const transcript =
    meetingData?.transcript || "No transcript generated yet.";

  const meetingSummary =
    meetingData?.meetingSummary || "No meeting summary generated yet.";

  function getMeetingText() {
    return `Meeting Summary:

${meetingSummary}

Transcript:

${transcript}`;
  }

  function handleCopyText() {
    navigator.clipboard.writeText(getMeetingText());
    alert("Text copied");
  }

  function handleDownloadText() {
    const blob = new Blob([getMeetingText()], {
      type: "text/plain;charset=utf-8",
    });

    const url = window.URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = "meeting-report.txt";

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

      <h1 className="report-title">Meeting Report</h1>

      <section className="report-cards">
        <div className="report-card">
          <h2>Transcript</h2>

          <p className="meeting-text">
            {transcript.length > 220
              ? transcript.substring(0, 220) + " ..."
              : transcript}
          </p>

          {transcript.length > 220 && (
            <p className="preview-note">
              ...
              <br />
              Full transcript available via
              <br />
              <strong>Copy & Download</strong>
            </p>
          )}
        </div>

        <div className="report-card">
          <h2>Meeting Summary</h2>

          <p className="meeting-text">
            {meetingSummary.length > 220
              ? meetingSummary.substring(0, 220) + " ..."
              : meetingSummary}
          </p>

          {meetingSummary.length > 220 && (
            <p className="preview-note">
              ...
              <br />
              Full summary available via
              <br />
              <strong>Copy & Download</strong>
            </p>
          )}
        </div>
      </section>

      <section className="report-actions">
        <button onClick={handleCopyText}>
          copy text
        </button>

        <button onClick={handleDownloadText}>
          Download text
        </button>
      </section>
    </main>
  );
}

export default MeetingReportPage;
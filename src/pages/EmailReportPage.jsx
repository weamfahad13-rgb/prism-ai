function EmailReportPage({ goBack, emailData }) {
  const email =
    emailData?.email || "No email generated yet.";

  const preview =
    email.length > 350
      ? email.substring(0, 350)
      : email;

  function handleCopyEmail() {
    navigator.clipboard.writeText(email);
    alert("Email copied");
  }

  function handleDownloadEmail() {
    const blob = new Blob([email], {
      type: "text/plain;charset=utf-8",
    });

    const url = window.URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = "professional-email.txt";

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    window.URL.revokeObjectURL(url);
  }

  return (
    <main className="report-page">
      <button
        className="report-back-button"
        onClick={goBack}
      >
        Back
      </button>

      <h1 className="report-title">
        Professional Email
      </h1>

      <section className="report-cards">
        <div className="report-card">

          <p className="meeting-text">
            {preview}
          </p>

          {email.length > 350 && (
            <p className="preview-note">
              ...
              <br />
              Full email available via
              <br />
              <strong>Copy Email</strong> or <strong>Download Email</strong>
            </p>
          )}

        </div>
      </section>

      <section className="report-actions">
        <button onClick={handleCopyEmail}>
          Copy email
        </button>

        <button onClick={handleDownloadEmail}>
          Download email
        </button>
      </section>
    </main>
  );
}

export default EmailReportPage;
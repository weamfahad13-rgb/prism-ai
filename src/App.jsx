import { useState } from "react";

import Home from "./pages/Home";
import Services from "./pages/Services";
import PdfPage from "./pages/PdfPage";
import ReportPage from "./pages/ReportPage";
import MeetingPage from "./pages/MeetingPage";
import MeetingReportPage from "./pages/MeetingReportPage";
import EmailPage from "./pages/EmailPage";
import EmailReportPage from "./pages/EmailReportPage";
import ChartPage from "./pages/ChartPage";
import ChartReportPage from "./pages/ChartReportPage";

function App() {
  const [page, setPage] = useState("home");
  const [reportData, setReportData] = useState(null);
  const [meetingData, setMeetingData] = useState(null);
  const [emailData, setEmailData] = useState(null);
  const [chartData, setChartData] = useState(null);

  function handleGoToReport(data) {
    setReportData(data);
    setPage("report");
  }

  function handleGoToMeetingReport(data) {
    setMeetingData(data);
    setPage("meetingReport");
  }

  function handleGoToEmailReport(data) {
    setEmailData(data);
    setPage("emailReport");
  }

  function handleGoToChartReport(data) {
    setChartData(data);
    setPage("chartReport");
  }

  return (
    <>
      {page === "home" && (
        <Home goToServices={() => setPage("services")} />
      )}

      {page === "services" && (
        <Services
          goToPdf={() => setPage("pdf")}
          goToMeeting={() => setPage("meeting")}
          goToEmail={() => setPage("email")}
          goToChart={() => setPage("chart")}
        />
      )}

      {page === "pdf" && (
        <PdfPage
          goBack={() => setPage("services")}
          goToReport={handleGoToReport}
        />
      )}

      {page === "meeting" && (
        <MeetingPage
          goBack={() => setPage("services")}
          goToMeetingReport={handleGoToMeetingReport}
        />
      )}

      {page === "email" && (
        <EmailPage
          goBack={() => setPage("services")}
          goToEmailReport={handleGoToEmailReport}
        />
      )}

      {page === "chart" && (
        <ChartPage
          goBack={() => setPage("services")}
          goToChartReport={handleGoToChartReport}
        />
      )}

      {page === "report" && (
        <ReportPage
          goBack={() => setPage("pdf")}
          reportData={reportData}
        />
      )}

      {page === "meetingReport" && (
        <MeetingReportPage
          goBack={() => setPage("meeting")}
          meetingData={meetingData}
        />
      )}

      {page === "emailReport" && (
        <EmailReportPage
          goBack={() => setPage("email")}
          emailData={emailData}
        />
      )}

      {page === "chartReport" && (
        <ChartReportPage
          goBack={() => setPage("chart")}
          chartData={chartData}
        />
      )}
    </>
  );
}

export default App;
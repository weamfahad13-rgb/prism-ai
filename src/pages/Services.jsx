import logo from "../assets/prism-main.png.png";

function Services({ goToPdf, goToMeeting, goToEmail, goToChart }) {
  return (
    <main className="services-page">
      <div className="left-column">
        <button onClick={goToPdf}>PDF document</button>
        <button onClick={goToMeeting}>Meeting Transcript</button>
        <button onClick={goToChart}>Chart image</button>
        <button onClick={goToEmail}>Email request</button>
      </div>

      <div className="center-column">
        <img src={logo} alt="Prism Logo" />
      </div>

      <div className="right-column output-column">
        <p>Professional report</p>
        <p>Smart summary</p>
        <p>Data analysis</p>
        <p>Ready email</p>
      </div>
    </main>
  );
}

export default Services;
import logo from "../assets/prism-logo.png";

function Home({ goToServices }) {
  return (
    <main className="home-page">
      <section className="hero-card">

        <div className="hero-title">
          <h1>PRISM</h1>
          <p>TRANSFORM CHAOS INTO CLARITY</p>
        </div>

        <div className="prism-icon">
          <img src={logo} alt="Prism Logo" />
        </div>

        <button className="primary-button" onClick={goToServices}>
          GET STARTED
        </button>

      </section>
    </main>
  );
}

export default Home;
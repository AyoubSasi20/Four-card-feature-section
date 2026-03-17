import React from "react";
import "./App.css";
import blueImg from "./assets/images/icon-calculator.svg";
import orangeImg from "./assets/images/icon-karma.svg";
import cyanImg from "./assets/images/icon-supervisor.svg";
import redImg from "./assets/images/icon-team-builder.svg";

const App = () => {
  return (
    <main className="container" aria-label="Four card feature section">
      <header className="header">
        <p className="top">Reliable, efficient delivery</p>
        <h1>Powered by Technology</h1>
        <p>
          Our Artificial Intelligence powered tools use millions of project data
          points to ensure that your project is successful
        </p>
      </header>

      <div className="grid-container" aria-label="Feature cards">
        <section className="cyan">
          <h2>Supervisor</h2>
          <p>Monitors activity to identify project roadblocks</p>
          <img src={cyanImg} alt="Supervisor Icon" />
        </section>

        <section className="red">
          <h2>Team Builder</h2>
          <p>
            Scans our talent network to create the optimal team for your project
          </p>
          <img src={redImg} alt="Team Builder Icon" />
        </section>

        <section className="orange">
          <h2>Karma</h2>
          <p>Regularly evaluates our talent to ensure quality</p>
          <img src={orangeImg} alt="Karma Icon" />
        </section>

        <section className="blue">
          <h2>Calculator</h2>
          <p>
            Uses data from past projects to provide better delivery estimates
          </p>
          <img src={blueImg} alt="Calculator Icon" />
        </section>
      </div>
      <footer>
        <p className="attribution">
          Challenge by{" "}
          <a href="https://www.frontendmentor.io?ref=challenge" target="_blank">
            Frontend Mentor
          </a>
          . Coded by{" "}
          <a href="https://www.frontendmentor.io/profile/AyoubSasi20">Ayoub</a>.
        </p>
      </footer>
    </main>
  );
};

export default App;

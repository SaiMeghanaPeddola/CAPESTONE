import React from "react";

export default function Hero() {
  return (
    <section className="hero container">
      <div className="hero-left">
        <div className="kicker">AI-Powered Learning Platform</div>

        <h1>
          Learn Skills. <br />
          <span className="accent">Level Up.</span> <br />
          Transform Your Future.
        </h1>

        <p className="lead">
          Master in-demand skills with AI tutoring, gamified learning, and
          personalized paths. Join 50,000+ learners building their future today.
        </p>

        <div className="cta-row">
          <button className="btn primary">Start Learning Free →</button>
          <button className="btn outline">▶ Watch Demo</button>
        </div>
      </div>

      <div className="hero-right">
        <div className="card-image">
          <img
            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f"
          />
          <div className="floating xp">🏆 +500 XP</div>
          <div className="floating tutor">
            🤖 AI Tutor
            <br />
            <small>"Great progress! Try this advanced module next..."</small>
          </div>
        </div>
      </div>
    </section>
  );
}

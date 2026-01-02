import "../styles/styles.css";


function Landing() {
  return (
    <>
      {/* HERO SECTION */}
      <section className="hero">
        <div className="hero-left">
          <span className="badge">⚡ AI-Powered Learning Platform</span>

          <h1>
            Learn Skills. <br />
            <span>Level Up.</span> <br />
            Transform Your Future.
          </h1>

          <p>
            Master in-demand skills with AI tutoring, gamified learning,
            and personalized paths. Join 50,000+ learners building their
            future today.
          </p>

          <div className="hero-buttons">
            <a href="/signup" className="btn primary">Start Learning Free →</a>
            <button className="btn outline">▶ Watch Demo</button>
          </div>

          <div className="rating">
            ⭐⭐⭐⭐⭐ <span>4.9/5 from 10,000+ reviews</span>
          </div>
        </div>

        <div className="hero-right">
          <img
            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f"
            alt="Learning"
          />
        </div>
      </section>

      {/* STATS */}
      <section className="stats">
        <div><h2>50K+</h2><p>Active Learners</p></div>
        <div><h2>500+</h2><p>Expert Courses</p></div>
        <div><h2>95%</h2><p>Completion Rate</p></div>
        <div><h2>4.9</h2><p>Average Rating</p></div>
      </section>

      {/* FEATURES */}
      <section className="features">
        <h2>Everything You Need to <span>Succeed in Learning</span></h2>
        <p>Our platform combines cutting-edge technology with proven learning methods.</p>

        <div className="feature-grid">
          <Feature title="AI-Powered Tutoring" desc="Personalized help 24/7 with smart AI tutors." />
          <Feature title="Gamified Learning" desc="Earn XP, badges, and climb leaderboards." />
          <Feature title="AR/VR Experiences" desc="Immersive learning for complex topics." />
          <Feature title="Adaptive Learning" desc="Content that adapts to your progress." />
          <Feature title="Community Learning" desc="Learn together with peers." />
          <Feature title="Skill-Based Paths" desc="Structured real-world skill tracks." />
        </div>
      </section>

      {/* CTA */}
      <section className="cta">
        <h2>Ready to Start Your Learning Journey?</h2>
        <p>Join thousands of learners transforming their careers.</p>
        <a href="/signup" className="btn primary">Get Started for Free →</a>
      </section>
    </>
  );
}

function Feature({ title, desc }) {
  return (
    <div className="feature-card">
      <h3>{title}</h3>
      <p>{desc}</p>
    </div>
  );
}

export default Landing;

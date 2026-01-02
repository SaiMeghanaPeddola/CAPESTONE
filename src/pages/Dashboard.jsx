import React from "react";
import "../styles/dashboard.css";

export default function Dashboard() {
  return (
    <>
      {/* WELCOME BANNER */}
      <div className="welcome-banner">
        <div>
          <h1>Welcome back, PeddolasaiMeghana! 👋</h1>
          <p>Ready to continue your learning journey? You're doing great!</p>
        </div>

        <div className="level-box">
          <span>🔥 0 Days</span>
          <div className="badge">⭐ Level 1 – Novice</div>
          <div className="xp">⚡ 70 XP</div>
        </div>
      </div>

      {/* STATS */}
      <div className="stats-grid">
        <div className="stat-box">
          <h2>4</h2>
          <p>Courses In Progress</p>
        </div>
        <div className="stat-box">
          <h2>70</h2>
          <p>Total XP Earned</p>
        </div>
        <div className="stat-box">
          <h2>0</h2>
          <p>Quizzes Passed</p>
        </div>
        <div className="stat-box">
          <h2>0h</h2>
          <p>Learning Hours</p>
        </div>
      </div>

      {/* CONTENT GRID */}
      <div className="dashboard-content">
        {/* LEFT */}
        <div className="left-column">
          <div className="section">
            <div className="section-header">
              <h3>Continue Learning</h3>
              <span className="view-all">View All</span>
            </div>

            <div className="course-card">
              <img src="https://images.unsplash.com/photo-1581093588401-22f8313ba3d8" />
              <div className="course-info">
                <h4>Complete Python Bootcamp: Zero to Hero</h4>
                <div className="progress-bar">
                  <div className="progress" style={{ width: "60%" }} />
                </div>
                <small>60%</small>
              </div>
            </div>

            <div className="course-card">
              <img src="https://images.unsplash.com/photo-1518770660439-4636190af475" />
              <div className="course-info">
                <h4>React – The Complete Guide</h4>
                <div className="progress-bar">
                  <div className="progress" style={{ width: "20%" }} />
                </div>
                <small>20%</small>
              </div>
            </div>

            <div className="course-card">
              <img src="https://images.unsplash.com/photo-1559027615-5ca8f6f2cd8b" />
              <div className="course-info">
                <h4>UI/UX Design Masterclass</h4>
                <div className="progress-bar">
                  <div className="progress" style={{ width: "5%" }} />
                </div>
                <small>5%</small>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT */}
        <div className="right-column">
          <div className="widget">
            <h3>Weekly Goal</h3>
            <div className="goal-circle">
              <div>
                <h2>0</h2>
                <p>of 300 min</p>
              </div>
            </div>
            <small>300 minutes to go</small>
          </div>

          <div className="widget">
            <h3>Upcoming Deadlines</h3>
            <div className="deadline-item">
              <span className="tag today">Today</span>
              <p>Python Basics Quiz</p>
              <small>Python Fundamentals</small>
            </div>
            <div className="deadline-item">
              <span className="tag tomorrow">Tomorrow</span>
              <p>JavaScript Assignment</p>
              <small>Web Development</small>
            </div>
            <div className="deadline-item">
              <span className="tag later">In 3 days</span>
              <p>React Project</p>
              <small>Frontend Mastery</small>
            </div>
          </div>

          <div className="widget">
            <h3>Leaderboard</h3>
            <div className="leader-row">🥇 toplearner — 12,500 XP</div>
            <div className="leader-row">🥈 student2 — 5,680 XP</div>
            <div className="leader-row">🥉 demo — 2,450 XP</div>
            <div className="leader-row highlight">⭐ You — 70 XP</div>
          </div>
        </div>
      </div>
    </>
  );
}

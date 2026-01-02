import React from "react";
import "../styles/leaderboard.css";

export default function Leaderboard() {
  return (
    <>
      {/* PAGE HEADER */}
      <div className="leaderboard-header">
        <h1>Leaderboard</h1>
        <p>See how you rank against other learners</p>
      </div>

      {/* YOUR RANK BANNER */}
      <div className="rank-banner">
        <div className="rank-left">
          <div className="avatar">PE</div>
          <div>
            <h3>PeddolasaiMeghana</h3>
            <p>Your current position</p>
          </div>
          <span className="rank-badge">#4</span>
        </div>

        <div className="rank-right">
          <span className="xp-pill">⚡ 70 XP</span>
          <span>🔥 0 day streak</span>
          <span>🏆 0 courses</span>
        </div>
      </div>

      {/* FILTERS */}
      <div className="leaderboard-filters">
        <button className="active">All Time</button>
        <button>This Month</button>
        <button>This Week</button>
      </div>

      {/* TOP 3 */}
      <div className="top-three">
        <div className="top-card second">
          <div className="medal silver">2</div>
          <div className="circle">ST</div>
          <h4>student2</h4>
          <span className="level">Level 6</span>
          <span className="xp">⚡ 5,680 XP</span>
        </div>

        <div className="top-card first">
          <div className="medal gold">1</div>
          <div className="circle">TO</div>
          <h4>toplearner</h4>
          <span className="level">Level 12</span>
          <span className="xp">⚡ 12,500 XP</span>
        </div>

        <div className="top-card third">
          <div className="medal bronze">3</div>
          <div className="circle">DE</div>
          <h4>demo</h4>
          <span className="level">Level 3</span>
          <span className="xp">⚡ 2,450 XP</span>
        </div>
      </div>

      {/* RANKINGS LIST */}
      <div className="rankings">
        <h3>Rankings</h3>

        <div className="rank-row">
          <span className="rank-num">1</span>
          <span className="name">toplearner</span>
          <span className="xp">12,500 XP</span>
        </div>

        <div className="rank-row">
          <span className="rank-num">2</span>
          <span className="name">student2</span>
          <span className="xp">5,680 XP</span>
        </div>

        <div className="rank-row">
          <span className="rank-num">3</span>
          <span className="name">demo</span>
          <span className="xp">2,450 XP</span>
        </div>

        <div className="rank-row highlight">
          <span className="rank-num">4</span>
          <span className="name">PeddolasaiMeghana (You)</span>
          <span className="xp">70 XP</span>
        </div>
      </div>
    </>
  );
}

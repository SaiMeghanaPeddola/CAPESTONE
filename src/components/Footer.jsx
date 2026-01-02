import React from "react";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner container">
        <div className="footer-brand">
          <div className="logo">⭐</div>
          <h3>FutureLearnX</h3>
          <p>
            Empowering learners worldwide with AI-powered, gamified education.
          </p>
        </div>

        <div className="footer-links">
          <div>
            <h4>Platform</h4>
            <a>Browse Courses</a>
            <a>For Instructors</a>
            <a>For Business</a>
          </div>

          <div>
            <h4>Resources</h4>
            <a>Help Center</a>
            <a>Blog</a>
            <a>Community</a>
          </div>

          <div>
            <h4>Company</h4>
            <a>About Us</a>
            <a>Careers</a>
            <a>Contact</a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        © 2024 FutureLearnX. All rights reserved.
      </div>
    </footer>
  );
}

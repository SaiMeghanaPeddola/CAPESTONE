import { Link } from "react-router-dom";
import "./Navbar.css";

export default function Navbar() {
  return (
    <nav className="navbar">
      {/* LEFT */}
      <Link to="/" className="logo">
  <div className="logo-icon">
    ✨
  </div>
  <span className="logo-text">FutureLearnX</span>
</Link>


      {/* CENTER */}
      <div className="navbar-center">
        <a href="#features">Features</a>
        <a href="#courses">Courses</a>
        <a href="#testimonials">Testimonials</a>
      </div>

      {/* RIGHT */}
      <div className="navbar-right">
        <Link to="/login" className="signin">Sign In</Link>
        <Link to="/login" className="cta-btn">Get Started Free</Link>
      </div>
    </nav>
  );
}

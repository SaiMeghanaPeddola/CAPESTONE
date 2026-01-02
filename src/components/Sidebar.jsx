import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  BookOpen,
  Trophy,
  Award,
  MessageCircle,
  User,
  Settings,
  LogOut
} from "lucide-react";

import "../styles/sidebar.css";

export default function Sidebar() {
  return (
    <aside className="sidebar">
      {/* LOGO */}
      <div className="sidebar-logo">
        <span className="logo-icon">✨</span>
        <span className="logo-text">FutureLearnX</span>
      </div>

      {/* MENU */}
      <nav className="sidebar-menu">
        <NavLink to="/dashboard" className="menu-item">
          <LayoutDashboard size={18} />
          <span>Dashboard</span>
        </NavLink>

        <NavLink to="/courses" className="menu-item">
          <BookOpen size={18} />
          <span>Courses</span>
        </NavLink>

        <NavLink to="/leaderboard" className="menu-item">
          <Trophy size={18} />
          <span>Leaderboard</span>
        </NavLink>

        <NavLink to="/badges" className="menu-item">
          <Award size={18} />
          <span>Badges</span>
        </NavLink>

        <NavLink to="/tutor" className="menu-item">
          <MessageCircle size={18} />
          <span>AI Tutor</span>
        </NavLink>

        <NavLink to="/profile" className="menu-item">
          <User size={18} />
          <span>Profile</span>
        </NavLink>

        <NavLink to="/settings" className="menu-item">
          <Settings size={18} />
          <span>Settings</span>
        </NavLink>
      </nav>

      {/* LOGOUT */}
      <div className="sidebar-footer">
        <NavLink to="/login" className="menu-item logout">
          <LogOut size={18} />
          <span>Logout</span>
        </NavLink>
      </div>
    </aside>
  );
}

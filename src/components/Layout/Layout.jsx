import React from 'react';
import './Layout.css';
import { Shield, History, BarChart3, Settings } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const location = useLocation();
  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        <Shield className="logo-icon" size={24} />
        <span>AI CONTENT DETECTIVE</span>
      </Link>
      <div className="nav-links">
        <Link to="/" className={location.pathname === '/' ? 'active' : ''}>SCAN</Link>
        <Link to="/history" className={location.pathname === '/history' ? 'active' : ''}>HISTORY</Link>
      </div>
      <div className="user-profile">
        <div className="avatar">TG</div>
      </div>
    </nav>
  );
};

const Sidebar = ({ stats }) => {
  return (
    <aside className="sidebar">
      <div className="stat-card">
        <History size={20} />
        <div className="stat-info">
          <span className="val">{stats.total_analyses}</span>
          <span className="label">TOTAL SCANS</span>
        </div>
      </div>
      <div className="stat-card">
        <BarChart3 size={20} />
        <div className="stat-info">
          <span className="val">{Math.round(stats.avg_score * 100)}%</span>
          <span className="label">AVG AI SCORE</span>
        </div>
      </div>
      <div className="sidebar-footer">
        <button className="settings-btn">
          <Settings size={18} /> SETTINGS
        </button>
      </div>
    </aside>
  );
};

export { Navbar, Sidebar };

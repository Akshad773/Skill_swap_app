import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { useTheme } from '../contexts/ThemeContext';
import { notifications } from '../data/mockData';
import { useAuth } from '../contexts/useAuth';
import {
  HiOutlineBell,
  HiOutlineSearch,
  HiOutlineSun,
  HiOutlineMoon,
  HiOutlineMenu,
  HiOutlineX,
  HiOutlineUser,
  HiOutlineCog,
  HiOutlineChevronDown,
} from 'react-icons/hi';

export default function Navbar({ onMenuToggle, isSidebarOpen }) {
  const { darkMode, toggleTheme } = useTheme();
  const { user, logout } = useAuth();

  const location = useLocation();
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const unreadCount = notifications.filter((n) => !n.read).length;

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/community', label: 'Community' },
    { path: '/challenges', label: 'Challenges' },
  ];

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <div className="navbar-left">
          <button className="btn-ghost menu-toggle" onClick={onMenuToggle}>
            {isSidebarOpen ? <HiOutlineX size={22} /> : <HiOutlineMenu size={22} />}
          </button>

          <Link to="/" className="navbar-brand">
            <span className="brand-icon">🔄</span>
            <span className="brand-text">SkillSwap</span>
          </Link>

          <div className="nav-links">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`nav-link ${location.pathname === link.path ? 'active' : ''}`}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="navbar-right">
          <div className="search-bar">
            <HiOutlineSearch size={18} className="search-icon" />
            <input
              type="text"
              placeholder="Search skills, people, topics..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="search-input"
            />
          </div>

          <button className="btn-ghost icon-btn" onClick={toggleTheme}>
            {darkMode ? <HiOutlineSun size={20} /> : <HiOutlineMoon size={20} />}
          </button>

          <div className="notification-wrapper">
            <button
              className="btn-ghost icon-btn"
              onClick={() => setShowNotifications((v) => !v)}
            >
              <HiOutlineBell size={20} />
              {unreadCount > 0 && <span className="notification-dot">{unreadCount}</span>}
            </button>

            <AnimatePresence>
              {showNotifications && (
                <motion.div
                  className="dropdown notification-dropdown"
                  initial={{ opacity: 0, y: -10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10, scale: 0.95 }}
                >
                  <div className="dropdown-header">
                    <h4>Notifications</h4>
                    <button className="btn-ghost btn-sm" type="button">
                      Mark all read
                    </button>
                  </div>
                  <div className="dropdown-body">
                    {notifications.slice(0, 5).map((n) => (
                      <div
                        key={n.id}
                        className={`notification-item ${!n.read ? 'unread' : ''}`}
                      >
                        <p className="notification-message">{n.message}</p>
                        <span className="notification-time">{n.time}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="profile-wrapper">
            <button
              className="profile-trigger"
              onClick={() => setShowProfileMenu((v) => !v)}
              type="button"
            >
              <div className="avatar-sm">
                {user?.avatar ? (
                  <img src={user.avatar} alt={user.name} />
                ) : (
                  <span>{(user?.name || 'U').charAt(0)}</span>
                )}
              </div>

              <div className="profile-info">
                <span className="profile-name">{user?.name || 'Guest'}</span>
                <span className="profile-xp">{user?.xp ?? 0} XP</span>
              </div>

              <HiOutlineChevronDown
                size={14}
                className={`chevron ${showProfileMenu ? 'rotated' : ''}`}
              />
            </button>

            <AnimatePresence>
              {showProfileMenu && (
                <motion.div
                  className="dropdown profile-dropdown"
                  initial={{ opacity: 0, y: -10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10, scale: 0.95 }}
                >
                  <Link
                    to="/profile"
                    className="dropdown-item"
                    onClick={() => setShowProfileMenu(false)}
                  >
                    <HiOutlineUser size={16} /> Profile
                  </Link>

                  <Link
                    to="/settings"
                    className="dropdown-item"
                    onClick={() => setShowProfileMenu(false)}
                  >
                    <HiOutlineCog size={16} /> Settings
                  </Link>

                  <hr className="dropdown-divider" />

                  <button
                    className="dropdown-item"
                    type="button"
                    onClick={() => {
                      logout();
                      window.location.href = '/';
                    }}
                  >
                    Sign Out
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      <style>{`
        .navbar {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          height: var(--navbar-height);
          background: var(--bg-sidebar);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border-bottom: 1px solid var(--border-color);
          z-index: 1000;
          padding: 0 20px;
          display: flex;
          align-items: center;
        }
        .navbar-inner {
          display: flex;
          align-items: center;
          justify-content: space-between;
          width: 100%;
          max-width: 1400px;
          margin: 0 auto;
        }
        .navbar-left {
          display: flex;
          align-items: center;
          gap: 16px;
        }
        .menu-toggle {
          display: none;
          padding: 8px;
          border-radius: var(--radius-sm);
          color: var(--text-secondary);
        }
        @media (max-width: 1024px) {
          .menu-toggle { display: flex; }
        }
        .navbar-brand {
          display: flex;
          align-items: center;
          gap: 8px;
          font-weight: 700;
          font-size: 20px;
          color: var(--text-primary);
        }
        .brand-icon { font-size: 24px; }
        .nav-links {
          display: flex;
          gap: 4px;
          margin-left: 8px;
        }
        .nav-link {
          padding: 8px 14px;
          border-radius: var(--radius-sm);
          font-size: 14px;
          font-weight: 500;
          color: var(--text-secondary);
          transition: var(--transition);
        }
        .nav-link:hover { color: var(--text-primary); background: var(--bg-secondary); }
        .nav-link.active { color: var(--primary); background: rgba(79, 70, 229, 0.1); }
        @media (max-width: 768px) {
          .nav-links { display: none; }
        }
        .navbar-right {
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .search-bar {
          display: flex;
          align-items: center;
          gap: 8px;
          background: var(--bg-secondary);
          padding: 8px 14px;
          border-radius: var(--radius-full);
          width: 240px;
          transition: var(--transition);
        }
        .search-bar:focus-within {
          box-shadow: 0 0 0 2px var(--primary);
        }
        .search-icon { color: var(--text-muted); flex-shrink: 0; }
        .search-input {
          background: none;
          border: none;
          padding: 0;
          font-size: 13px;
          width: 100%;
        }
        .search-input:focus { box-shadow: none; }
        @media (max-width: 640px) {
          .search-bar { width: 140px; }
        }
        .icon-btn {
          position: relative;
          width: 36px;
          height: 36px;
          border-radius: var(--radius-full);
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--text-secondary);
        }
        .icon-btn:hover { background: var(--bg-secondary); color: var(--text-primary); }
        .notification-dot {
          position: absolute;
          top: 4px;
          right: 4px;
          width: 18px;
          height: 18px;
          background: var(--error);
          color: white;
          font-size: 10px;
          font-weight: 700;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .notification-wrapper, .profile-wrapper { position: relative; }
        .dropdown {
          position: absolute;
          top: calc(100% + 8px);
          right: 0;
          background: var(--bg-card);
          backdrop-filter: blur(16px);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-md);
          box-shadow: var(--shadow-lg);
          min-width: 280px;
          z-index: 1001;
          overflow: hidden;
        }
        .dropdown-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 12px 16px;
          border-bottom: 1px solid var(--border-color);
        }
        .dropdown-header h4 { font-size: 14px; font-weight: 600; color: var(--text-primary); }
        .dropdown-body { max-height: 320px; overflow-y: auto; }
        .notification-item {
          padding: 12px 16px;
          cursor: pointer;
          transition: var(--transition);
        }
        .notification-item:hover { background: var(--bg-secondary); }
        .notification-item.unread { background: rgba(79, 70, 229, 0.05); }
        .notification-message { font-size: 13px; color: var(--text-primary); margin-bottom: 4px; }
        .notification-time { font-size: 11px; color: var(--text-muted); }
        .profile-trigger {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 4px 8px 4px 4px;
          border-radius: var(--radius-full);
          background: transparent;
          color: var(--text-primary);
          transition: var(--transition);
        }
        .profile-trigger:hover { background: var(--bg-secondary); }
        .avatar-sm {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          background: linear-gradient(135deg, var(--primary), var(--secondary));
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-weight: 600;
          font-size: 14px;
          overflow: hidden;
          flex-shrink: 0;
        }
        .avatar-sm img { width: 100%; height: 100%; object-fit: cover; }
        .profile-info { display: flex; flex-direction: column; align-items: flex-start; }
        .profile-name { font-size: 13px; font-weight: 600; }
        .profile-xp { font-size: 11px; color: var(--text-muted); }
        .chevron { transition: transform 0.2s; color: var(--text-muted); }
        .chevron.rotated { transform: rotate(180deg); }
        @media (max-width: 640px) {
          .profile-info { display: none; }
        }
        .profile-dropdown { min-width: 200px; }
        .dropdown-item {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 10px 16px;
          font-size: 14px;
          color: var(--text-primary);
          width: 100%;
          text-align: left;
          transition: var(--transition);
        }
        .dropdown-item:hover { background: var(--bg-secondary); }
        .dropdown-divider {
          margin: 4px 0;
          border: none;
          border-top: 1px solid var(--border-color);
        }
      `}</style>
    </nav>
  );
}


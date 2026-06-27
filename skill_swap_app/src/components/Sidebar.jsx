import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../contexts/useAuth';
import {
  HiOutlineHome,
  HiOutlineViewGrid,
  HiOutlineUser,
  HiOutlineCollection,
  HiOutlineCalendar,
  HiOutlineChat,
  HiOutlineLightBulb,
  HiOutlineExclamation,

  HiOutlinePuzzle,
  HiOutlineBookOpen,
  HiOutlineChartBar,
  HiOutlineCog,
  HiOutlineChevronLeft,
  HiOutlineFire,
} from 'react-icons/hi';

const sidebarItems = [
  {
    section: 'Main',
    items: [
      { path: '/', icon: HiOutlineHome, label: 'Home' },
      { path: '/dashboard', icon: HiOutlineViewGrid, label: 'Dashboard' },
      { path: '/profile', icon: HiOutlineUser, label: 'Profile' },
    ],
  },
  {
    section: 'Learning',
    items: [
      { path: '/skill-match', icon: HiOutlineCollection, label: 'Skill Match' },
      { path: '/schedule', icon: HiOutlineCalendar, label: 'Schedule' },
    ],
  },
  {
    section: 'Community',
    items: [
      { path: '/community', icon: HiOutlineChat, label: 'Community', badge: 5 },
      { path: '/problem-bounty', icon: HiOutlineLightBulb, label: 'Bounty' },
      { path: '/raise-issue', icon: HiOutlineExclamation, label: 'Raise Issue' },
    ],
  },
  {
    section: 'Achievements',
    items: [
      { path: '/leaderboard', icon: HiOutlinePuzzle, label: 'Leaderboard' },
      { path: '/challenges', icon: HiOutlinePuzzle, label: 'Challenges' },
    ],
  },
  {
    section: 'Resources',
    items: [
      { path: '/resources', icon: HiOutlineBookOpen, label: 'Resources' },
      { path: '/analytics', icon: HiOutlineChartBar, label: 'Analytics' },
    ],
  },
  {
    section: 'Settings',
    items: [{ path: '/settings', icon: HiOutlineCog, label: 'Settings' }],
  },
];

export default function Sidebar({ isOpen, onClose }) {
  const location = useLocation();
  const { user } = useAuth();
  const [collapsed, setCollapsed] = useState(false);

  const profileUser = user || {
    name: 'Guest',
    xp: 0,
    streak: 0,
    level: '1',
    avatar: null,
  };

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="sidebar-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
        )}
      </AnimatePresence>

      <aside
        className={`sidebar ${collapsed ? 'collapsed' : ''} ${isOpen ? 'mobile-open' : ''}`}
      >
        <div className="sidebar-user">
          <div className="sidebar-user-avatar">
            {profileUser.avatar ? (
              <img src={profileUser.avatar} alt={profileUser.name} />
            ) : (
              <span>{profileUser.name.charAt(0)}</span>
            )}
            <div className="level-badge">{profileUser.level || '1'}</div>
          </div>

          {!collapsed && (
            <div className="sidebar-user-info">
              <h4>{profileUser.name}</h4>
              <div className="sidebar-user-xp">
                <HiOutlineFire size={14} />
                <span>{profileUser.xp ?? 0} XP</span>
              </div>
              <div className="sidebar-streak">
                <span className="streak-badge">🔥 {profileUser.streak ?? 0} day streak</span>
              </div>
            </div>
          )}
        </div>

        <nav className="sidebar-nav">
          {sidebarItems.map((section) => (
            <div key={section.section} className="sidebar-section">
              {!collapsed && (
                <span className="sidebar-section-title">{section.section}</span>
              )}
              <ul>
                {section.items.map((item) => {
                  const Icon = item.icon;
                  const isActive = location.pathname === item.path;

                  return (
                    <li key={item.path}>
                      <Link
                        to={item.path}
                        className={`sidebar-link ${isActive ? 'active' : ''}`}
                        onClick={onClose}
                      >
                        <span className="sidebar-link-icon">
                          <Icon size={20} />
                        </span>

                        {!collapsed && (
                          <>
                            <span className="sidebar-link-label">{item.label}</span>
                            {item.badge && (
                              <span className="sidebar-badge">{item.badge}</span>
                            )}
                          </>
                        )}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>

        <button
          className="sidebar-collapse-btn"
          onClick={() => setCollapsed(!collapsed)}
        >
          <HiOutlineChevronLeft
            size={18}
            className={collapsed ? 'rotated' : ''}
          />
          {!collapsed && <span>Collapse</span>}
        </button>
      </aside>

      <style>{`
        .sidebar {
          position: fixed;
          top: var(--navbar-height);
          left: 0;
          bottom: 0;
          width: var(--sidebar-width);
          background: var(--bg-sidebar);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border-right: 1px solid var(--border-color);
          z-index: 900;
          display: flex;
          flex-direction: column;
          transition: width 0.3s ease, transform 0.3s ease;
          overflow: hidden;
        }
        .sidebar.collapsed {
          width: 72px;
        }
        @media (max-width: 1024px) {
          .sidebar {
            transform: translateX(-100%);
          }
          .sidebar.mobile-open {
            transform: translateX(0);
          }
          .sidebar.collapsed {
            width: var(--sidebar-width);
          }
        }
        .sidebar-overlay {
          display: none;
          position: fixed;
          inset: 0;
          background: rgba(0,0,0,0.4);
          z-index: 899;
        }
        @media (max-width: 1024px) {
          .sidebar-overlay { display: block; }
        }
        .sidebar-user {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 20px 16px;
          border-bottom: 1px solid var(--border-color);
        }
        .sidebar.collapsed .sidebar-user {
          justify-content: center;
          padding: 16px 8px;
        }
        .sidebar-user-avatar {
          position: relative;
          width: 44px;
          height: 44px;
          border-radius: 50%;
          background: linear-gradient(135deg, var(--primary), var(--secondary));
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-weight: 700;
          font-size: 18px;
          flex-shrink: 0;
          overflow: hidden;
        }
        .sidebar-user-avatar img { width: 100%; height: 100%; object-fit: cover; }
        .level-badge {
          position: absolute;
          bottom: -2px;
          right: -2px;
          background: var(--accent);
          color: white;
          font-size: 10px;
          font-weight: 700;
          width: 18px;
          height: 18px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 2px solid var(--bg-sidebar);
        }
        .sidebar-user-info h4 { font-size: 14px; font-weight: 600; color: var(--text-primary); }
        .sidebar-user-xp {
          display: flex;
          align-items: center;
          gap: 4px;
          font-size: 12px;
          color: var(--primary);
          font-weight: 500;
        }
        .sidebar-streak { margin-top: 2px; }
        .streak-badge {
          font-size: 11px;
          color: var(--accent);
          font-weight: 600;
        }
        .sidebar-nav {
          flex: 1;
          overflow-y: auto;
          padding: 8px 0;
        }
        .sidebar-section { padding: 4px 0; }
        .sidebar-section-title {
          display: block;
          padding: 8px 16px 6px;
          font-size: 11px;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          color: var(--text-muted);
        }
        .sidebar.collapsed .sidebar-section-title { display: none; }
        .sidebar-link {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 10px 16px;
          margin: 2px 8px;
          border-radius: var(--radius-sm);
          color: var(--text-secondary);
          font-size: 14px;
          font-weight: 500;
          transition: var(--transition);
          position: relative;
        }
        .sidebar.collapsed .sidebar-link {
          justify-content: center;
          padding: 10px;
          margin: 2px 6px;
        }
        .sidebar-link:hover {
          color: var(--text-primary);
          background: var(--bg-secondary);
        }
        .sidebar-link.active {
          color: var(--primary);
          background: rgba(79, 70, 229, 0.1);
        }
        .sidebar-link-icon {
          display: flex;
          align-items: center;
          flex-shrink: 0;
        }
        .sidebar-badge {
          margin-left: auto;
          background: var(--error);
          color: white;
          font-size: 11px;
          font-weight: 600;
          padding: 1px 7px;
          border-radius: var(--radius-full);
        }
        .sidebar-collapse-btn {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 12px 16px;
          border-top: 1px solid var(--border-color);
          color: var(--text-muted);
          font-size: 13px;
          transition: var(--transition);
        }
        .sidebar.collapsed .sidebar-collapse-btn {
          justify-content: center;
          padding: 12px;
        }
        .sidebar-collapse-btn:hover { color: var(--text-primary); background: var(--bg-secondary); }
        .sidebar-collapse-btn .rotated { transform: rotate(180deg); }
        @media (max-width: 1024px) {
          .sidebar.collapsed { width: var(--sidebar-width); }
          .sidebar-collapse-btn { display: none; }
        }
      `}</style>
    </>
  );
}


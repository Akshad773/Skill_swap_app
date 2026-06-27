import { useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  HiLightningBolt,
  HiFire,
  HiAcademicCap,
  HiCalendar,
  HiClock,
  HiUserGroup,
  HiArrowRight,
  HiEye,
  HiStar,
  HiBell,
} from 'react-icons/hi';

import {
  currentUser,
  sessions,
  activityFeed,
  recommendedSkills,
  notifications,
} from '../data/mockData';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

const notificationIcons = {
  session: HiCalendar,
  badge: HiStar,
  upvote: HiArrowRight,
  comment: HiUserGroup,
  challenge: HiLightningBolt,
  bounty: HiAcademicCap,
};

const notificationColors = {
  session: '#4F46E5',
  badge: '#F59E0B',
  upvote: '#06B6D4',
  comment: '#10B981',
  challenge: '#EF4444',
  bounty: '#8B5CF6',
};

export default function DashboardPage() {
  const upcomingSessions = useMemo(
    () => sessions.filter((s) => s.status === 'upcoming'),
    []
  );
  const unreadNotifications = useMemo(
    () => notifications.filter((n) => !n.read),
    []
  );

  const stats = [
    {
      label: 'Total XP',
      value: currentUser.xp.toLocaleString(),
      icon: HiLightningBolt,
      color: '#F59E0B',
      bg: 'rgba(245, 158, 11, 0.12)',
    },
    {
      label: 'Day Streak',
      value: `${currentUser.streak} days`,
      icon: HiFire,
      color: '#EF4444',
      bg: 'rgba(239, 68, 68, 0.12)',
    },
    {
      label: 'Sessions Completed',
      value: currentUser.completedSessions,
      icon: HiAcademicCap,
      color: '#4F46E5',
      bg: 'rgba(79, 70, 229, 0.12)',
    },
  ];

  return (
    <motion.div
      className="page-container dashboard-page"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Page Header */}
      <motion.div className="page-header" variants={itemVariants}>
        <div>
          <h1 className="page-title">
            Welcome back, {currentUser.name.split(' ')[0]} 👋
          </h1>
          <p className="page-subtitle">
            Here is your learning overview for today
          </p>
        </div>
        <div className="header-badges">
          {currentUser.badges.slice(0, 3).map((badge) => (
            <span key={badge.id} className="badge badge-primary header-badge">
              {badge.icon} {badge.name}
            </span>
          ))}
        </div>
      </motion.div>

      {/* Stat Cards */}
      <motion.div className="grid-3 stats-grid" variants={itemVariants}>
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.label}
              className="stat-card"
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
            >
              <div
                className="stat-icon"
                style={{ background: stat.bg, color: stat.color }}
              >
                <Icon size={24} />
              </div>
              <div className="stat-info">
                <h3>{stat.value}</h3>
                <p>{stat.label}</p>
              </div>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Main Grid */}
      <div className="dashboard-grid">
        {/* Left Column */}
        <div className="dashboard-left">
          {/* Upcoming Sessions */}
          <motion.div className="section-card glass-card" variants={itemVariants}>
            <div className="section-header">
              <h2 className="section-title">
                <HiCalendar size={20} />
                Upcoming Sessions
              </h2>
              <button className="btn btn-ghost btn-sm">
                View All <HiArrowRight size={14} />
              </button>
            </div>
            <div className="sessions-list">
              {upcomingSessions.length === 0 ? (
                <p className="empty-text">No upcoming sessions</p>
              ) : (
                upcomingSessions.map((session) => (
                  <motion.div
                    key={session.id}
                    className="session-card glass-card"
                    whileHover={{ x: 4 }}
                  >
                    <div className="session-left">
                      <div className="session-avatar">
                        {session.mentor.avatar ? (
                          <img
                            src={session.mentor.avatar}
                            alt={session.mentor.name}
                          />
                        ) : (
                          <span>{session.mentor.name.charAt(0)}</span>
                        )}
                      </div>
                      <div className="session-info">
                        <h4 className="session-topic">{session.topic}</h4>
                        <p className="session-mentor">
                          with {session.mentor.name}
                        </p>
                        <div className="session-meta">
                          <span className="session-skill badge badge-secondary">
                            {session.skill}
                          </span>
                          <span className="session-duration">
                            <HiClock size={14} />
                            {session.duration} min
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="session-right">
                      <span className="session-date">
                        {new Date(session.date).toLocaleDateString('en-US', {
                          weekday: 'short',
                          month: 'short',
                          day: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </span>
                      <button className="btn btn-primary btn-sm">
                        Join
                      </button>
                    </div>
                  </motion.div>
                ))
              )}
            </div>
          </motion.div>

          {/* Recommended Skills */}
          <motion.div className="section-card glass-card" variants={itemVariants}>
            <div className="section-header">
              <h2 className="section-title">
                <HiLightningBolt size={20} />
                Recommended Skills
              </h2>
              <button className="btn btn-ghost btn-sm">
                Explore All <HiArrowRight size={14} />
              </button>
            </div>
            <div className="skills-grid">
              {recommendedSkills.map((rec) => (
                <motion.div
                  key={rec.skill.id}
                  className="skill-card glass-card"
                  whileHover={{ y: -4, scale: 1.02 }}
                >
                  <div className="skill-icon-wrapper">
                    <span className="skill-emoji">{rec.skill.icon}</span>
                  </div>
                  <div className="skill-info">
                    <h4 className="skill-name">{rec.skill.name}</h4>
                    <p className="skill-category">{rec.skill.category}</p>
                    <div className="skill-match">
                      <div className="match-bar">
                        <div
                          className="match-fill"
                          style={{ width: `${rec.match}%` }}
                        />
                      </div>
                      <span className="match-text">{rec.match}% match</span>
                    </div>
                    <p className="skill-reason">{rec.reason}</p>
                  </div>
                  <button className="btn btn-primary btn-sm skill-start-btn">
                    Start Learning
                  </button>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Right Column */}
        <div className="dashboard-right">
          {/* Recent Activity */}
          <motion.div className="section-card glass-card" variants={itemVariants}>
            <div className="section-header">
              <h2 className="section-title">
                <HiEye size={20} />
                Recent Activity
              </h2>
            </div>
            <div className="activity-list">
              {activityFeed.map((activity) => (
                <motion.div
                  key={activity.id}
                  className="activity-item"
                  whileHover={{ x: 4 }}
                >
                  <div className="activity-dot" />
                  <div className="activity-content">
                    <p className="activity-text">{activity.text}</p>
                    <div className="activity-footer">
                      <span className="activity-time">{activity.time}</span>
                      <span className="activity-xp">
                        +{activity.xp} XP
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Notifications Widget */}
          <motion.div className="section-card glass-card" variants={itemVariants}>
            <div className="section-header">
              <h2 className="section-title">
                <HiBell size={20} />
                Notifications
              </h2>
              {unreadNotifications.length > 0 && (
                <span className="unread-count">
                  {unreadNotifications.length}
                </span>
              )}
            </div>
            <div className="notifications-list">
              {notifications.length === 0 ? (
                <p className="empty-text">No notifications</p>
              ) : (
                notifications.map((notif) => {
                  const Icon =
                    notificationIcons[notif.type] || HiBell;
                  const iconColor =
                    notificationColors[notif.type] || '#4F46E5';
                  return (
                    <motion.div
                      key={notif.id}
                      className={`notification-item ${
                        !notif.read ? 'unread' : ''
                      }`}
                      whileHover={{ x: 4 }}
                    >
                      <div
                        className="notification-icon"
                        style={{
                          background: `${iconColor}18`,
                          color: iconColor,
                        }}
                      >
                        <Icon size={16} />
                      </div>
                      <div className="notification-content">
                        <p className="notification-text">{notif.message}</p>
                        <span className="notification-time">{notif.time}</span>
                      </div>
                      {!notif.read && <div className="unread-dot" />}
                    </motion.div>
                  );
                })
              )}
            </div>
          </motion.div>
        </div>
      </div>

      <style>{`
        .dashboard-page {
          padding: 24px;
        }

        .header-badges {
          display: flex;
          gap: 8px;
          flex-wrap: wrap;
        }

        .header-badge {
          font-size: 12px;
          padding: 4px 12px;
        }

        .stats-grid {
          margin-bottom: 24px;
        }

        .dashboard-grid {
          display: grid;
          grid-template-columns: 1fr 380px;
          gap: 24px;
          align-items: start;
        }

        .dashboard-left {
          display: flex;
          flex-direction: column;
          gap: 24px;
        }

        .dashboard-right {
          display: flex;
          flex-direction: column;
          gap: 24px;
        }

        .section-card {
          padding: 20px;
        }

        .section-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 16px;
        }

        .section-header .section-title {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-bottom: 0;
          font-size: 16px;
        }

        .empty-text {
          text-align: center;
          color: var(--text-muted);
          padding: 24px 0;
          font-size: 14px;
        }

        /* Sessions */
        .sessions-list {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .session-card {
          padding: 16px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          cursor: pointer;
          background: var(--glass-bg);
        }

        .session-left {
          display: flex;
          align-items: center;
          gap: 14px;
          flex: 1;
          min-width: 0;
        }

        .session-avatar {
          width: 42px;
          height: 42px;
          border-radius: var(--radius-full);
          background: linear-gradient(135deg, var(--primary), var(--secondary));
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-weight: 700;
          font-size: 16px;
          flex-shrink: 0;
          overflow: hidden;
        }

        .session-avatar img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .session-info {
          flex: 1;
          min-width: 0;
        }

        .session-topic {
          font-size: 14px;
          font-weight: 600;
          color: var(--text-primary);
          margin-bottom: 2px;
        }

        .session-mentor {
          font-size: 13px;
          color: var(--text-secondary);
          margin-bottom: 6px;
        }

        .session-meta {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .session-skill {
          font-size: 11px;
          padding: 2px 8px;
        }

        .session-duration {
          display: flex;
          align-items: center;
          gap: 4px;
          font-size: 12px;
          color: var(--text-muted);
        }

        .session-right {
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          gap: 8px;
          flex-shrink: 0;
        }

        .session-date {
          font-size: 12px;
          color: var(--text-muted);
          white-space: nowrap;
        }

        /* Skills */
        .skills-grid {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .skill-card {
          padding: 16px;
          display: flex;
          align-items: center;
          gap: 14px;
          cursor: pointer;
          background: var(--glass-bg);
        }

        .skill-icon-wrapper {
          width: 44px;
          height: 44px;
          border-radius: var(--radius-md);
          background: var(--bg-secondary);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 22px;
          flex-shrink: 0;
        }

        .skill-info {
          flex: 1;
          min-width: 0;
        }

        .skill-name {
          font-size: 14px;
          font-weight: 600;
          color: var(--text-primary);
          margin-bottom: 2px;
        }

        .skill-category {
          font-size: 12px;
          color: var(--text-muted);
          margin-bottom: 8px;
        }

        .skill-match {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-bottom: 4px;
        }

        .match-bar {
          flex: 1;
          height: 6px;
          background: var(--bg-secondary);
          border-radius: var(--radius-full);
          overflow: hidden;
          max-width: 120px;
        }

        .match-fill {
          height: 100%;
          border-radius: var(--radius-full);
          background: linear-gradient(90deg, var(--primary), var(--secondary));
          transition: width 0.6s ease;
        }

        .match-text {
          font-size: 12px;
          font-weight: 600;
          color: var(--primary);
          white-space: nowrap;
        }

        .skill-reason {
          font-size: 12px;
          color: var(--text-secondary);
        }

        .skill-start-btn {
          flex-shrink: 0;
        }

        /* Activity */
        .activity-list {
          display: flex;
          flex-direction: column;
        }

        .activity-item {
          display: flex;
          gap: 12px;
          padding: 12px 0;
          border-bottom: 1px solid var(--border-color);
          cursor: pointer;
        }

        .activity-item:last-child {
          border-bottom: none;
        }

        .activity-dot {
          width: 10px;
          height: 10px;
          border-radius: var(--radius-full);
          background: var(--primary);
          margin-top: 6px;
          flex-shrink: 0;
          box-shadow: 0 0 6px rgba(79, 70, 229, 0.3);
        }

        .activity-content {
          flex: 1;
        }

        .activity-text {
          font-size: 14px;
          color: var(--text-primary);
          margin-bottom: 4px;
          line-height: 1.4;
        }

        .activity-footer {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .activity-time {
          font-size: 12px;
          color: var(--text-muted);
        }

        .activity-xp {
          font-size: 12px;
          font-weight: 600;
          color: var(--accent);
        }

        /* Notifications */
        .unread-count {
          background: var(--error);
          color: white;
          font-size: 11px;
          font-weight: 700;
          padding: 2px 8px;
          border-radius: var(--radius-full);
          min-width: 22px;
          text-align: center;
        }

        .notifications-list {
          display: flex;
          flex-direction: column;
        }

        .notification-item {
          display: flex;
          align-items: flex-start;
          gap: 12px;
          padding: 12px 0;
          border-bottom: 1px solid var(--border-color);
          cursor: pointer;
          position: relative;
        }

        .notification-item:last-child {
          border-bottom: none;
        }

        .notification-item.unread {
          background: rgba(79, 70, 229, 0.03);
          margin: 0 -12px;
          padding: 12px;
          border-radius: var(--radius-sm);
          border-bottom-color: transparent;
        }

        .notification-icon {
          width: 34px;
          height: 34px;
          border-radius: var(--radius-sm);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .notification-content {
          flex: 1;
          min-width: 0;
        }

        .notification-text {
          font-size: 13px;
          color: var(--text-primary);
          margin-bottom: 2px;
          line-height: 1.4;
        }

        .notification-time {
          font-size: 11px;
          color: var(--text-muted);
        }

        .unread-dot {
          width: 8px;
          height: 8px;
          border-radius: var(--radius-full);
          background: var(--primary);
          flex-shrink: 0;
          margin-top: 4px;
        }

        /* Responsive */
        @media (max-width: 1100px) {
          .dashboard-grid {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 768px) {
          .dashboard-page {
            padding: 16px;
          }
          .stats-grid {
            grid-template-columns: 1fr;
          }
          .header-badges {
            display: none;
          }
          .session-card {
            flex-direction: column;
            align-items: flex-start;
          }
          .session-right {
            flex-direction: row;
            width: 100%;
            justify-content: space-between;
            align-items: center;
          }
          .skill-card {
            flex-direction: column;
            align-items: flex-start;
          }
          .skill-start-btn {
            width: 100%;
          }
        }
      `}</style>
    </motion.div>
  );
}
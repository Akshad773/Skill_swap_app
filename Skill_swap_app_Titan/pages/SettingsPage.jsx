import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  HiMoon,
  HiSun,
  HiBell,
  HiShieldCheck,
  HiColorSwatch,
  HiGlobe,
  HiLockClosed,
  HiEye,
  HiMail,
  HiChatAlt2,
  HiUsers,
  HiTag,
  HiCog,
  HiAcademicCap,
  HiCheck,
} from 'react-icons/hi';
import { useTheme } from '../contexts/ThemeContext';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.06 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.35 } },
};

const themeOptions = [
  { id: 'system', label: 'System', icon: HiCog },
  { id: 'light', label: 'Light', icon: HiSun },
  { id: 'dark', label: 'Dark', icon: HiMoon },
];

const accentColors = [
  { name: 'Indigo', value: '#4F46E5' },
  { name: 'Cyan', value: '#06B6D4' },
  { name: 'Emerald', value: '#10B981' },
  { name: 'Amber', value: '#F59E0B' },
  { name: 'Rose', value: '#F43F5E' },
  { name: 'Violet', value: '#8B5CF6' },
];

export default function SettingsPage() {
  const { darkMode, toggleTheme } = useTheme();
  const [selectedTheme, setSelectedTheme] = useState(
    darkMode ? 'dark' : 'light'
  );
  const [selectedAccent, setSelectedAccent] = useState(accentColors[0].value);

  const [notifications, setNotifications] = useState({
    sessionReminders: true,
    newMessages: true,
    communityUpdates: true,
    skillRecommendations: true,
    mentorRequests: false,
    achievementAlerts: true,
    weeklyDigest: false,
    marketingEmails: false,
  });

  const [privacy, setPrivacy] = useState({
    showProfilePublic: true,
    showActivityFeed: true,
    showSkillsPublic: true,
    allowDirectMessages: true,
    showOnlineStatus: true,
    allowMentorRequests: true,
    searchEngineIndex: false,
  });

  const handleNotificationToggle = (key) => {
    setNotifications((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handlePrivacyToggle = (key) => {
    setPrivacy((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleThemeChange = (id) => {
    setSelectedTheme(id);
    if (id === 'dark' && !darkMode) toggleTheme();
    else if (id === 'light' && darkMode) toggleTheme();
    // system mode would detect, simplified
  };

  return (
    <motion.div
      className="page-container settings-page"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Page Header */}
      <motion.div className="page-header" variants={itemVariants}>
        <div>
          <h1 className="page-title">
            <HiCog size={28} />
            Settings
          </h1>
          <p className="page-subtitle">
            Customize your experience and preferences
          </p>
        </div>
      </motion.div>

      <div className="settings-grid">
        {/* Theme Section */}
        <motion.div className="glass-card settings-section" variants={itemVariants}>
          <div className="section-header">
            <HiColorSwatch size={20} />
            <h2 className="section-title">Theme & Appearance</h2>
          </div>

          <div className="settings-content">
            {/* Dark Mode Toggle */}
            <div className="setting-row">
              <div className="setting-info">
                <div className="setting-icon-wrapper">
                  {darkMode ? (
                    <HiMoon size={18} color="#8B5CF6" />
                  ) : (
                    <HiSun size={18} color="#F59E0B" />
                  )}
                </div>
                <div className="setting-text">
                  <span className="setting-label">Dark Mode</span>
                  <span className="setting-desc">
                    Toggle between light and dark themes
                  </span>
                </div>
              </div>
              <motion.button
                className={`toggle-switch ${darkMode ? 'active' : ''}`}
                onClick={toggleTheme}
                whileTap={{ scale: 0.95 }}
              >
                <motion.div
                  className="toggle-thumb"
                  animate={{ x: darkMode ? 22 : 0 }}
                  transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                />
              </motion.button>
            </div>

            {/* Theme Selection */}
            <div className="setting-group">
              <span className="setting-group-label">Theme Preference</span>
              <div className="theme-options">
                {themeOptions.map((theme) => {
                  const Icon = theme.icon;
                  return (
                    <motion.button
                      key={theme.id}
                      className={`theme-option ${
                        selectedTheme === theme.id ? 'active' : ''
                      }`}
                      onClick={() => handleThemeChange(theme.id)}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <Icon size={20} />
                      <span>{theme.label}</span>
                      {selectedTheme === theme.id && (
                        <HiCheck size={16} className="theme-check" />
                      )}
                    </motion.button>
                  );
                })}
              </div>
            </div>

            {/* Accent Color */}
            <div className="setting-group">
              <span className="setting-group-label">Accent Color</span>
              <div className="accent-options">
                {accentColors.map((accent) => (
                  <motion.button
                    key={accent.value}
                    className={`accent-option ${
                      selectedAccent === accent.value ? 'active' : ''
                    }`}
                    onClick={() => setSelectedAccent(accent.value)}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    style={{ background: accent.value }}
                    title={accent.name}
                  >
                    {selectedAccent === accent.value && (
                      <HiCheck size={16} color="white" />
                    )}
                  </motion.button>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Notifications Section */}
        <motion.div className="glass-card settings-section" variants={itemVariants}>
          <div className="section-header">
            <HiBell size={20} />
            <h2 className="section-title">Notification Preferences</h2>
          </div>

          <div className="settings-content">
            {Object.entries(notifications).map(([key, value]) => {
              const labels = {
                sessionReminders: { label: 'Session Reminders', desc: 'Get notified about upcoming sessions', icon: HiAcademicCap },
                newMessages: { label: 'New Messages', desc: 'Receive alerts for direct messages', icon: HiChatAlt2 },
                communityUpdates: { label: 'Community Updates', desc: 'Updates from channels you follow', icon: HiUsers },
                skillRecommendations: { label: 'Skill Recommendations', desc: 'Personalized skill suggestions', icon: HiTag },
                mentorRequests: { label: 'Mentor Requests', desc: 'When someone requests mentorship', icon: HiUsers },
                achievementAlerts: { label: 'Achievement Alerts', desc: 'Badges, XP milestones & completions', icon: HiAcademicCap },
                weeklyDigest: { label: 'Weekly Digest', desc: 'A weekly summary of your activity', icon: HiMail },
                marketingEmails: { label: 'Marketing Emails', desc: 'Product updates and promotions', icon: HiMail },
              };
              const info = labels[key] || { label: key, desc: '', icon: HiBell };
              const Icon = info.icon;
              return (
                <div key={key} className="setting-row">
                  <div className="setting-info">
                    <div className="setting-icon-wrapper">
                      <Icon size={18} />
                    </div>
                    <div className="setting-text">
                      <span className="setting-label">{info.label}</span>
                      <span className="setting-desc">{info.desc}</span>
                    </div>
                  </div>
                  <motion.button
                    className={`toggle-switch ${value ? 'active' : ''}`}
                    onClick={() => handleNotificationToggle(key)}
                    whileTap={{ scale: 0.95 }}
                  >
                    <motion.div
                      className="toggle-thumb"
                      animate={{ x: value ? 22 : 0 }}
                      transition={{
                        type: 'spring',
                        stiffness: 500,
                        damping: 30,
                      }}
                    />
                  </motion.button>
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Privacy Section */}
        <motion.div className="glass-card settings-section" variants={itemVariants}>
          <div className="section-header">
            <HiShieldCheck size={20} />
            <h2 className="section-title">Privacy Settings</h2>
          </div>

          <div className="settings-content">
            {Object.entries(privacy).map(([key, value]) => {
              const labels = {
                showProfilePublic: { label: 'Public Profile', desc: 'Show your profile to everyone', icon: HiGlobe },
                showActivityFeed: { label: 'Activity Feed', desc: 'Display your recent activity', icon: HiEye },
                showSkillsPublic: { label: 'Public Skills', desc: 'Show your skill list publicly', icon: HiAcademicCap },
                allowDirectMessages: { label: 'Direct Messages', desc: 'Allow anyone to message you', icon: HiChatAlt2 },
                showOnlineStatus: { label: 'Online Status', desc: 'Show when you are online', icon: HiEye },
                allowMentorRequests: { label: 'Mentor Requests', desc: 'Allow mentor requests from anyone', icon: HiUsers },
                searchEngineIndex: { label: 'Search Engine Index', desc: 'Allow search engines to index your profile', icon: HiGlobe },
              };
              const info = labels[key] || { label: key, desc: '', icon: HiLockClosed };
              const Icon = info.icon;
              return (
                <div key={key} className="setting-row">
                  <div className="setting-info">
                    <div className="setting-icon-wrapper">
                      <Icon size={18} />
                    </div>
                    <div className="setting-text">
                      <span className="setting-label">{info.label}</span>
                      <span className="setting-desc">{info.desc}</span>
                    </div>
                  </div>
                  <motion.button
                    className={`toggle-switch ${value ? 'active' : ''}`}
                    onClick={() => handlePrivacyToggle(key)}
                    whileTap={{ scale: 0.95 }}
                  >
                    <motion.div
                      className="toggle-thumb"
                      animate={{ x: value ? 22 : 0 }}
                      transition={{
                        type: 'spring',
                        stiffness: 500,
                        damping: 30,
                      }}
                    />
                  </motion.button>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>

      <style>{`
        .settings-page {
          padding: 24px;
        }

        .page-header {
          margin-bottom: 24px;
        }

        .page-header .page-title {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 4px;
        }

        .page-subtitle {
          color: var(--text-secondary);
          font-size: 14px;
        }

        .settings-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
          align-items: start;
        }

        .settings-section {
          padding: 24px;
        }

        .section-header {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 20px;
          padding-bottom: 16px;
          border-bottom: 1px solid var(--border-color);
        }

        .section-header .section-title {
          margin-bottom: 0;
          font-size: 16px;
        }

        .settings-content {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .setting-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 12px 0;
          border-bottom: 1px solid var(--border-color);
          gap: 16px;
        }

        .setting-row:last-child {
          border-bottom: none;
        }

        .setting-info {
          display: flex;
          align-items: center;
          gap: 12px;
          flex: 1;
          min-width: 0;
        }

        .setting-icon-wrapper {
          width: 36px;
          height: 36px;
          border-radius: var(--radius-sm);
          background: var(--bg-secondary);
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--text-secondary);
          flex-shrink: 0;
        }

        .setting-text {
          flex: 1;
          min-width: 0;
        }

        .setting-label {
          display: block;
          font-size: 14px;
          font-weight: 600;
          color: var(--text-primary);
          margin-bottom: 2px;
        }

        .setting-desc {
          display: block;
          font-size: 12px;
          color: var(--text-muted);
        }

        /* Toggle Switch */
        .toggle-switch {
          width: 46px;
          height: 26px;
          border-radius: var(--radius-full);
          background: var(--bg-secondary);
          border: 1px solid var(--border-color);
          cursor: pointer;
          position: relative;
          flex-shrink: 0;
          transition: background 0.3s ease, border-color 0.3s ease;
          padding: 2px;
        }

        .toggle-switch.active {
          background: var(--primary);
          border-color: var(--primary);
        }

        .toggle-thumb {
          width: 20px;
          height: 20px;
          border-radius: var(--radius-full);
          background: white;
          box-shadow: 0 1px 4px rgba(0, 0, 0, 0.15);
        }

        /* Theme Options */
        .setting-group {
          padding: 16px 0;
          border-bottom: 1px solid var(--border-color);
        }

        .setting-group:last-child {
          border-bottom: none;
        }

        .setting-group-label {
          display: block;
          font-size: 13px;
          font-weight: 600;
          color: var(--text-secondary);
          margin-bottom: 12px;
          text-transform: uppercase;
          letter-spacing: 0.3px;
        }

        .theme-options {
          display: flex;
          gap: 10px;
        }

        .theme-option {
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          padding: 12px 16px;
          border-radius: var(--radius-sm);
          border: 1px solid var(--border-color);
          background: var(--bg-secondary);
          color: var(--text-secondary);
          cursor: pointer;
          font-size: 13px;
          font-weight: 500;
          transition: var(--transition);
          position: relative;
        }

        .theme-option:hover {
          border-color: var(--primary);
          color: var(--text-primary);
        }

        .theme-option.active {
          border-color: var(--primary);
          background: rgba(79, 70, 229, 0.08);
          color: var(--primary);
          font-weight: 600;
        }

        .theme-check {
          position: absolute;
          top: 6px;
          right: 6px;
          color: var(--primary);
        }

        .accent-options {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
        }

        .accent-option {
          width: 40px;
          height: 40px;
          border-radius: var(--radius-full);
          border: 2px solid transparent;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: var(--transition);
        }

        .accent-option.active {
          border-color: var(--text-primary);
          box-shadow: 0 0 0 3px var(--bg-card), 0 0 0 5px var(--text-primary);
        }

        .accent-option:hover {
          transform: scale(1.1);
        }

        /* Responsive */
        @media (max-width: 900px) {
          .settings-grid {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 768px) {
          .settings-page {
            padding: 16px;
          }
          .theme-options {
            flex-direction: column;
          }
          .setting-row {
            flex-direction: column;
            align-items: flex-start;
            gap: 10px;
          }
          .setting-info {
            width: 100%;
          }
        }
      `}</style>
    </motion.div>
  );
}
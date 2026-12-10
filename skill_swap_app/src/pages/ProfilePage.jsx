import { motion } from 'framer-motion';
import { HiOutlineBadgeCheck, HiOutlineBookOpen, HiOutlineCalendar, HiOutlineMail, HiOutlinePencil, HiOutlineStar } from 'react-icons/hi';
import { currentUser } from '../data/mockData';
import { useAuth } from '../contexts/useAuth';

const stats = [
  { key: 'completedSessions', label: 'Sessions', icon: HiOutlineCalendar },
  { key: 'teachingHours', label: 'Teaching hours', icon: HiOutlineBookOpen },
  { key: 'rating', label: 'Rating', icon: HiOutlineStar },
];

export default function ProfilePage() {
  const { user } = useAuth();
  const profile = { ...currentUser, ...user };

  return (
    <motion.div className="page-container profile-page" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
      <section className="profile-hero glass-card">
        <div className="profile-avatar">
          {profile.avatar ? <img src={profile.avatar} alt={profile.name} /> : profile.name.charAt(0)}
        </div>
        <div className="profile-heading">
          <span className="profile-level">Level {profile.level || 1}</span>
          <h1>{profile.name}</h1>
          <p>{profile.bio || 'Ready to learn and share skills with the community.'}</p>
          <div className="profile-contact"><HiOutlineMail size={16} /> {profile.email}</div>
        </div>
        <button className="btn btn-secondary profile-edit" type="button"><HiOutlinePencil size={16} /> Edit profile</button>
      </section>

      <section className="profile-stats">
        {stats.map(({ key, label, icon: Icon }) => (
          <div className="glass-card profile-stat" key={key}>
            <Icon size={20} />
            <strong>{key === 'rating' ? profile.ratings?.average || '0.0' : profile[key] || 0}</strong>
            <span>{label}</span>
          </div>
        ))}
        <div className="glass-card profile-stat"><HiOutlineBadgeCheck size={20} /><strong>{profile.xp || 0}</strong><span>XP earned</span></div>
      </section>

      <div className="profile-columns">
        <section className="glass-card profile-section">
          <h2>Skills I teach</h2>
          <div className="profile-tags">{(profile.skillsToTeach || []).map((skill) => <span className="badge badge-primary" key={skill}>{skill}</span>)}</div>
        </section>
        <section className="glass-card profile-section">
          <h2>Skills I&apos;m learning</h2>
          <div className="profile-tags">{(profile.skillsToLearn || []).map((skill) => <span className="badge badge-secondary" key={skill}>{skill}</span>)}</div>
        </section>
      </div>

      <style>{`
        .profile-page { display: flex; flex-direction: column; gap: 20px; }
        .profile-hero { display: flex; align-items: center; gap: 20px; padding: 28px; }
        .profile-avatar { width: 88px; height: 88px; flex: 0 0 88px; display: grid; place-items: center; border-radius: 50%; background: var(--primary-gradient); color: white; font-size: 34px; font-weight: 700; overflow: hidden; }
        .profile-avatar img { width: 100%; height: 100%; object-fit: cover; }
        .profile-heading { flex: 1; }
        .profile-heading h1 { margin: 4px 0 6px; }
        .profile-heading p { margin: 0 0 10px; color: var(--text-secondary); max-width: 680px; }
        .profile-level, .profile-contact { color: var(--text-muted); font-size: 13px; }
        .profile-contact { display: flex; align-items: center; gap: 6px; }
        .profile-edit { white-space: nowrap; }
        .profile-stats { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; }
        .profile-stat { padding: 20px; display: flex; flex-direction: column; gap: 6px; }
        .profile-stat svg { color: var(--primary-color); }
        .profile-stat strong { font-size: 24px; }
        .profile-stat span { color: var(--text-muted); font-size: 13px; }
        .profile-columns { display: grid; grid-template-columns: repeat(2, 1fr); gap: 20px; }
        .profile-section { padding: 24px; }
        .profile-section h2 { margin: 0 0 16px; font-size: 18px; }
        .profile-tags { display: flex; flex-wrap: wrap; gap: 8px; }
        @media (max-width: 700px) {
          .profile-hero { align-items: flex-start; flex-wrap: wrap; }
          .profile-edit { margin-left: 108px; }
          .profile-stats, .profile-columns { grid-template-columns: repeat(2, 1fr); }
        }
      `}</style>
    </motion.div>
  );
}
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { skills, mentors, challenges, leaderboard, communityPosts } from '../data/mockData';
import { HiOutlineArrowRight } from 'react-icons/hi';



const stagger = {
  animate: { transition: { staggerChildren: 0.08 } }
};

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

export default function HomePage() {
  return (
    <div className="page-container home-page">
      {/* Hero Banner */}
      <motion.section className="hero-banner glass-card" initial="initial" animate="animate" variants={stagger}>
        <motion.div className="hero-content" variants={fadeUp}>
          <div className="hero-badge">🎉 Community-Powered Learning</div>
          <h1 className="hero-title">Learn, Teach &<br />Grow <span className="gradient-text">Together</span></h1>
          <p className="hero-subtitle">Exchange skills with real people. No money involved — just pure knowledge sharing and community growth.</p>
          <div className="hero-actions">
            <Link to="/skill-match" className="btn btn-primary btn-lg">Find Your Mentor <HiOutlineArrowRight size={18} /></Link>
            <Link to="/community" className="btn btn-secondary btn-lg">Explore Community</Link>
          </div>
          <div className="hero-stats">
            <div className="hero-stat"><span className="hero-stat-value">12K+</span><span className="hero-stat-label">Learners</span></div>
            <div className="hero-stat"><span className="hero-stat-value">3.5K+</span><span className="hero-stat-label">Mentors</span></div>
            <div className="hero-stat"><span className="hero-stat-value">25K+</span><span className="hero-stat-label">Sessions</span></div>
          </div>
        </motion.div>
        <motion.div className="hero-visual" variants={fadeUp}>
          <div className="hero-illustration">
            <div className="floating-card card-1">⚛️ React</div>
            <div className="floating-card card-2">🐍 Python</div>
            <div className="floating-card card-3">🎨 Design</div>
            <div className="floating-card card-4">🤖 ML</div>
            <div className="hero-circle"></div>
          </div>
        </motion.div>
      </motion.section>

      {/* Popular Skills */}
      <motion.section className="section-spacing" initial="initial" whileInView="animate" viewport={{ once: true }} variants={stagger}>
        <div className="section-header">
          <h2 className="section-title">🔥 Popular Skills</h2>
          <Link to="/skill-match" className="btn btn-ghost">View All <HiOutlineArrowRight size={16} /></Link>
        </div>
        <div className="skills-grid">
          {skills.slice(0, 6).map(skill => (
            <motion.div key={skill.id} className="skill-card glass-card" variants={fadeUp}>
              <span className="skill-icon">{skill.icon}</span>
              <div className="skill-info">
                <h4>{skill.name}</h4>
                <span className="skill-category badge badge-secondary">{skill.category}</span>
              </div>
              <div className="skill-meta">
                <span>{skill.learners} learners</span>
                <span>{skill.mentors} mentors</span>
              </div>
              {skill.trending && <span className="trending-badge">📈 Trending</span>}
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Top Mentors */}
      <motion.section className="section-spacing" initial="initial" whileInView="animate" viewport={{ once: true }} variants={stagger}>
        <div className="section-header">
          <h2 className="section-title">⭐ Top Mentors</h2>
          <Link to="/leaderboard" className="btn btn-ghost">Leaderboard <HiOutlineArrowRight size={16} /></Link>
        </div>
        <div className="mentors-grid">
          {mentors.slice(0, 4).map(mentor => (
            <motion.div key={mentor.id} className="mentor-card glass-card" variants={fadeUp}>
              <div className="mentor-avatar">
                {mentor.avatar ? <img src={mentor.avatar} alt={mentor.name} /> : <span>{mentor.name.charAt(0)}</span>}
                <span className="mentor-badge">{mentor.badge}</span>
              </div>
              <h4>{mentor.name}</h4>
              <p className="mentor-title">{mentor.title}</p>
              <div className="mentor-rating">
                <span className="stars">{'⭐'.repeat(Math.floor(mentor.rating))}</span>
                <span className="rating-num">{mentor.rating}</span>
              </div>
              <div className="mentor-skills">
                {mentor.skills.slice(0, 3).map(s => <span key={s} className="badge badge-primary">{s}</span>)}
              </div>
              <Link to={`/skill-match`} className="btn btn-primary btn-sm" style={{width: '100%', marginTop: 8}}>Request Session</Link>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Community Highlights + Daily Challenge + Leaderboard */}
      <div className="home-bottom-grid">
        {/* Community Highlights */}
        <motion.section className="section-spacing" initial="initial" whileInView="animate" viewport={{ once: true }} variants={stagger}>
          <h2 className="section-title">💬 Community Highlights</h2>
          <div className="highlights-list">
            {[0, 1, 2].map(i => (
              <motion.div key={i} className="highlight-item glass-card" variants={fadeUp}>
                <div className="highlight-author">
                  <div className="avatar-xs">{communityPosts[i].author.name.charAt(0)}</div>
                  <div>
                    <strong>{communityPosts[i].author.name}</strong>
                    <span className="text-muted"> in #{communityPosts[i].channel}</span>
                  </div>
                </div>
                <p className="highlight-content">{communityPosts[i].content.slice(0, 100)}...</p>
                <div className="highlight-meta">
                  <span>👍 {communityPosts[i].upvotes}</span>
                  <span>💬 {communityPosts[i].comments}</span>
                </div>
              </motion.div>
            ))}
          </div>
          <Link to="/community" className="btn btn-secondary" style={{marginTop: 12}}>Join the Conversation <HiOutlineArrowRight size={16} /></Link>
        </motion.section>

        {/* Daily Challenge */}
        <motion.section className="section-spacing" initial="initial" whileInView="animate" viewport={{ once: true }}>
          <h2 className="section-title">🧩 Daily Challenge</h2>
          <motion.div className="challenge-preview glass-card" variants={fadeUp}>
            <div className="challenge-type-badge badge badge-accent">Today's Challenge</div>
            <h3>{challenges[0].title}</h3>
            <p>{challenges[0].desc.slice(0, 80)}...</p>
            <div className="challenge-meta">
              <span className="badge" style={{background: 'rgba(245,158,11,0.1)', color: '#F59E0B'}}>{challenges[0].difficulty}</span>
              <span className="badge badge-primary">{challenges[0].xp} XP</span>
            </div>
            <Link to="/challenges" className="btn btn-accent" style={{width: '100%', marginTop: 8}}>Solve Challenge</Link>
          </motion.div>
        </motion.section>

        {/* Leaderboard Preview */}
        <motion.section className="section-spacing" initial="initial" whileInView="animate" viewport={{ once: true }}>
          <h2 className="section-title">🏆 Leaderboard Preview</h2>
          <motion.div className="leaderboard-preview glass-card" variants={fadeUp}>
            {leaderboard.teachers.slice(0, 3).map((item, idx) => (
              <div key={item.rank} className="leaderboard-row">
                <span className={`rank-badge rank-${idx + 1}`}>{idx === 0 ? '🥇' : idx === 1 ? '🥈' : '🥉'}</span>
                <div className="rank-avatar avatar-xs">{item.user.name.charAt(0)}</div>
                <div className="rank-info">
                  <strong>{item.user.name}</strong>
                  <span>{item.xp} XP</span>
                </div>
              </div>
            ))}
<Link to="/leaderboard" className="btn btn-ghost" style={{width: '100%', marginTop: 8}}>Full Leaderboard 🏆</Link>
          </motion.div>
        </motion.section>
      </div>

      <style>{`
        .home-page { padding-bottom: 60px; }
        .hero-banner {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 40px;
          padding: 60px;
          margin-bottom: 40px;
          border-radius: var(--radius-xl);
          background: linear-gradient(135deg, rgba(79,70,229,0.05), rgba(6,182,212,0.05));
          position: relative;
          overflow: hidden;
        }
        @media (max-width: 900px) {
          .hero-banner { grid-template-columns: 1fr; padding: 40px 24px; }
          .hero-visual { display: none; }
        }
        .hero-badge {
          display: inline-block;
          padding: 6px 16px;
          border-radius: var(--radius-full);
          background: rgba(79,70,229,0.1);
          color: var(--primary);
          font-size: 13px;
          font-weight: 600;
          margin-bottom: 16px;
        }
        .hero-title {
          font-size: 48px;
          font-weight: 800;
          line-height: 1.1;
          margin-bottom: 16px;
          color: var(--text-primary);
        }
        @media (max-width: 768px) { .hero-title { font-size: 32px; } }
        .gradient-text {
          background: linear-gradient(135deg, var(--primary), var(--secondary));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        .hero-subtitle {
          font-size: 16px;
          color: var(--text-secondary);
          max-width: 480px;
          margin-bottom: 24px;
          line-height: 1.7;
        }
        .hero-actions { display: flex; gap: 12px; flex-wrap: wrap; margin-bottom: 32px; }
        .hero-stats { display: flex; gap: 32px; }
        .hero-stat-value { display: block; font-size: 24px; font-weight: 700; color: var(--text-primary); }
        .hero-stat-label { font-size: 13px; color: var(--text-muted); }
        .hero-visual { display: flex; align-items: center; justify-content: center; }
        .hero-illustration {
          position: relative;
          width: 300px;
          height: 300px;
        }
        .hero-circle {
          width: 200px;
          height: 200px;
          border-radius: 50%;
          background: linear-gradient(135deg, var(--primary), var(--secondary));
          opacity: 0.1;
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          animation: pulse-glow 3s infinite;
        }
        .floating-card {
          position: absolute;
          padding: 10px 20px;
          border-radius: var(--radius-md);
          background: var(--bg-card);
          border: 1px solid var(--border-color);
          box-shadow: var(--shadow-md);
          font-weight: 600;
          font-size: 14px;
          animation: float 4s ease-in-out infinite;
        }
        .card-1 { top: 20px; left: 20px; animation-delay: 0s; }
        .card-2 { top: 60px; right: 20px; animation-delay: 0.5s; }
        .card-3 { bottom: 40px; left: 40px; animation-delay: 1s; }
        .card-4 { bottom: 60px; right: 30px; animation-delay: 1.5s; }
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        .section-spacing { margin-bottom: 40px; }
        .section-header { display: flex; align-items: center; justify-content: space-between; margin-bottom: 16px; }
        .skills-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }
        @media (max-width: 768px) { .skills-grid { grid-template-columns: 1fr 1fr; } }
        @media (max-width: 480px) { .skills-grid { grid-template-columns: 1fr; } }
        .skill-card {
          padding: 20px;
          position: relative;
          cursor: pointer;
        }
        .skill-card:hover { transform: translateY(-2px); }
        .skill-icon { font-size: 32px; display: block; margin-bottom: 8px; }
        .skill-info { margin-bottom: 8px; }
        .skill-info h4 { font-size: 16px; font-weight: 600; color: var(--text-primary); margin-bottom: 4px; }
        .skill-category { font-size: 11px; }
        .skill-meta { display: flex; gap: 12px; font-size: 12px; color: var(--text-muted); }
        .trending-badge { position: absolute; top: 12px; right: 12px; font-size: 12px; }
        .mentors-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; }
        @media (max-width: 900px) { .mentors-grid { grid-template-columns: repeat(2, 1fr); } }
        @media (max-width: 480px) { .mentors-grid { grid-template-columns: 1fr; } }
        .mentor-card { padding: 24px; text-align: center; }
        .mentor-avatar {
          width: 64px;
          height: 64px;
          border-radius: 50%;
          background: linear-gradient(135deg, var(--primary), var(--secondary));
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-weight: 700;
          font-size: 24px;
          margin: 0 auto 12px;
          position: relative;
          overflow: hidden;
        }
        .mentor-avatar img { width: 100%; height: 100%; object-fit: cover; }
        .mentor-badge {
          position: absolute;
          bottom: -4px;
          left: 50%;
          transform: translateX(-50%);
          font-size: 9px;
          padding: 2px 8px;
          border-radius: var(--radius-full);
          background: var(--accent);
          color: white;
          white-space: nowrap;
          font-weight: 600;
        }
        .mentor-card h4 { font-size: 16px; font-weight: 600; color: var(--text-primary); margin-bottom: 4px; }
        .mentor-title { font-size: 12px; color: var(--text-muted); margin-bottom: 8px; }
        .mentor-rating { margin-bottom: 8px; }
        .stars { font-size: 14px; }
        .rating-num { font-size: 13px; color: var(--text-muted); margin-left: 4px; }
        .mentor-skills { display: flex; flex-wrap: wrap; gap: 4px; justify-content: center; }
        .home-bottom-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
        @media (max-width: 900px) { .home-bottom-grid { grid-template-columns: 1fr; } }
        .highlights-list { display: flex; flex-direction: column; gap: 12px; }
        .highlight-item { padding: 16px; }
        .highlight-author { display: flex; align-items: center; gap: 8px; margin-bottom: 8px; }
        .avatar-xs {
          width: 28px; height: 28px;
          border-radius: 50%;
          background: linear-gradient(135deg, var(--primary), var(--secondary));
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-size: 12px;
          font-weight: 600;
          flex-shrink: 0;
        }
        .highlight-author strong { font-size: 13px; color: var(--text-primary); }
        .text-muted { font-size: 12px; color: var(--text-muted); }
        .highlight-content { font-size: 13px; color: var(--text-secondary); line-height: 1.6; margin-bottom: 8px; }
        .highlight-meta { display: flex; gap: 16px; font-size: 12px; color: var(--text-muted); }
        .challenge-preview { padding: 24px; }
        .challenge-type-badge { margin-bottom: 12px; }
        .challenge-preview h3 { font-size: 18px; font-weight: 700; color: var(--text-primary); margin-bottom: 8px; }
        .challenge-preview p { font-size: 13px; color: var(--text-secondary); margin-bottom: 12px; line-height: 1.6; }
        .challenge-meta { display: flex; gap: 8px; margin-bottom: 8px; }
        .leaderboard-preview { padding: 20px; }
        .leaderboard-row { display: flex; align-items: center; gap: 10px; padding: 10px 0; border-bottom: 1px solid var(--border-color); }
        .leaderboard-row:last-child { border-bottom: none; }
        .rank-badge { font-size: 20px; width: 30px; text-align: center; }
        .rank-info { flex: 1; }
        .rank-info strong { display: block; font-size: 13px; color: var(--text-primary); }
        .rank-info span { font-size: 12px; color: var(--text-muted); }
      `}</style>
    </div>
  );
}

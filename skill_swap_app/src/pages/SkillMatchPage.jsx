import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { mentors } from '../data/mockData';
import { HiOutlineArrowRight, HiOutlineSearch, HiOutlineSparkles } from 'react-icons/hi';

export default function SkillMatchPage() {
  const [query, setQuery] = useState('');

  const filteredMentors = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return mentors;

    return mentors.filter((mentor) => {
      const haystack = [mentor.name, mentor.title, ...(mentor.skills || [])]
        .join(' ')
        .toLowerCase();
      return haystack.includes(normalized);
    });
  }, [query]);

  return (
    <div className="page-container skill-match-page">
      <section className="glass-card hero-card">
        <div className="hero-copy">
          <div className="section-badge">
            <HiOutlineSparkles size={16} /> Find your perfect mentor
          </div>
          <h1>Discover mentors who can help you level up.</h1>
          <p>
            Browse experienced mentors by topic, skill, and teaching style. Start with one session and grow faster.
          </p>
        </div>

        <label className="search-box">
          <HiOutlineSearch size={18} />
          <input
            type="text"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search by skill or mentor name"
          />
        </label>
      </section>

      <section className="mentor-results">
        <div className="section-heading">
          <h2>Available mentors</h2>
          <span>{filteredMentors.length} matches</span>
        </div>

        <div className="mentor-grid">
          {filteredMentors.map((mentor) => (
            <article key={mentor.id} className="mentor-card glass-card">
              <div className="mentor-avatar">
                {mentor.avatar ? <img src={mentor.avatar} alt={mentor.name} /> : <span>{mentor.name.charAt(0)}</span>}
                <span className="mentor-badge">{mentor.badge}</span>
              </div>

              <h3>{mentor.name}</h3>
              <p className="mentor-title">{mentor.title}</p>
              <div className="mentor-stats">
                <span>⭐ {mentor.rating}</span>
                <span>{mentor.sessions} sessions</span>
              </div>

              <div className="mentor-skills">
                {(mentor.skills || []).slice(0, 3).map((skill) => (
                  <span key={skill} className="skill-pill">{skill}</span>
                ))}
              </div>

              <Link to="/dashboard" className="btn btn-primary" style={{ width: '100%', marginTop: 12 }}>
                Request Session <HiOutlineArrowRight size={16} />
              </Link>
            </article>
          ))}
        </div>
      </section>

      <style>{`
        .skill-match-page { display: flex; flex-direction: column; gap: 24px; padding-bottom: 48px; }
        .hero-card {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 20px;
          padding: 28px;
          border-radius: var(--radius-xl);
        }
        .hero-copy h1 {
          font-size: 32px;
          font-weight: 800;
          color: var(--text-primary);
          margin: 8px 0 10px;
        }
        .hero-copy p {
          color: var(--text-secondary);
          max-width: 640px;
          line-height: 1.7;
        }
        .section-badge {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 6px 12px;
          border-radius: var(--radius-full);
          background: rgba(79,70,229,0.1);
          color: var(--primary);
          font-weight: 600;
          font-size: 13px;
        }
        .search-box {
          display: flex;
          align-items: center;
          gap: 8px;
          min-width: 300px;
          padding: 12px 14px;
          border-radius: var(--radius-md);
          background: var(--bg-secondary);
          border: 1px solid var(--border-color);
        }
        .search-box input {
          width: 100%;
          border: 0;
          outline: none;
          background: transparent;
          color: var(--text-primary);
        }
        .section-heading {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 14px;
        }
        .section-heading h2 {
          font-size: 20px;
          font-weight: 700;
          color: var(--text-primary);
        }
        .section-heading span {
          color: var(--text-muted);
          font-size: 13px;
        }
        .mentor-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 16px;
        }
        .mentor-card {
          padding: 20px;
          text-align: center;
        }
        .mentor-avatar {
          width: 72px;
          height: 72px;
          border-radius: 50%;
          background: linear-gradient(135deg, var(--primary), var(--secondary));
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-weight: 700;
          font-size: 26px;
          margin: 0 auto 10px;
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
        .mentor-card h3 { font-size: 18px; font-weight: 700; color: var(--text-primary); margin-bottom: 4px; }
        .mentor-title { font-size: 13px; color: var(--text-muted); margin-bottom: 10px; }
        .mentor-stats {
          display: flex;
          justify-content: center;
          gap: 12px;
          color: var(--text-secondary);
          font-size: 13px;
          margin-bottom: 10px;
        }
        .mentor-skills { display: flex; flex-wrap: wrap; gap: 6px; justify-content: center; }
        .skill-pill {
          padding: 4px 8px;
          border-radius: var(--radius-full);
          background: rgba(79,70,229,0.1);
          color: var(--primary);
          font-size: 12px;
          font-weight: 600;
        }
        @media (max-width: 900px) {
          .hero-card { flex-direction: column; align-items: stretch; }
          .search-box { min-width: 0; }
          .mentor-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
        }
        @media (max-width: 600px) {
          .mentor-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </div>
  );
}

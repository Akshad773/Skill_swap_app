import { useMemo, useState } from 'react';
import { challenges } from '../data/mockData';
import { HiOutlineSparkles, HiOutlineClock, HiOutlineBadgeCheck } from 'react-icons/hi';

export default function ChallengesPage() {
  const [activeFilter, setActiveFilter] = useState('all');

  const visibleChallenges = useMemo(() => {
    if (activeFilter === 'all') return challenges;
    return challenges.filter((challenge) => challenge.type === activeFilter);
  }, [activeFilter]);

  return (
    <div className="page-container challenges-page">
      <section className="glass-card hero-card">
        <div>
          <div className="section-badge">
            <HiOutlineSparkles size={16} /> Skill challenges
          </div>
          <h1>Sharpen your skills with fresh challenges.</h1>
          <p>Pick a challenge, earn XP, and build momentum with daily and weekly quests.</p>
        </div>

        <div className="filter-group">
          {['all', 'daily', 'weekly'].map((filter) => (
            <button
              key={filter}
              type="button"
              className={`filter-chip ${activeFilter === filter ? 'active' : ''}`}
              onClick={() => setActiveFilter(filter)}
            >
              {filter === 'all' ? 'All' : filter.charAt(0).toUpperCase() + filter.slice(1)}
            </button>
          ))}
        </div>
      </section>

      <section className="challenge-list">
        {visibleChallenges.map((challenge) => (
          <article key={challenge.id} className="challenge-card glass-card">
            <div className="challenge-top">
              <div className="challenge-icon">{challenge.icon}</div>
              <div>
                <h3>{challenge.title}</h3>
                <p>{challenge.desc}</p>
              </div>
            </div>

            <div className="challenge-meta">
              <span className="pill">{challenge.difficulty}</span>
              <span className="pill pill-accent">+{challenge.xp} XP</span>
              <span className="pill secondary">
                <HiOutlineClock size={14} /> {challenge.timeLeft}
              </span>
            </div>

            <div className="challenge-footer">
              <span>
                <HiOutlineBadgeCheck size={15} /> {challenge.submissions} submissions
              </span>
              <button type="button" className="btn btn-primary btn-sm">
                Start Challenge
              </button>
            </div>
          </article>
        ))}
      </section>

      <style>{`
        .challenges-page { display: flex; flex-direction: column; gap: 20px; padding-bottom: 48px; }
        .hero-card {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 20px;
          padding: 28px;
          border-radius: var(--radius-xl);
        }
        .hero-card h1 {
          font-size: 32px;
          font-weight: 800;
          color: var(--text-primary);
          margin: 8px 0 8px;
        }
        .hero-card p {
          color: var(--text-secondary);
          max-width: 620px;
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
        .filter-group { display: flex; gap: 8px; flex-wrap: wrap; }
        .filter-chip {
          border: 1px solid var(--border-color);
          border-radius: var(--radius-full);
          padding: 8px 12px;
          background: var(--bg-secondary);
          color: var(--text-secondary);
          font-weight: 600;
        }
        .filter-chip.active {
          background: var(--primary);
          color: white;
          border-color: var(--primary);
        }
        .challenge-list { display: flex; flex-direction: column; gap: 14px; }
        .challenge-card { padding: 20px; }
        .challenge-top { display: flex; gap: 14px; align-items: flex-start; }
        .challenge-icon { font-size: 28px; }
        .challenge-top h3 { font-size: 18px; font-weight: 700; color: var(--text-primary); margin-bottom: 6px; }
        .challenge-top p { color: var(--text-secondary); line-height: 1.6; }
        .challenge-meta { display: flex; gap: 8px; flex-wrap: wrap; margin: 12px 0 14px; }
        .pill {
          display: inline-flex;
          align-items: center;
          gap: 4px;
          padding: 6px 10px;
          border-radius: var(--radius-full);
          background: rgba(15,23,42,0.06);
          color: var(--text-secondary);
          font-size: 12px;
          font-weight: 600;
        }
        .pill-accent { background: rgba(16,185,129,0.14); color: #059669; }
        .pill.secondary { background: rgba(245,158,11,0.14); color: #d97706; }
        .challenge-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 10px;
          color: var(--text-muted);
          font-size: 13px;
        }
        @media (max-width: 800px) {
          .hero-card { flex-direction: column; align-items: stretch; }
          .challenge-footer { flex-direction: column; align-items: flex-start; }
        }
      `}</style>
    </div>
  );
}

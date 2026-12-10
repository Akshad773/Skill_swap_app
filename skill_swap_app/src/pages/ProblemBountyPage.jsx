import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  HiPlus,
  HiCheck,
  HiClock,
  HiLightningBolt,
} from 'react-icons/hi';
import { problemsApi } from '../api/problemsApi';
import { useAuth } from '../contexts/useAuth';

const difficultyColors = {
  Easy: { bg: 'rgba(16, 185, 129, 0.1)', color: '#10B981', label: 'Easy' },
  Medium: { bg: 'rgba(245, 158, 11, 0.1)', color: '#F59E0B', label: 'Medium' },
  Hard: { bg: 'rgba(239, 68, 68, 0.1)', color: '#EF4444', label: 'Hard' },
};

const statusConfig = {
  open: { color: '#10B981', bg: 'rgba(16, 185, 129, 0.1)', label: 'Open' },
  'in-progress': { color: '#3B82F6', bg: 'rgba(59, 130, 246, 0.1)', label: 'In Progress' },
  solved: { color: '#8B5CF6', bg: 'rgba(139, 92, 246, 0.1)', label: 'Solved' },
};

const tagOptions = [
  'React.js',
  'JavaScript',
  'Python',
  'CSS',
  'Node.js',
  'SQL',
  'Docker',
  'DevOps',
  'TypeScript',
  'Database',
  'Performance',
  'Hooks',
  'Responsive',
  'Rust',
  'Systems',
];

export default function ProblemBountyPage() {
  const { user: currentUser } = useAuth();
  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');
  const [difficulty, setDifficulty] = useState('Easy');
  const [reward, setReward] = useState('');
  const [selectedTags, setSelectedTags] = useState([]);
  const [tagInput, setTagInput] = useState('');
  const [localProblems, setLocalProblems] = useState([]);
  const [requestError, setRequestError] = useState('');

  useEffect(() => {
    let active = true;
    problemsApi.list()
      .then((items) => {
        if (active) setLocalProblems(items);
      })
      .catch((error) => {
        if (active) setRequestError(error.message || 'Could not load problems');
      });
    return () => {
      active = false;
    };
  }, []);


  const handleAddTag = (tag) => {
    if (!selectedTags.includes(tag) && selectedTags.length < 5) {
      setSelectedTags((prev) => [...prev, tag]);
    }
    setTagInput('');
  };

  const handleRemoveTag = (tag) => {
    setSelectedTags((prev) => prev.filter((t) => t !== tag));
  };

  const handleCreateProblem = async () => {
    if (!title.trim() || !desc.trim() || !reward) return;
    setRequestError('');
    try {
      const problem = await problemsApi.create({
        title: title.trim(),
        description: desc.trim(),
        difficulty,
        reward: Number(reward),
        tags: selectedTags,
      });
      setLocalProblems((prev) => [problem, ...prev]);
      setTitle('');
      setDesc('');
      setDifficulty('Easy');
      setReward('');
      setSelectedTags([]);
      setShowForm(false);
    } catch (error) {
      setRequestError(error.message || 'Could not create problem');
    }
  };

  const handleAcceptSolution = async (problemId) => {
    setRequestError('');
    try {
      const updated = await problemsApi.accept(problemId);
      setLocalProblems((prev) => prev.map((problem) => problem.id === problemId ? updated : problem));
    } catch (error) {
      setRequestError(error.message || 'Could not accept this problem');
    }
  };

  const handleMarkSolved = async (problemId) => {
    setRequestError('');
    try {
      const updated = await problemsApi.patch(problemId, { status: 'solved' });
      setLocalProblems((prev) => prev.map((problem) => problem.id === problemId ? updated : problem));
    } catch (error) {
      setRequestError(error.message || 'Could not mark this problem solved');
    }
  };


  const filteredTags = tagOptions.filter(
    (tag) =>
      !selectedTags.includes(tag) &&
      tag.toLowerCase().includes(tagInput.toLowerCase())
  );

  return (
    <div className="page-container problem-bounty-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">
            <HiLightningBolt size={28} style={{ color: 'var(--accent)' }} />
            {' '}Problem Bounty
          </h1>
          <p className="page-subtitle">Solve problems, earn rewards, help the community</p>
        </div>
        <motion.button
          className="btn btn-primary"
          onClick={() => setShowForm(!showForm)}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <HiPlus size={18} />
          {showForm ? 'Cancel' : 'Create Problem'}
        </motion.button>
      </div>

      {/* Create Problem Form */}
      <AnimatePresence>
        {showForm && (
          <motion.div
            className="create-form glass-card"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="form-grid">
              <div className="form-group full-width">
                <label className="form-label">Problem Title</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="e.g., Optimize SQL query for 1M+ records"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                />
              </div>

              <div className="form-group full-width">
                <label className="form-label">Description</label>
                <textarea
                  className="form-input form-textarea"
                  placeholder="Describe the problem in detail..."
                  value={desc}
                  onChange={(e) => setDesc(e.target.value)}
                  rows={4}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Difficulty</label>
                <select
                  className="form-input"
                  value={difficulty}
                  onChange={(e) => setDifficulty(e.target.value)}
                >
                  <option value="Easy">Easy</option>
                  <option value="Medium">Medium</option>
                  <option value="Hard">Hard</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Reward Points</label>
                <input
                  type="number"
                  className="form-input"
                  placeholder="e.g., 50"
                  value={reward}
                  onChange={(e) => setReward(e.target.value)}
                  min={1}
                />
              </div>

              <div className="form-group full-width">
                <label className="form-label">Tags</label>
                <div className="tags-input-wrapper">
                  <div className="selected-tags">
                    {selectedTags.map((tag) => (
                      <span key={tag} className="tag-chip">
                        {tag}
                        <button
                          className="tag-remove"
                          onClick={() => handleRemoveTag(tag)}
                        >
                          &times;
                        </button>
                      </span>
                    ))}
                  </div>
                  <div className="tag-autocomplete">
                    <input
                      type="text"
                      className="form-input tag-input"
                      placeholder="Search or type to add tags..."
                      value={tagInput}
                      onChange={(e) => setTagInput(e.target.value)}
                    />
                    {tagInput && filteredTags.length > 0 && (
                      <div className="tag-suggestions">
                        {filteredTags.map((tag) => (
                          <button
                            key={tag}
                            className="tag-suggestion"
                            onClick={() => handleAddTag(tag)}
                          >
                            {tag}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div className="form-actions">
              <motion.button
                className="btn btn-primary"
                onClick={handleCreateProblem}
                disabled={!title.trim() || !desc.trim() || !reward}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <HiLightningBolt size={16} />
                Post Problem
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Problem List */}
      <div className="problem-list">
        {requestError && <p role="alert" className="text-error">{requestError}</p>}
        <AnimatePresence mode="popLayout">
          {localProblems.map((problem, index) => {
            const diffStyle = difficultyColors[problem.difficulty] || difficultyColors.Easy;
            const stStyle = statusConfig[problem.status] || statusConfig.open;

            return (
              <motion.div
                key={problem.id}
                className="problem-card glass-card"
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{
                  duration: 0.3,
                  delay: index * 0.05,
                  layout: { duration: 0.2 },
                }}
              >
                <div className="problem-main">
                  <div className="problem-header">
                    <h3 className="problem-title">{problem.title}</h3>
                    <div className="problem-badges">
                      <span
                        className="badge"
                        style={{
                          background: diffStyle.bg,
                          color: diffStyle.color,
                        }}
                      >
                        {problem.difficulty}
                      </span>
                      <span
                        className="badge"
                        style={{
                          background: stStyle.bg,
                          color: stStyle.color,
                        }}
                      >
                        {problem.status === 'in-progress' ? (
                          <HiClock size={12} />
                        ) : problem.status === 'solved' ? (
                          <HiCheck size={12} />
                        ) : null}
                        {stStyle.label}
                      </span>
                    </div>
                  </div>

                  <p className="problem-desc">{problem.desc}</p>

                  <div className="problem-meta">
                    <div className="problem-author">
                      <div className="pa-avatar">
                        {problem.author.name.charAt(0)}
                      </div>
                      <span className="pa-name">{problem.author.name}</span>
                      <span className="pa-time">{problem.time}</span>
                    </div>
                    <div className="problem-tags">
                      {problem.tags.map((tag) => (
                        <span key={tag} className="problem-tag">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="problem-sidebar">
                  <div className="reward-display">
                    <span className="reward-icon">⚡</span>
                    <span className="reward-value">{problem.reward}</span>
                    <span className="reward-label">Points</span>
                  </div>

                  {problem.status === 'open' && problem.author.id !== currentUser?.id && (
                    <motion.button
                      className="btn btn-accept"
                      onClick={() => handleAcceptSolution(problem.id)}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <HiLightningBolt size={16} />
                      Accept & Solve
                    </motion.button>
                  )}

                  {problem.status === 'open' && problem.author.id === currentUser?.id && (
                    <motion.button
                      className="btn btn-accept"
                      onClick={() => handleAcceptSolution(problem.id)}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <HiCheck size={16} />
                      Mark Solved
                    </motion.button>
                  )}

                  {problem.status === 'in-progress' && (
                    <>
                      <div className="solver-info">
                        <HiClock size={14} />
                        <span>Being solved by {problem.solver?.name || 'someone'}</span>
                      </div>
                      {problem.author.id === currentUser?.id && (
                        <motion.button
                          className="btn btn-accept"
                          onClick={() => handleMarkSolved(problem.id)}
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                        >
                          <HiCheck size={16} />
                          Mark Solved
                        </motion.button>
                      )}
                    </>
                  )}

                  {problem.status === 'solved' && problem.solver && (
                    <div className="solver-info solved">
                      <HiCheck size={14} />
                      <span>Solved by {problem.solver.name}</span>
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      <style>{`
        .problem-bounty-page {
          display: flex;
          flex-direction: column;
        }

        .page-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 24px;
          flex-wrap: wrap;
          gap: 12px;
        }

        .page-title {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 28px;
        }

        /* Create Form */
        .create-form {
          padding: 24px;
          margin-bottom: 24px;
          overflow: hidden;
        }

        .form-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 16px;
        }

        .form-group {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .form-group.full-width {
          grid-column: 1 / -1;
        }

        .form-label {
          font-size: 13px;
          font-weight: 600;
          color: var(--text-secondary);
        }

        .form-input {
          padding: 10px 14px;
          border-radius: var(--radius-sm);
          border: 1px solid var(--border-color);
          background: var(--bg-secondary);
          color: var(--text-primary);
          font-size: 14px;
          transition: var(--transition);
        }

        .form-input:focus {
          border-color: var(--primary);
          box-shadow: 0 0 0 3px rgba(79, 70, 229, 0.1);
        }

        .form-textarea {
          resize: vertical;
          min-height: 80px;
        }

        .tags-input-wrapper {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .selected-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
        }

        .tag-chip {
          display: inline-flex;
          align-items: center;
          gap: 4px;
          padding: 4px 10px;
          border-radius: var(--radius-full);
          background: rgba(79, 70, 229, 0.1);
          color: var(--primary);
          font-size: 12px;
          font-weight: 500;
        }

        .tag-remove {
          background: none;
          border: none;
          color: var(--primary);
          cursor: pointer;
          font-size: 14px;
          line-height: 1;
          padding: 0;
          opacity: 0.7;
        }

        .tag-remove:hover {
          opacity: 1;
        }

        .tag-autocomplete {
          position: relative;
        }

        .tag-input {
          width: 100%;
        }

        .tag-suggestions {
          position: absolute;
          top: 100%;
          left: 0;
          right: 0;
          background: var(--bg-card);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-sm);
          box-shadow: var(--shadow-md);
          z-index: 10;
          max-height: 200px;
          overflow-y: auto;
          margin-top: 4px;
        }

        .tag-suggestion {
          display: block;
          width: 100%;
          padding: 8px 12px;
          text-align: left;
          background: transparent;
          border: none;
          cursor: pointer;
          color: var(--text-primary);
          font-size: 13px;
          transition: var(--transition);
        }

        .tag-suggestion:hover {
          background: var(--bg-secondary);
        }

        .form-actions {
          display: flex;
          justify-content: flex-end;
          margin-top: 16px;
          padding-top: 16px;
          border-top: 1px solid var(--border-color);
        }

        /* Problem List */
        .problem-list {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .problem-card {
          padding: 20px;
          display: flex;
          gap: 20px;
        }

        .problem-main {
          flex: 1;
          min-width: 0;
        }

        .problem-header {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 12px;
          margin-bottom: 8px;
        }

        .problem-title {
          font-size: 16px;
          font-weight: 600;
          color: var(--text-primary);
          flex: 1;
        }

        .problem-badges {
          display: flex;
          gap: 6px;
          flex-shrink: 0;
        }

        .problem-desc {
          font-size: 14px;
          color: var(--text-secondary);
          line-height: 1.6;
          margin-bottom: 12px;
        }

        .problem-meta {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          flex-wrap: wrap;
        }

        .problem-author {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .pa-avatar {
          width: 28px;
          height: 28px;
          border-radius: var(--radius-full);
          background: linear-gradient(135deg, var(--primary), var(--secondary));
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-size: 12px;
          font-weight: 700;
        }

        .pa-name {
          font-size: 13px;
          font-weight: 500;
          color: var(--text-primary);
        }

        .pa-time {
          font-size: 12px;
          color: var(--text-muted);
        }

        .problem-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
        }

        .problem-tag {
          padding: 3px 8px;
          border-radius: var(--radius-full);
          background: var(--bg-secondary);
          color: var(--text-secondary);
          font-size: 11px;
          font-weight: 500;
        }

        .problem-sidebar {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 12px;
          min-width: 120px;
          flex-shrink: 0;
        }

        .reward-display {
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 12px;
          border-radius: var(--radius-md);
          background: rgba(245, 158, 11, 0.08);
          border: 1px solid rgba(245, 158, 11, 0.2);
          min-width: 100px;
        }

        .reward-icon {
          font-size: 24px;
          margin-bottom: 4px;
        }

        .reward-value {
          font-size: 24px;
          font-weight: 800;
          color: var(--accent);
        }

        .reward-label {
          font-size: 11px;
          color: var(--text-muted);
          font-weight: 500;
        }

        .btn-accept {
          width: 100%;
          padding: 8px 16px;
          border-radius: var(--radius-sm);
          background: var(--primary);
          color: white;
          border: none;
          font-size: 13px;
          font-weight: 600;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
          transition: var(--transition);
        }

        .btn-accept:hover {
          background: var(--primary-dark);
          transform: translateY(-1px);
          box-shadow: var(--shadow-glow);
        }

        .solver-info {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 12px;
          color: var(--text-muted);
          padding: 6px 12px;
          border-radius: var(--radius-sm);
          background: var(--bg-secondary);
        }

        .solver-info.solved {
          color: var(--success);
          background: rgba(16, 185, 129, 0.1);
        }

        @media (max-width: 640px) {
          .form-grid {
            grid-template-columns: 1fr;
          }
          .problem-card {
            flex-direction: column;
          }
          .problem-sidebar {
            flex-direction: row;
            justify-content: space-between;
            min-width: 0;
          }
          .reward-display {
            flex-direction: row;
            gap: 8px;
            padding: 8px 12px;
            min-width: 0;
          }
          .btn-accept {
            width: auto;
          }
        }
      `}</style>
    </div>
  );
}
import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  HiPlus,
  HiExclamationCircle,
  HiCheck,
  HiClock,
} from 'react-icons/hi';
import { issuesApi } from '../api/issuesApi';

const priorityConfig = {
  High: { color: '#EF4444', bg: 'rgba(239, 68, 68, 0.1)', label: 'High', icon: '🔴' },
  Medium: { color: '#F59E0B', bg: 'rgba(245, 158, 11, 0.1)', label: 'Medium', icon: '🟡' },
  Low: { color: '#10B981', bg: 'rgba(16, 185, 129, 0.1)', label: 'Low', icon: '🟢' },
};

const statusConfig = {
  open: { color: '#3B82F6', bg: 'rgba(59, 130, 246, 0.1)', label: 'Open', icon: '📋' },
  'in-progress': { color: '#F59E0B', bg: 'rgba(245, 158, 11, 0.1)', label: 'In Progress', icon: '🔄' },
  solved: { color: '#10B981', bg: 'rgba(16, 185, 129, 0.1)', label: 'Solved', icon: '✅' },
};

const tagOptions = [
  'React.js',
  'JavaScript',
  'Python',
  'CSS',
  'Node.js',
  'Rust',
  'Systems',
  'Beginner',
  'Advanced',
  'Kubernetes',
  'DevOps',
  'Animation',
  '3D',
  'Design',
  'Database',
];

export default function RaiseIssuePage() {
  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('Medium');
  const [selectedTags, setSelectedTags] = useState([]);
  const [tagInput, setTagInput] = useState('');
  const [localIssues, setLocalIssues] = useState([]);
  const [requestError, setRequestError] = useState('');

  useEffect(() => {
    let active = true;
    issuesApi.list()
      .then((items) => {
        if (active) setLocalIssues(items);
      })
      .catch((error) => {
        if (active) setRequestError(error.message || 'Could not load issues');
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

  const handleCreateIssue = async () => {
    if (!title.trim() || !description.trim()) return;
    setRequestError('');
    try {
      const issue = await issuesApi.create({
        title: title.trim(),
        description: description.trim(),
        priority,
        tags: selectedTags,
      });
      setLocalIssues((prev) => [issue, ...prev]);
      setTitle('');
      setDescription('');
      setPriority('Medium');
      setSelectedTags([]);
      setShowForm(false);
    } catch (error) {
      setRequestError(error.message || 'Could not create issue');
    }
  };

  const filteredTags = tagOptions.filter(
    (tag) =>
      !selectedTags.includes(tag) &&
      tag.toLowerCase().includes(tagInput.toLowerCase())
  );

  return (
    <div className="page-container raise-issue-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">
            <HiExclamationCircle size={28} style={{ color: 'var(--error)' }} />
            {' '}Raise an Issue
          </h1>
          <p className="page-subtitle">
            Need help finding a mentor? Have a specific problem? Let the community know
          </p>
        </div>
        <motion.button
          className="btn btn-primary"
          onClick={() => setShowForm(!showForm)}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <HiPlus size={18} />
          {showForm ? 'Cancel' : 'New Issue'}
        </motion.button>
      </div>

      {/* Create Issue Form */}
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
                <label className="form-label">Issue Title</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="e.g., Need a mentor for Advanced Kubernetes"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                />
              </div>

              <div className="form-group full-width">
                <label className="form-label">Description</label>
                <textarea
                  className="form-input form-textarea"
                  placeholder="Describe what you need help with in detail..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={4}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Priority</label>
                <div className="priority-select">
                  {['High', 'Medium', 'Low'].map((p) => {
                    const pConfig = priorityConfig[p];
                    return (
                      <motion.button
                        key={p}
                        className={`priority-option ${priority === p ? 'active' : ''}`}
                        style={{
                          borderColor: priority === p ? pConfig.color : 'var(--border-color)',
                          background: priority === p ? pConfig.bg : 'transparent',
                        }}
                        onClick={() => setPriority(p)}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <span>{pConfig.icon}</span>
                        <span>{p}</span>
                      </motion.button>
                    );
                  })}
                </div>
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
                onClick={handleCreateIssue}
                disabled={!title.trim() || !description.trim()}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <HiExclamationCircle size={16} />
                Raise Issue
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Issue List */}
      <div className="issues-list">
        {requestError && <p role="alert" className="text-error">{requestError}</p>}
        <AnimatePresence mode="popLayout">
          {localIssues.map((issue, index) => {
            const pConfig = priorityConfig[issue.priority] || priorityConfig.Medium;
            const sConfig = statusConfig[issue.status] || statusConfig.open;

            return (
              <motion.div
                key={issue.id}
                className="issue-card glass-card"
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
                <div className="issue-indicator" style={{ background: pConfig.color }} />

                <div className="issue-content">
                  <div className="issue-header">
                    <h3 className="issue-title">{issue.title}</h3>
                    <div className="issue-badges">
                      <span
                        className="badge"
                        style={{
                          background: pConfig.bg,
                          color: pConfig.color,
                        }}
                      >
                        {pConfig.icon} {issue.priority}
                      </span>
                      <span
                        className="badge"
                        style={{
                          background: sConfig.bg,
                          color: sConfig.color,
                        }}
                      >
                        {sConfig.icon} {sConfig.label}
                      </span>
                    </div>
                  </div>

                  <p className="issue-desc">{issue.desc || issue.description}</p>

                  <div className="issue-meta">
                    <div className="issue-author">
                      <div className="ia-avatar">
                        {(issue.author?.name || 'A').charAt(0)}
                      </div>
                      <span className="ia-name">{issue.author?.name || 'Anonymous'}</span>
                      <span className="ia-time">{issue.time}</span>
                    </div>
                    <div className="issue-tags">
                      {(issue.tags || []).map((tag) => (
                        <span key={tag} className="issue-tag">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="issue-actions">
                  {issue.status === 'open' && (
                    <motion.button
                      className="btn btn-accept"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <HiCheck size={16} />
                      Offer Help
                    </motion.button>
                  )}
                  {issue.status === 'in-progress' && (
                    <div className="issue-status-badge">
                      <HiClock size={14} />
                      In Progress
                    </div>
                  )}
                  {issue.status === 'solved' && (
                    <div className="issue-status-badge solved">
                      <HiCheck size={14} />
                      Solved
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      <style>{`
        .raise-issue-page {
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

        .priority-select {
          display: flex;
          gap: 8px;
        }

        .priority-option {
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
          padding: 10px 16px;
          border-radius: var(--radius-sm);
          border: 1px solid var(--border-color);
          background: transparent;
          cursor: pointer;
          font-size: 13px;
          font-weight: 500;
          color: var(--text-secondary);
          transition: var(--transition);
        }

        .priority-option:hover {
          border-color: var(--primary);
          color: var(--text-primary);
        }

        .priority-option.active {
          font-weight: 600;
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

        /* Issues List */
        .issues-list {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .issue-card {
          padding: 20px;
          display: flex;
          gap: 20px;
          overflow: hidden;
          position: relative;
        }

        .issue-indicator {
          width: 4px;
          border-radius: var(--radius-full);
          flex-shrink: 0;
          align-self: stretch;
        }

        .issue-content {
          flex: 1;
          min-width: 0;
        }

        .issue-header {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 12px;
          margin-bottom: 8px;
        }

        .issue-title {
          font-size: 16px;
          font-weight: 600;
          color: var(--text-primary);
          flex: 1;
        }

        .issue-badges {
          display: flex;
          gap: 6px;
          flex-shrink: 0;
        }

        .issue-desc {
          font-size: 14px;
          color: var(--text-secondary);
          line-height: 1.6;
          margin-bottom: 12px;
        }

        .issue-meta {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          flex-wrap: wrap;
        }

        .issue-author {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .ia-avatar {
          width: 28px;
          height: 28px;
          border-radius: var(--radius-full);
          background: linear-gradient(135deg, var(--error), var(--accent));
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-size: 12px;
          font-weight: 700;
        }

        .ia-name {
          font-size: 13px;
          font-weight: 500;
          color: var(--text-primary);
        }

        .ia-time {
          font-size: 12px;
          color: var(--text-muted);
        }

        .issue-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
        }

        .issue-tag {
          padding: 3px 8px;
          border-radius: var(--radius-full);
          background: var(--bg-secondary);
          color: var(--text-secondary);
          font-size: 11px;
          font-weight: 500;
        }

        .issue-actions {
          display: flex;
          flex-direction: column;
          justify-content: center;
          gap: 8px;
          min-width: 120px;
          flex-shrink: 0;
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

        .issue-status-badge {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
          padding: 8px 12px;
          border-radius: var(--radius-sm);
          font-size: 13px;
          font-weight: 500;
          color: var(--text-muted);
          background: var(--bg-secondary);
        }

        .issue-status-badge.solved {
          color: var(--success);
          background: rgba(16, 185, 129, 0.1);
        }

        @media (max-width: 640px) {
          .form-grid {
            grid-template-columns: 1fr;
          }
          .priority-select {
            flex-direction: column;
          }
          .issue-card {
            flex-direction: column;
          }
          .issue-indicator {
            width: 100%;
            height: 4px;
          }
          .issue-actions {
            flex-direction: row;
            min-width: 0;
          }
        }
      `}</style>
    </div>
  );
}
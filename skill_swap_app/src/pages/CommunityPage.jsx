import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  HiArrowUp,
  HiChat,
  HiBookmark,
  HiTrendingUp,

  HiPlus,
} from 'react-icons/hi';
import { channels } from '../data/mockData';
import { postsApi } from '../api/postsApi';

export default function CommunityPage() {
  const [activeChannel, setActiveChannel] = useState('general');
  const [newPost, setNewPost] = useState('');
  const [localPosts, setLocalPosts] = useState([]);
  const [upvotedPosts, setUpvotedPosts] = useState(new Set());
  const [requestError, setRequestError] = useState('');

  useEffect(() => {
    let active = true;
    postsApi.list()
      .then((posts) => {
        if (active) setLocalPosts(posts);
      })
      .catch((error) => {
        if (active) setRequestError(error.message || 'Could not load community posts');
      });
    return () => {
      active = false;
    };
  }, []);

  const filteredPosts = localPosts.filter(
    (post) => post.channel === activeChannel
  );

  const handleUpvote = async (postId) => {
    setRequestError('');
    try {
      const result = await postsApi.vote(postId);
      setLocalPosts((prev) => prev.map((post) =>
        post.id === postId ? { ...post, upvotes: result.upvotes } : post
      ));
      setUpvotedPosts((prev) => {
        const next = new Set(prev);
        if (result.voted) next.add(postId);
        else next.delete(postId);
        return next;
      });
    } catch (error) {
      setRequestError(error.message || 'Could not update your vote');
    }
  };

  const handlePost = async () => {
    if (!newPost.trim()) return;
    setRequestError('');
    try {
      const post = await postsApi.create({ channel: activeChannel, content: newPost.trim() });
      setLocalPosts((prev) => [post, ...prev]);
      setNewPost('');
    } catch (error) {
      setRequestError(error.message || 'Could not create post');
    }
  };

  const channelColors = {
    general: '#4F46E5',
    python: '#3572A5',
    design: '#E11D48',
    'data-science': '#10B981',
    mobile: '#8B5CF6',
    frontend: '#06B6D4',
    backend: '#F59E0B',
    career: '#6366F1',
    showcase: '#EC4899',
  };

  const activeChannelData = channels.find((c) => c.name === activeChannel);

  return (
    <div className="page-container community-page">
      <div className="community-layout">
        {/* Left Sidebar */}
        <motion.aside
          className="channel-sidebar glass-card"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3 }}
        >
          <div className="sidebar-header">
            <h2 className="section-title">Channels</h2>
          </div>
          <nav className="channel-list">
            {channels.map((channel) => (
              <motion.button
                key={channel.id}
                className={`channel-item ${
                  activeChannel === channel.name ? 'active' : ''
                }`}
                onClick={() => setActiveChannel(channel.name)}
                whileHover={{ x: 4 }}
                whileTap={{ scale: 0.98 }}
              >
                <span className="channel-icon">{channel.icon}</span>
                <span className="channel-name">{channel.label}</span>
                {channel.unread > 0 && (
                  <span className="unread-badge">{channel.unread}</span>
                )}
              </motion.button>
            ))}
          </nav>
        </motion.aside>

        {/* Main Feed */}
        <div className="main-feed">
          {/* Channel Header */}
          <motion.div
            className="feed-header"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="feed-header-left">
              <span className="channel-indicator-icon" style={{ backgroundColor: channelColors[activeChannel] || '#4F46E5' }}>
                {activeChannelData?.icon || '💬'}
              </span>
              <div>
                <h1 className="page-title feed-channel-title">
                  #{activeChannelData?.label || activeChannel}
                </h1>
                <p className="feed-channel-desc">
                  {filteredPosts.length} post{filteredPosts.length !== 1 ? 's' : ''}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Post Composer */}
          <motion.div
            className="post-composer glass-card"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.1 }}
          >
            {requestError && <p role="alert" className="text-error">{requestError}</p>}
            <textarea
              className="composer-textarea"
              placeholder={`Share something in #${activeChannel}...`}
              value={newPost}
              onChange={(e) => setNewPost(e.target.value)}
              rows={3}
            />
            <div className="composer-actions">
              <span className="composer-hint">
                Share your thoughts, ask questions, or start a discussion
              </span>
              <motion.button
                className="btn btn-primary btn-sm"
                onClick={handlePost}
                disabled={!newPost.trim()}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <HiPlus size={16} />
                Post
              </motion.button>
            </div>
          </motion.div>

          {/* Posts List */}
          <AnimatePresence mode="popLayout">
            {filteredPosts.map((post, index) => (
              <motion.div
                key={post.id}
                className="post-card glass-card"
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
                <div className="post-votes">
                  <motion.button
                    className={`vote-btn ${upvotedPosts.has(post.id) ? 'voted' : ''}`}
                    onClick={() => handleUpvote(post.id)}
                    whileHover={{ scale: 1.2 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <HiArrowUp size={20} />
                  </motion.button>
                  <span className={`vote-count ${upvotedPosts.has(post.id) ? 'voted' : ''}`}>
                    {post.upvotes}
                  </span>
                </div>

                <div className="post-content">
                  <div className="post-header">
                    <div className="post-author">
                      <div className="author-avatar">
                        {post.author.avatar ? (
                          <img src={post.author.avatar} alt={post.author.name} />
                        ) : (
                          <span>{post.author.name.charAt(0)}</span>
                        )}
                      </div>
                      <div className="author-info">
                        <span className="author-name">{post.author.name}</span>
                        <span className="author-username">{post.author.username}</span>
                      </div>
                      <span className="post-time">{post.time}</span>
                    </div>
                    <div className="post-badges">
                      {post.pinned && (
                        <span className="badge badge-primary pin-badge">
                          📌
                          Pinned
                        </span>
                      )}
                      {post.trending && (
                        <span className="badge badge-accent trending-badge">
                          <HiTrendingUp size={12} />
                          Trending
                        </span>
                      )}
                    </div>
                  </div>

                  <p className="post-text">{post.content}</p>

                  <div className="post-footer">
                    <button className="post-action-btn comment-btn">
                      <HiChat size={16} />
                      <span>{post.comments} Comments</span>
                    </button>
                    <button className="post-action-btn bookmark-btn">
                      <HiBookmark size={16} />
                      <span>Save</span>
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {filteredPosts.length === 0 && (
            <motion.div
              className="empty-feed glass-card"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <p>No posts in this channel yet. Be the first to share!</p>
            </motion.div>
          )}
        </div>
      </div>

      <style>{`
        .community-page {
          padding: 0 24px 24px;
          display: flex;
          flex-direction: column;
        }

        .community-layout {
          display: flex;
          gap: 24px;
          flex: 1;
          min-height: 0;
        }

        /* Channel Sidebar */
        .channel-sidebar {
          width: 240px;
          flex-shrink: 0;
          padding: 16px;
          height: fit-content;
          max-height: calc(100vh - 120px);
          overflow-y: auto;
          position: sticky;
          top: 88px;
        }

        .sidebar-header {
          margin-bottom: 12px;
          padding-bottom: 12px;
          border-bottom: 1px solid var(--border-color);
        }

        .sidebar-header .section-title {
          margin-bottom: 0;
          font-size: 14px;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          color: var(--text-muted);
        }

        .channel-list {
          display: flex;
          flex-direction: column;
          gap: 2px;
        }

        .channel-item {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 10px 12px;
          border-radius: var(--radius-sm);
          background: transparent;
          border: none;
          cursor: pointer;
          width: 100%;
          text-align: left;
          transition: var(--transition);
          color: var(--text-secondary);
          font-size: 14px;
          font-weight: 500;
        }

        .channel-item:hover {
          background: var(--bg-secondary);
          color: var(--text-primary);
        }

        .channel-item.active {
          background: rgba(79, 70, 229, 0.1);
          color: var(--primary);
          font-weight: 600;
        }

        .channel-icon {
          font-size: 18px;
          width: 24px;
          text-align: center;
          flex-shrink: 0;
        }

        .channel-name {
          flex: 1;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .unread-badge {
          background: var(--error);
          color: white;
          font-size: 11px;
          font-weight: 700;
          padding: 2px 6px;
          border-radius: var(--radius-full);
          min-width: 20px;
          text-align: center;
          flex-shrink: 0;
        }

        /* Main Feed */
        .main-feed {
          flex: 1;
          min-width: 0;
          display: flex;
          flex-direction: column;
          gap: 16px;
          max-width: 800px;
        }

        .feed-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 8px 0;
        }

        .feed-header-left {
          display: flex;
          align-items: center;
          gap: 16px;
        }

        .channel-indicator-icon {
          width: 48px;
          height: 48px;
          border-radius: var(--radius-md);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 24px;
          flex-shrink: 0;
        }

        .feed-channel-title {
          font-size: 22px;
          margin-bottom: 2px;
        }

        .feed-channel-desc {
          font-size: 13px;
          color: var(--text-muted);
        }

        /* Post Composer */
        .post-composer {
          padding: 16px;
        }

        .composer-textarea {
          width: 100%;
          border: none;
          background: transparent;
          resize: none;
          padding: 8px 0;
          font-size: 14px;
          color: var(--text-primary);
          line-height: 1.5;
        }

        .composer-textarea::placeholder {
          color: var(--text-muted);
        }

        .composer-textarea:focus {
          box-shadow: none;
          border-color: transparent;
        }

        .composer-actions {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding-top: 12px;
          border-top: 1px solid var(--border-color);
        }

        .composer-hint {
          font-size: 12px;
          color: var(--text-muted);
        }

        /* Post Card */
        .post-card {
          padding: 20px;
          display: flex;
          gap: 16px;
        }

        .post-votes {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 4px;
          min-width: 40px;
          flex-shrink: 0;
        }

        .vote-btn {
          width: 36px;
          height: 36px;
          border-radius: var(--radius-full);
          border: 1px solid var(--border-color);
          background: transparent;
          color: var(--text-muted);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: var(--transition);
        }

        .vote-btn:hover {
          border-color: var(--primary);
          color: var(--primary);
          background: rgba(79, 70, 229, 0.05);
        }

        .vote-btn.voted {
          border-color: var(--primary);
          color: white;
          background: var(--primary);
        }

        .vote-count {
          font-size: 13px;
          font-weight: 700;
          color: var(--text-secondary);
        }

        .vote-count.voted {
          color: var(--primary);
        }

        .post-content {
          flex: 1;
          min-width: 0;
        }

        .post-header {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 12px;
          margin-bottom: 10px;
        }

        .post-author {
          display: flex;
          align-items: center;
          gap: 10px;
          flex: 1;
          min-width: 0;
        }

        .author-avatar {
          width: 36px;
          height: 36px;
          border-radius: var(--radius-full);
          background: linear-gradient(135deg, var(--primary), var(--secondary));
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-weight: 700;
          font-size: 14px;
          flex-shrink: 0;
          overflow: hidden;
        }

        .author-avatar img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .author-info {
          display: flex;
          flex-direction: column;
          min-width: 0;
        }

        .author-name {
          font-size: 14px;
          font-weight: 600;
          color: var(--text-primary);
        }

        .author-username {
          font-size: 12px;
          color: var(--text-muted);
        }

        .post-time {
          font-size: 12px;
          color: var(--text-muted);
          white-space: nowrap;
        }

        .post-badges {
          display: flex;
          gap: 6px;
          flex-shrink: 0;
        }

        .pin-badge,
        .trending-badge {
          font-size: 11px;
          padding: 3px 8px;
        }

        .post-text {
          font-size: 14px;
          line-height: 1.6;
          color: var(--text-primary);
          margin-bottom: 12px;
        }

        .post-footer {
          display: flex;
          gap: 20px;
        }

        .post-action-btn {
          display: flex;
          align-items: center;
          gap: 6px;
          padding: 6px 10px;
          border-radius: var(--radius-sm);
          background: transparent;
          border: none;
          cursor: pointer;
          color: var(--text-muted);
          font-size: 13px;
          font-weight: 500;
          transition: var(--transition);
        }

        .post-action-btn:hover {
          color: var(--text-secondary);
          background: var(--bg-secondary);
        }

        .comment-btn:hover {
          color: var(--primary);
        }

        .bookmark-btn:hover {
          color: var(--accent);
        }

        .empty-feed {
          padding: 48px 24px;
          text-align: center;
          color: var(--text-muted);
          font-size: 14px;
        }

        /* Responsive */
        @media (max-width: 768px) {
          .community-layout {
            flex-direction: column;
          }
          .channel-sidebar {
            width: 100%;
            position: static;
            max-height: none;
          }
          .channel-list {
            flex-direction: row;
            flex-wrap: wrap;
          }
          .channel-item {
            width: auto;
          }
          .community-page {
            padding: 0 12px 12px;
          }
        }
      `}</style>
    </div>
  );
}
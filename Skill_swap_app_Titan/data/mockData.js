

export const currentUser = {
  id: 'user1',
  name: 'Alex Johnson',
  username: '@alexjohnson',
  email: 'alex@example.com',
  avatar: null,
  bio: 'Full-stack developer & UI/UX enthusiast. Love sharing knowledge and learning new skills.',
  xp: 2840,
  level: 12,
  streak: 15,
  skillsToTeach: ['React.js', 'JavaScript', 'CSS', 'Node.js'],
  skillsToLearn: ['Python', 'Machine Learning', 'UI/UX Design'],
  experienceLevel: 'Advanced',
  availability: 'Weekdays, Evenings',
  badges: [
    { id: 'b1', name: 'Top Mentor', icon: '🏆', color: '#F59E0B' },
    { id: 'b2', name: 'Problem Solver', icon: '💡', color: '#818CF8' },
    { id: 'b3', name: 'Streak Master', icon: '🔥', color: '#EF4444' },
    { id: 'b4', name: 'Community Hero', icon: '⭐', color: '#10B981' },
    { id: 'b5', name: 'Challenge Champ', icon: '🎯', color: '#06B6D4' },
  ],
  achievements: [
    { id: 'a1', title: 'First Session', desc: 'Completed your first teaching session', date: '2026-01-15', icon: '🎉' },
    { id: 'a2', title: '5 Star Rating', desc: 'Received 5-star rating from 10 students', date: '2026-02-20', icon: '⭐' },
    { id: 'a3', title: 'Problem Bounty', desc: 'Solved 5 community problems', date: '2026-03-10', icon: '💡' },
    { id: 'a4', title: '30-Day Streak', desc: 'Maintained a 30-day learning streak', date: '2026-04-05', icon: '🔥' },
  ],
  ratings: { average: 4.8, total: 24 },
  completedSessions: 18,
  teachingHours: 42,
  joinDate: '2025-09-01',
};

export const skills = [
  { id: 'sk1', name: 'React.js', category: 'Frontend', icon: '⚛️', learners: 342, mentors: 56, trending: true },
  { id: 'sk2', name: 'Python', category: 'Backend', icon: '🐍', learners: 512, mentors: 89, trending: true },
  { id: 'sk3', name: 'JavaScript', category: 'Frontend', icon: '📜', learners: 678, mentors: 120, trending: true },
  { id: 'sk4', name: 'Machine Learning', category: 'AI/ML', icon: '🤖', learners: 234, mentors: 34, trending: true },
  { id: 'sk5', name: 'UI/UX Design', category: 'Design', icon: '🎨', learners: 189, mentors: 28, trending: false },
  { id: 'sk6', name: 'Node.js', category: 'Backend', icon: '🟢', learners: 267, mentors: 45, trending: true },
  { id: 'sk7', name: 'TypeScript', category: 'Frontend', icon: '📘', learners: 198, mentors: 32, trending: true },
  { id: 'sk8', name: 'Flutter', category: 'Mobile', icon: '📱', learners: 145, mentors: 22, trending: false },
  { id: 'sk9', name: 'Go', category: 'Backend', icon: '🔵', learners: 98, mentors: 15, trending: false },
  { id: 'sk10', name: 'Data Science', category: 'AI/ML', icon: '📊', learners: 312, mentors: 48, trending: true },
  { id: 'sk11', name: 'React Native', category: 'Mobile', icon: '📲', learners: 167, mentors: 25, trending: false },
  { id: 'sk12', name: 'DevOps', category: 'Infrastructure', icon: '🚀', learners: 134, mentors: 20, trending: true },
];

export const mentors = [
  { id: 'm1', name: 'Sarah Chen', username: '@sarahchen', avatar: null, title: 'Senior React Developer', rating: 4.9, sessions: 56, skills: ['React.js', 'TypeScript', 'Node.js'], xp: 4200, badge: 'Top Mentor' },
  { id: 'm2', name: 'Marcus Rivera', username: '@marcusdev', avatar: null, title: 'Python & ML Engineer', rating: 4.8, sessions: 42, skills: ['Python', 'Machine Learning', 'Data Science'], xp: 3800, badge: 'AI Expert' },
  { id: 'm3', name: 'Priya Patel', username: '@priyadesigns', avatar: null, title: 'UI/UX Design Lead', rating: 4.9, sessions: 38, skills: ['UI/UX Design', 'Figma', 'CSS'], xp: 3100, badge: 'Design Guru' },
  { id: 'm4', name: 'James Wilson', username: '@jwilson', avatar: null, title: 'Full-Stack Architect', rating: 4.7, sessions: 64, skills: ['React.js', 'Node.js', 'DevOps'], xp: 5600, badge: 'Architect' },
  { id: 'm5', name: 'Yuki Tanaka', username: '@yukidev', avatar: null, title: 'Mobile Dev Specialist', rating: 4.8, sessions: 29, skills: ['Flutter', 'React Native', 'Dart'], xp: 2700, badge: 'Mobile Pro' },
  { id: 'm6', name: 'Aisha Mohammed', username: '@aishacodes', avatar: null, title: 'Data Scientist', rating: 4.9, sessions: 35, skills: ['Data Science', 'Python', 'SQL'], xp: 3400, badge: 'Data Whiz' },
];

export const communityPosts = [
  { id: 'p1', author: mentors[0], channel: 'general', content: 'Just finished a new React course! Happy to help anyone learning hooks and state management. Drop your questions below! 🚀', upvotes: 45, comments: 12, time: '2h ago', pinned: true, trending: true },
  { id: 'p2', author: mentors[1], channel: 'python', content: 'Quick tip: When working with pandas DataFrames, use `.query()` for cleaner filtering instead of chaining boolean masks. It is much more readable! 🐍', upvotes: 32, comments: 8, time: '4h ago', pinned: false, trending: true },
  { id: 'p3', author: mentors[2], channel: 'design', content: 'New design system showcase! I redesigned the SkillSwap dashboard concept. Feedback welcome! 🎨', upvotes: 67, comments: 23, time: '6h ago', pinned: true, trending: true },
  { id: 'p4', author: mentors[3], channel: 'general', content: 'Hosting a live coding session this Saturday at 3PM EST on "Building REST APIs with Express". Everyone welcome!', upvotes: 28, comments: 15, time: '8h ago', pinned: false, trending: false },
  { id: 'p5', author: mentors[5], channel: 'data-science', content: 'Interesting dataset I found - global temperature trends over the last 100 years. Great for practicing time series analysis! 📊', upvotes: 41, comments: 9, time: '12h ago', pinned: false, trending: true },
  { id: 'p6', author: mentors[4], channel: 'mobile', content: 'Flutter 4.0 is amazing! The new rendering engine makes animations buttery smooth. Here is a quick comparison with React Native...', upvotes: 53, comments: 19, time: '1d ago', pinned: false, trending: true },
];

export const channels = [
  { id: 'ch1', name: 'general', label: 'General', icon: '💬', unread: 5 },
  { id: 'ch2', name: 'python', label: 'Python', icon: '🐍', unread: 3 },
  { id: 'ch3', name: 'design', label: 'Design', icon: '🎨', unread: 7 },
  { id: 'ch4', name: 'data-science', label: 'Data Science', icon: '📊', unread: 2 },
  { id: 'ch5', name: 'mobile', label: 'Mobile Dev', icon: '📱', unread: 0 },
  { id: 'ch6', name: 'frontend', label: 'Frontend', icon: '⚛️', unread: 4 },
  { id: 'ch7', name: 'backend', label: 'Backend', icon: '🖥️', unread: 1 },
  { id: 'ch8', name: 'career', label: 'Career Talk', icon: '💼', unread: 0 },
  { id: 'ch9', name: 'showcase', label: 'Showcase', icon: '🏆', unread: 6 },
];

export const problems = [
  { id: 'pr1', title: 'Optimize SQL query for 1M+ records', desc: 'Need help optimizing a slow SQL query that joins 4 tables with 1M+ records each.', difficulty: 'Hard', reward: 150, status: 'open', author: currentUser, solver: null, tags: ['SQL', 'Database', 'Performance'], time: '3h ago' },
  { id: 'pr2', title: 'CSS Grid not responsive on mobile', desc: 'My CSS Grid layout breaks on mobile devices. Need help with responsive grid.', difficulty: 'Easy', reward: 30, status: 'in-progress', author: { name: 'Mike Ross', username: '@mikeross' }, solver: mentors[0], tags: ['CSS', 'Responsive'], time: '1d ago' },
  { id: 'pr3', title: 'React useEffect infinite loop', desc: 'Getting infinite re-renders. I think my dependency array is wrong but cannot figure it out.', difficulty: 'Medium', reward: 50, status: 'solved', author: { name: 'Lisa Park', username: '@lisapark' }, solver: mentors[0], tags: ['React.js', 'Hooks'], time: '2d ago' },
  { id: 'pr4', title: 'Docker container memory leak', desc: 'Node.js Docker container slowly eats memory over 24h. Need help debugging.', difficulty: 'Hard', reward: 200, status: 'open', author: { name: 'Tom Fischer', username: '@tomf' }, solver: null, tags: ['Docker', 'Node.js', 'DevOps'], time: '5h ago' },
  { id: 'pr5', title: 'Python async/await explanation', desc: 'Can someone explain async/await in Python with simple examples?', difficulty: 'Easy', reward: 20, status: 'solved', author: { name: 'Emma Liu', username: '@emmaliu' }, solver: mentors[1], tags: ['Python'], time: '3d ago' },
];

export const issues = [
  { id: 'is1', title: 'Need a mentor for Advanced Kubernetes', desc: 'Been stuck on Kubernetes networking for weeks. Need someone to guide me through.', tags: ['Kubernetes', 'DevOps', 'Advanced'], priority: 'High', status: 'open', time: '1d ago', author: { name: 'David Kim', username: '@davidkim' } },
  { id: 'is2', title: 'Looking for Rust mentor', desc: 'Cannot find anyone teaching Rust on the platform. Anyone interested?', tags: ['Rust', 'Systems', 'Beginner'], priority: 'Medium', status: 'in-progress', time: '3d ago', author: { name: 'Anna Schmidt', username: '@annas' } },
  { id: 'is3', title: 'Help with 3D Animation in CSS', desc: 'Need someone who knows CSS 3D transforms and animations.', tags: ['CSS', 'Animation', '3D'], priority: 'Low', status: 'open', time: '5d ago', author: { name: 'Carlos Vega', username: '@carlosv' } },
];

export const challenges = [
  { id: 'c1', title: 'Daily Code Challenge', desc: 'Build a function that finds the longest palindrome substring in a given string.', type: 'daily', difficulty: 'Medium', xp: 50, submissions: 234, timeLeft: '8h', icon: '🧩' },
  { id: 'c2', title: 'Weekly UI Challenge', desc: 'Design a dark-mode dashboard for a weather app. Showcase your CSS/design skills!', type: 'weekly', difficulty: 'Hard', xp: 200, submissions: 67, timeLeft: '4d', icon: '🎨' },
  { id: 'c3', title: 'Daily Code Challenge', desc: 'Implement a simple LRU cache with O(1) time complexity for get and put operations.', type: 'daily', difficulty: 'Hard', xp: 75, submissions: 156, timeLeft: '6h', icon: '🧩' },
  { id: 'c4', title: 'Data Viz Challenge', desc: 'Create an interactive visualization of global population trends using D3.js or Chart.js.', type: 'weekly', difficulty: 'Medium', xp: 150, submissions: 43, timeLeft: '3d', icon: '📊' },
];

export const leaderboard = {
  teachers: [
    { rank: 1, user: mentors[3], xp: 5600, sessions: 64, rating: 4.7 },
    { rank: 2, user: mentors[0], xp: 4200, sessions: 56, rating: 4.9 },
    { rank: 3, user: mentors[1], xp: 3800, sessions: 42, rating: 4.8 },
    { rank: 4, user: mentors[5], xp: 3400, sessions: 35, rating: 4.9 },
    { rank: 5, user: mentors[4], xp: 2700, sessions: 29, rating: 4.8 },
  ],
  learners: [
    { rank: 1, name: 'Kevin Brown', xp: 2100, sessions: 28, skills: 6 },
    { rank: 2, name: 'Emily Davis', xp: 1850, sessions: 22, skills: 5 },
    { rank: 3, name: 'Ryan Martinez', xp: 1600, sessions: 19, skills: 4 },
    { rank: 4, name: 'Sophie Turner', xp: 1400, sessions: 17, skills: 5 },
    { rank: 5, name: 'Daniel Lee', xp: 1200, sessions: 15, skills: 3 },
  ],
  problemSolvers: [
    { rank: 1, name: 'Sarah Chen', solved: 34, xp: 3400 },
    { rank: 2, name: 'Priya Patel', solved: 28, xp: 2800 },
    { rank: 3, name: 'James Wilson', solved: 25, xp: 2500 },
    { rank: 4, name: 'Marcus Rivera', solved: 22, xp: 2200 },
    { rank: 5, name: 'Yuki Tanaka', solved: 18, xp: 1800 },
  ],
  helpers: [
    { rank: 1, name: 'Aisha Mohammed', helped: 89, xp: 4450 },
    { rank: 2, name: 'Priya Patel', helped: 76, xp: 3800 },
    { rank: 3, name: 'James Wilson', helped: 72, xp: 3600 },
    { rank: 4, name: 'Sarah Chen', helped: 65, xp: 3250 },
    { rank: 5, name: 'Marcus Rivera', helped: 58, xp: 2900 },
  ],
};

export const resources = [
  { id: 'r1', title: 'React 19 Complete Guide', type: 'article', url: '#', author: currentUser, tags: ['React.js', 'Frontend'], bookmarked: true },
  { id: 'r2', title: 'Machine Learning Crash Course', type: 'youtube', url: '#', author: mentors[1], tags: ['Machine Learning', 'Python'], bookmarked: false },
  { id: 'r3', title: 'Awesome React Hooks', type: 'github', url: '#', author: mentors[0], tags: ['React.js', 'Hooks'], bookmarked: true },
  { id: 'r4', title: 'System Design Interview Prep', type: 'notes', url: '#', author: mentors[3], tags: ['System Design', 'Career'], bookmarked: false },
  { id: 'r5', title: 'CSS Grid Mastery', type: 'article', url: '#', author: mentors[2], tags: ['CSS', 'Design'], bookmarked: true },
  { id: 'r6', title: 'Python for Data Science', type: 'youtube', url: '#', author: mentors[5], tags: ['Python', 'Data Science'], bookmarked: false },
  { id: 'r7', title: 'Docker from Zero to Hero', type: 'article', url: '#', author: currentUser, tags: ['Docker', 'DevOps'], bookmarked: false },
  { id: 'r8', title: 'Flutter vs React Native 2026', type: 'notes', url: '#', author: mentors[4], tags: ['Flutter', 'React Native'], bookmarked: true },
];

export const sessions = [
  { id: 's1', skill: 'React.js', mentor: mentors[0], student: currentUser, date: '2026-06-28T14:00:00', duration: 60, status: 'upcoming', topic: 'Advanced Hooks & Context API' },
  { id: 's2', skill: 'Python', mentor: mentors[1], student: currentUser, date: '2026-06-29T16:00:00', duration: 45, status: 'upcoming', topic: 'Python Decorators & Generators' },
  { id: 's3', skill: 'UI/UX Design', mentor: mentors[2], student: currentUser, date: '2026-06-25T10:00:00', duration: 60, status: 'completed', topic: 'Design Systems & Figma' },
  { id: 's4', skill: 'Data Science', mentor: mentors[5], student: currentUser, date: '2026-06-20T15:00:00', duration: 45, status: 'completed', topic: 'Pandas & Data Wrangling' },
  { id: 's5', skill: 'Node.js', mentor: mentors[3], student: currentUser, date: '2026-07-01T11:00:00', duration: 60, status: 'upcoming', topic: 'Express Middleware & Auth' },
];

export const notifications = [
  { id: 'n1', type: 'session', message: 'Sarah Chen accepted your React.js session request', time: '10m ago', read: false },
  { id: 'n2', type: 'badge', message: 'You earned the "Problem Solver" badge! 🎉', time: '1h ago', read: false },
  { id: 'n3', type: 'upvote', message: 'Your post got 15 upvotes in the Design channel', time: '3h ago', read: false },
  { id: 'n4', type: 'comment', message: 'Marcus Rivera replied to your comment on Python tips', time: '5h ago', read: true },
  { id: 'n5', type: 'session', message: 'Reminder: UI/UX session with Priya in 30 minutes', time: '6h ago', read: true },
  { id: 'n6', type: 'challenge', message: 'New Daily Challenge available! Earn 50 XP', time: '12h ago', read: true },
  { id: 'n7', type: 'bounty', message: 'Your problem solution was accepted! +150 XP', time: '1d ago', read: true },
];

export const dailyChallenge = {
  title: 'Palindrome Checker',
  desc: 'Write a function that checks if a given string is a palindrome, ignoring spaces, punctuation, and case.',
  difficulty: 'Medium',
  xp: 50,
  submissions: 234,
  starterCode: 'function isPalindrome(str) {\n  // Your code here\n}',
};

export const activityFeed = [
  { id: 'act1', type: 'session', text: 'Completed React.js session with Sarah Chen', time: '2h ago', xp: 30 },
  { id: 'act2', type: 'challenge', text: 'Solved Daily Challenge: "Array Rotation"', time: '5h ago', xp: 50 },
  { id: 'act3', type: 'badge', text: 'Earned "Streak Master" badge', time: '1d ago', xp: 100 },
  { id: 'act4', type: 'bounty', text: 'Solved problem: "SQL Query Optimization"', time: '2d ago', xp: 150 },
  { id: 'act5', type: 'post', text: 'Posted in Showcase channel: My Portfolio Site', time: '3d ago', xp: 10 },
];

export const recommendedSkills = [
  { id: 'rs1', skill: skills[3], match: 95, reason: 'You know Python - ML is next step!' },
  { id: 'rs2', skill: skills[6], match: 88, reason: 'React devs love TypeScript' },
  { id: 'rs3', skill: skills[11], match: 82, reason: 'Complement your Node.js skills' },
  { id: 'rs4', skill: skills[7], match: 76, reason: 'Cross-platform mobile dev' },
];

export const skillMatchUsers = [
  { id: 'sm1', user: mentors[0], compatibility: 95, commonSkills: ['React.js', 'JavaScript'], matchReason: 'Expert in React.js - exactly what you need' },
  { id: 'sm2', user: mentors[1], compatibility: 88, commonSkills: ['Python'], matchReason: 'ML specialist, great for your next skill' },
  { id: 'sm3', user: mentors[2], compatibility: 82, commonSkills: ['CSS'], matchReason: 'Design guru - level up your UI skills' },
  { id: 'sm4', user: mentors[5], compatibility: 79, commonSkills: ['Python', 'Data Science'], matchReason: 'Data Science expert' },
  { id: 'sm5', user: mentors[4], compatibility: 75, commonSkills: ['JavaScript'], matchReason: 'Mobile dev transition' },
];

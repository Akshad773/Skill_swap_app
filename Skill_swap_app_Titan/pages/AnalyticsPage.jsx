import { motion } from 'framer-motion';
import {
  HiLightningBolt,
  HiAcademicCap,

  HiTrendingUp,
  HiClock,
  HiBookOpen,
  HiChartBar,
  HiChartPie,
} from 'react-icons/hi';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js';
import { Bar, Pie, Line } from 'react-chartjs-2';
import { currentUser, sessions } from '../data/mockData';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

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

// Mock data for charts
const days = Array.from({ length: 14 }, (_, i) => {
  const d = new Date();
  d.setDate(d.getDate() - (13 - i));
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
});

const xpGrowthData = {
  labels: days,
  datasets: [
    {
      label: 'XP Earned',
      data: [
        120, 85, 200, 150, 90, 250, 180, 140, 210, 95, 170, 220, 130, 260,
      ],
      backgroundColor: 'rgba(79, 70, 229, 0.7)',
      borderColor: '#4F46E5',
      borderWidth: 2,
      borderRadius: 6,
    },
  ],
};

const skillCategoryData = {
  labels: ['Frontend', 'Backend', 'Data Science', 'Design', 'Mobile', 'DevOps'],
  datasets: [
    {
      data: [35, 20, 18, 15, 7, 5],
      backgroundColor: [
        '#4F46E5',
        '#06B6D4',
        '#10B981',
        '#F59E0B',
        '#EF4444',
        '#8B5CF6',
      ],
      borderWidth: 2,
      borderColor: 'var(--bg-primary)',
    },
  ],
};

const sessionHistoryData = {
  labels: [
    'Week 1',
    'Week 2',
    'Week 3',
    'Week 4',
    'Week 5',
    'Week 6',
    'Week 7',
    'Week 8',
  ],
  datasets: [
    {
      label: 'Sessions',
      data: [3, 5, 4, 7, 6, 8, 5, 9],
      borderColor: '#4F46E5',
      backgroundColor: 'rgba(79, 70, 229, 0.1)',
      fill: true,
      tension: 0.4,
      pointBackgroundColor: '#4F46E5',
      pointRadius: 4,
      pointHoverRadius: 6,
    },
    {
      label: 'Hours Spent',
      data: [2.5, 4, 3.5, 6, 5, 7, 4.5, 8],
      borderColor: '#06B6D4',
      backgroundColor: 'rgba(6, 182, 212, 0.1)',
      fill: true,
      tension: 0.4,
      pointBackgroundColor: '#06B6D4',
      pointRadius: 4,
      pointHoverRadius: 6,
    },
  ],
};

const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      display: true,
      labels: {
        color: 'var(--text-secondary)',
        font: { size: 12 },
        padding: 16,
        usePointStyle: true,
      },
    },
    tooltip: {
      backgroundColor: 'var(--bg-card)',
      titleColor: 'var(--text-primary)',
      bodyColor: 'var(--text-secondary)',
      borderColor: 'var(--border-color)',
      borderWidth: 1,
      padding: 12,
      cornerRadius: 8,
    },
  },
  scales: {
    x: {
      grid: { color: 'var(--border-color)', drawBorder: false },
      ticks: { color: 'var(--text-muted)', font: { size: 11 } },
    },
    y: {
      grid: { color: 'var(--border-color)', drawBorder: false },
      ticks: { color: 'var(--text-muted)', font: { size: 11 } },
      beginAtZero: true,
    },
  },
};

const pieOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      position: 'right',
      labels: {
        color: 'var(--text-secondary)',
        font: { size: 12 },
        padding: 12,
        usePointStyle: true,
      },
    },
    tooltip: {
      backgroundColor: 'var(--bg-card)',
      titleColor: 'var(--text-primary)',
      bodyColor: 'var(--text-secondary)',
      borderColor: 'var(--border-color)',
      borderWidth: 1,
      padding: 12,
      cornerRadius: 8,
    },
  },
};

const lineOptions = {
  ...chartOptions,
  scales: {
    ...chartOptions.scales,
    y: {
      ...chartOptions.scales.y,
      beginAtZero: true,
    },
  },
};

export default function AnalyticsPage() {
  const totalHours = sessions.reduce(
    (acc, s) => acc + (s.duration || 60) / 60,
    0
  );
  const completedSessions = sessions.filter(
    (s) => s.status === 'completed'
  ).length;
  const avgSessionLength = Math.round(
    sessions.reduce((acc, s) => acc + (s.duration || 60), 0) /
      (sessions.length || 1)
  );

  const summaryStats = [
    {
      label: 'Total XP',
      value: currentUser.xp.toLocaleString(),
      icon: HiLightningBolt,
      color: '#F59E0B',
      bg: 'rgba(245, 158, 11, 0.12)',
    },
    {
      label: 'Sessions Completed',
      value: completedSessions,
      icon: HiAcademicCap,
      color: '#4F46E5',
      bg: 'rgba(79, 70, 229, 0.12)',
    },
    {
      label: 'Total Hours',
      value: totalHours.toFixed(1),
      icon: HiClock,
      color: '#06B6D4',
      bg: 'rgba(6, 182, 212, 0.12)',
    },
    {
      label: 'Avg Session',
      value: `${avgSessionLength} min`,
      icon: HiTrendingUp,
      color: '#10B981',
      bg: 'rgba(16, 185, 129, 0.12)',
    },
  ];

  return (
    <motion.div
      className="page-container analytics-page"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Page Header */}
      <motion.div className="page-header" variants={itemVariants}>
        <div>
          <h1 className="page-title">
            <HiChartBar size={28} />
            Learning Analytics
          </h1>
          <p className="page-subtitle">
            Track your progress and learning patterns
          </p>
        </div>
        <div className="header-period">
          <span className="period-label">Last 14 days</span>
        </div>
      </motion.div>

      {/* Summary Stat Cards */}
      <motion.div className="grid-4 stats-grid" variants={itemVariants}>
        {summaryStats.map((stat) => {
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

      {/* Charts Grid */}
      <div className="charts-grid">
        {/* XP Growth Bar Chart */}
        <motion.div
          className="chart-container glass-card"
          variants={itemVariants}
        >
          <div className="chart-header">
            <h3 className="chart-title">
              <HiLightningBolt size={18} />
              XP Growth
            </h3>
            <span className="chart-trend positive">+24% this week</span>
          </div>
          <div className="chart-wrapper">
            <Bar data={xpGrowthData} options={chartOptions} />
          </div>
        </motion.div>

        {/* Skill Categories Pie Chart */}
        <motion.div
          className="chart-container glass-card"
          variants={itemVariants}
        >
          <div className="chart-header">
            <h3 className="chart-title">
              <HiChartPie size={18} />
              Skill Distribution
            </h3>
            <span className="chart-trend">{currentUser.skills.length} skills</span>
          </div>
          <div className="chart-wrapper chart-wrapper-pie">
            <Pie data={skillCategoryData} options={pieOptions} />
          </div>
        </motion.div>

        {/* Session History Line Chart */}
        <motion.div
          className="chart-container glass-card chart-full-width"
          variants={itemVariants}
        >
          <div className="chart-header">
            <h3 className="chart-title">
              <HiBookOpen size={18} />
              Session History
            </h3>
            <div className="chart-legend-custom">
              <span className="legend-item">
                <span className="legend-dot sessions-dot" />
                Sessions
              </span>
              <span className="legend-item">
                <span className="legend-dot hours-dot" />
                Hours
              </span>
            </div>
          </div>
          <div className="chart-wrapper">
            <Line data={sessionHistoryData} options={lineOptions} />
          </div>
        </motion.div>
      </div>

      <style>{`
        .analytics-page {
          padding: 24px;
        }

        .page-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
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

        .header-period {
          padding: 6px 14px;
          background: var(--bg-secondary);
          border-radius: var(--radius-sm);
          font-size: 13px;
          color: var(--text-secondary);
          font-weight: 500;
        }

        .stats-grid {
          margin-bottom: 24px;
        }

        .grid-4 {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 16px;
        }

        /* Charts */
        .charts-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
        }

        .chart-container {
          padding: 20px;
        }

        .chart-full-width {
          grid-column: 1 / -1;
        }

        .chart-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 20px;
        }

        .chart-title {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 16px;
          font-weight: 600;
          color: var(--text-primary);
          margin: 0;
        }

        .chart-trend {
          font-size: 13px;
          font-weight: 500;
          color: var(--text-muted);
        }

        .chart-trend.positive {
          color: var(--accent);
        }

        .chart-wrapper {
          height: 280px;
          position: relative;
        }

        .chart-wrapper-pie {
          height: 260px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .chart-legend-custom {
          display: flex;
          gap: 16px;
        }

        .legend-item {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 12px;
          color: var(--text-secondary);
        }

        .legend-dot {
          width: 10px;
          height: 10px;
          border-radius: var(--radius-full);
        }

        .sessions-dot {
          background: #4F46E5;
        }

        .hours-dot {
          background: #06B6D4;
        }

        /* Responsive */
        @media (max-width: 1024px) {
          .grid-4 {
            grid-template-columns: repeat(2, 1fr);
          }
          .charts-grid {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 768px) {
          .analytics-page {
            padding: 16px;
          }
          .page-header {
            flex-direction: column;
            align-items: flex-start;
            gap: 12px;
          }
          .grid-4 {
            grid-template-columns: 1fr;
          }
          .chart-wrapper {
            height: 220px;
          }
        }
      `}</style>
    </motion.div>
  );
}
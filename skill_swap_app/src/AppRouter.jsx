import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

import AppLayout from './layouts/AppLayout';
import HomePage from './pages/HomePage';
import DashboardPage from './pages/DashboardPage';
import CommunityPage from './pages/CommunityPage';
import ProblemBountyPage from './pages/ProblemBountyPage';
import RaiseIssuePage from './pages/RaiseIssuePage';
import AnalyticsPage from './pages/AnalyticsPage';
import SettingsPage from './pages/SettingsPage';
import ProfilePage from './pages/ProfilePage';

import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import SkillMatchPage from './pages/SkillMatchPage';
import ChallengesPage from './pages/ChallengesPage';
import RequireAuth from './components/RequireAuth';

// Temporary fallback pages
import HomePageFallback from './pages/HomePage';

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />

          <Route path="/community" element={<CommunityPage />} />
          <Route path="/problem-bounty" element={<ProblemBountyPage />} />
          <Route path="/raise-issue" element={<RaiseIssuePage />} />

          <Route path="/leaderboard" element={<HomePageFallback />} />
          <Route path="/challenges" element={<ChallengesPage />} />
          <Route path="/resources" element={<HomePageFallback />} />
          <Route path="/skill-match" element={<SkillMatchPage />} />
          <Route path="/schedule" element={<HomePageFallback />} />

          <Route
            path="/dashboard"
            element={
              <RequireAuth>
                <DashboardPage />
              </RequireAuth>
            }
          />
          <Route
            path="/analytics"
            element={
              <RequireAuth>
                <AnalyticsPage />
              </RequireAuth>
            }
          />
          <Route
            path="/settings"
            element={
              <RequireAuth>
                <SettingsPage />
              </RequireAuth>
            }
          />
          <Route
            path="/profile"
            element={
              <RequireAuth>
                <ProfilePage />
              </RequireAuth>
            }
          />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}






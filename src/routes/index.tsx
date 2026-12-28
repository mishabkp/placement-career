import { Navigate, Route, Routes } from 'react-router-dom';
import { AppLayout } from '../layouts/AppLayout';
import { AuthLayout } from '../layouts/AuthLayout';
import { useAuth } from '../context/AuthContext';

// Public pages
import LandingPage from '../pages/public/LandingPage';
import JourneyPage from '../pages/public/JourneyPage';
import AboutPage from '../pages/public/AboutPage';
import FeaturesPage from '../pages/public/FeaturesPage';
import ContactPage from '../pages/public/ContactPage';
import LoginPage from '../pages/public/LoginPage';
import FacultyLoginPage from '../pages/public/FacultyLoginPage';
import RegisterPage from '../pages/public/RegisterPage';
import AssessmentPortalPage from '../pages/public/AssessmentPortalPage';
import GamesPage from '../pages/public/GamesPage';
import RapidFirePage from '../pages/public/RapidFirePage';

// Authenticated pages
import DashboardPage from '../pages/app/DashboardPage';
import ProfilePage from '../pages/app/ProfilePage';
import ResumePage from '../pages/app/ResumePage';
import CareerRoadmapPage from '../pages/app/CareerRoadmapPage';
import SkillGapPage from '../pages/app/SkillGapPage';
import InterviewPage from '../pages/app/InterviewPage';
import CodingPage from '../pages/app/CodingPage';
import LearningPage from '../pages/app/LearningPage';
import CompanyPrepPage from '../pages/app/CompanyPrepPage';
import FacultyPortalPage from '../pages/app/FacultyPortalPage';
import GithubPage from '../pages/app/GithubPage';
import LinkedinPage from '../pages/app/LinkedinPage';
import JobsPage from '../pages/app/JobsPage';
import ProgressPage from '../pages/app/ProgressPage';
import SettingsPage from '../pages/app/SettingsPage';

// Guard: only users who logged in as Faculty/Admin can access
function AdminRoute({ children }: { children: React.ReactNode }) {
  const { loginedAsAdmin, isLoading } = useAuth();
  if (isLoading) return null;
  if (!loginedAsAdmin) {
    return <Navigate to="/dashboard" replace />;
  }
  return <>{children}</>;
}

// Guard: redirect Faculty/TPO away from Student Dashboard to their own portal
function StudentDashboardRoute({ children }: { children: React.ReactNode }) {
  const { isFaculty, isLoading } = useAuth();
  if (isLoading) return null;
  if (isFaculty) {
    return <Navigate to="/faculty-portal" replace />;
  }
  return <>{children}</>;
}

export default function AppRouter() {
  return (
    <Routes>
      {/* Landing page with its standalone full layout */}
      <Route path="/" element={<LandingPage />} />

      {/* KVART-inspired 3D Graduation Cap Journey showcase */}
      <Route path="/journey" element={<JourneyPage />} />
      <Route path="/games" element={<GamesPage />} />
      <Route path="/rapid-fire" element={<RapidFirePage />} />

      {/* Standalone marketing & standalone tool pages */}
      <Route path="/about" element={<AboutPage />} />
      <Route path="/features" element={<FeaturesPage />} />
      <Route path="/contact" element={<ContactPage />} />
      <Route path="/assessment" element={<AssessmentPortalPage />} />

      {/* Public Auth routes wrapped by centered AuthLayout */}
      <Route element={<AuthLayout />}>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/tpo-login" element={<FacultyLoginPage />} />
        <Route path="/admin-login" element={<Navigate to="/tpo-login" replace />} />
        <Route path="/register" element={<RegisterPage />} />
      </Route>

      {/* Authenticated routes wrapped by Sidebar + Header AppLayout */}
      <Route element={<AppLayout />}>
        <Route
          path="/dashboard"
          element={
            <StudentDashboardRoute>
              <DashboardPage />
            </StudentDashboardRoute>
          }
        />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/resume" element={<ResumePage />} />
        <Route path="/career-roadmap" element={<CareerRoadmapPage />} />
        <Route path="/skill-gap" element={<SkillGapPage />} />
        <Route path="/interview" element={<InterviewPage />} />
        <Route path="/coding" element={<CodingPage />} />
        <Route path="/learning" element={<LearningPage />} />
        <Route path="/company-prep" element={<CompanyPrepPage />} />
        <Route
          path="/faculty-portal"
          element={
            <AdminRoute>
              <FacultyPortalPage />
            </AdminRoute>
          }
        />
        <Route path="/github" element={<GithubPage />} />
        <Route path="/linkedin" element={<LinkedinPage />} />
        <Route path="/jobs" element={<JobsPage />} />
        <Route path="/progress" element={<ProgressPage />} />
        <Route path="/settings" element={<SettingsPage />} />
        {/* /admin legacy redirect — also guarded */}
        <Route path="/admin" element={<AdminRoute><Navigate to="/faculty-portal" replace /></AdminRoute>} />
      </Route>

      {/* Catch-all fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

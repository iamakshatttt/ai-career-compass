import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider } from '@/contexts/AuthContext';
import { CareerDataProvider } from '@/contexts/CareerDataContext';
import { CustomCursor } from '@/components/common/CustomCursor';
import { GalaxyBackground } from '@/components/common/GalaxyBackground';
import { SoundEffects } from '@/components/common/SoundEffects';
import { FloatingRobo } from '@/components/common/FloatingRobo';

import { LandingPage } from '@/pages/LandingPage';
import { RegisterPage } from '@/pages/RegisterPage';
import { LoginPage } from '@/pages/LoginPage';
import { DashboardPage } from '@/pages/DashboardPage';
import { ProfilePage } from '@/pages/ProfilePage';
import { AptitudeAssessmentPage } from '@/pages/AptitudeAssessmentPage';
import { InterestAssessmentPage } from '@/pages/InterestAssessmentPage';
import { RecommendationsPage } from '@/pages/RecommendationsPage';
import { CareerDetailsPage } from '@/pages/CareerDetailsPage';
import { SkillGapPage } from '@/pages/SkillGapPage';
import { RoadmapPage } from '@/pages/RoadmapPage';
import { ChatPage } from '@/pages/ChatPage';
import { ParentDashboardPage } from '@/pages/ParentDashboardPage';
import { ComparisonPage } from '@/pages/ComparisonPage';
import { ReportPage } from '@/pages/ReportPage';
import { AdminDashboardPage } from '@/pages/AdminDashboardPage';
import { SettingsPage } from '@/pages/SettingsPage';

export default function App() {
  return (
    <AuthProvider>
      <CareerDataProvider>
        <GalaxyBackground />
        <CustomCursor />
        <div className="relative z-10 min-h-screen">
          <BrowserRouter>
            <SoundEffects />
            <FloatingRobo />
            <Routes>
            {/* 1. Landing Page */}
            <Route path="/" element={<LandingPage />} />
            {/* 2. Student / Parent Registration */}
            <Route path="/register" element={<RegisterPage />} />
            {/* 3. Student / Parent Login (+ Forgot Password) */}
            <Route path="/login" element={<LoginPage />} />
            {/* 4. Student Dashboard */}
            <Route path="/dashboard" element={<DashboardPage />} />
            {/* 5. Student Profile */}
            <Route path="/profile" element={<ProfilePage />} />
            {/* 6. Aptitude Assessment */}
            <Route path="/assessment/aptitude" element={<AptitudeAssessmentPage />} />
            {/* 7. Interest Assessment */}
            <Route path="/assessment/interest" element={<InterestAssessmentPage />} />
            {/* 8. Career Recommendations */}
            <Route path="/recommendations" element={<RecommendationsPage />} />
            {/* 9. Career Details */}
            <Route path="/careers/:id" element={<CareerDetailsPage />} />
            {/* 10. Skill Gap Analysis */}
            <Route path="/skill-gap" element={<SkillGapPage />} />
            {/* 11. Personalised Learning Roadmap */}
            <Route path="/roadmap" element={<RoadmapPage />} />
            {/* 12. AI Career Chatbot */}
            <Route path="/chat" element={<ChatPage />} />
            {/* 13. Parent Dashboard */}
            <Route path="/parent-dashboard" element={<ParentDashboardPage />} />
            {/* 14. Student-Parent Career Comparison */}
            <Route path="/comparison" element={<ComparisonPage />} />
            {/* 15. Downloadable Career Report */}
            <Route path="/report" element={<ReportPage />} />
            {/* 16. Admin Dashboard */}
            <Route path="/admin" element={<AdminDashboardPage />} />
            {/* 17. Settings Page */}
            <Route path="/settings" element={<SettingsPage />} />

            {/* Fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
        </div>
      </CareerDataProvider>
    </AuthProvider>
  );
}

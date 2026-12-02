import React, { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import { ProPassProvider, useProPass } from './context/ProPassContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { LandingPage } from './pages/LandingPage';
import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';
import { FindProfessionalsPage } from './pages/FindProfessionalsPage';
import { PublicProfilePage } from './pages/PublicProfilePage';
import { ProfessionalDashboardPage } from './pages/ProfessionalDashboardPage';
import { AdminDashboardPage } from './pages/AdminDashboardPage';

const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);
  return null;
};

const ToastBanner: React.FC = () => {
  const { toastMessage } = useProPass();
  if (!toastMessage) return null;
  return (
    <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 rounded-xl bg-[#142B4A] px-4 py-3 text-xs sm:text-sm font-semibold text-white shadow-xl border border-white/10 no-print">
      <CheckCircle2 className="h-4 w-4 text-[#13B8A6] shrink-0" />
      <span>{toastMessage}</span>
    </div>
  );
};

const AppShell: React.FC = () => {
  return (
    <div className="flex min-h-screen flex-col">
      <ScrollToTop />
      <Navbar />
      <div className="flex-1">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/professionals" element={<FindProfessionalsPage />} />
          <Route path="/professionals/:id" element={<PublicProfilePage />} />
          <Route path="/p/:username" element={<PublicProfilePage />} />
          <Route path="/dashboard" element={<ProfessionalDashboardPage />} />
          <Route path="/dashboard/profile" element={<ProfessionalDashboardPage />} />
          <Route path="/dashboard/skills" element={<ProfessionalDashboardPage />} />
          <Route path="/dashboard/certifications" element={<ProfessionalDashboardPage />} />
          <Route path="/dashboard/portfolio" element={<ProfessionalDashboardPage />} />
          <Route path="/dashboard/reviews" element={<ProfessionalDashboardPage />} />
          <Route path="/dashboard/requests" element={<ProfessionalDashboardPage />} />
          <Route path="/dashboard/settings" element={<ProfessionalDashboardPage />} />
          <Route path="/admin" element={<AdminDashboardPage />} />
          <Route path="/admin/verifications" element={<AdminDashboardPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
      <Footer />
      <ToastBanner />
    </div>
  );
};

export function App() {
  return (
    <ProPassProvider>
      <BrowserRouter>
        <AppShell />
      </BrowserRouter>
    </ProPassProvider>
  );
}

export default App;

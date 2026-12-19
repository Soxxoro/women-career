import React from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider, useAuth } from './context/AuthContext';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { GlobalBackground } from './components/GlobalBackground';
import { ToastStack, PageTransition } from './animations';
import { LandingPage } from './pages/Landing/LandingPage';
import { LoginPage } from './pages/Auth/LoginPage';
import { MemberPortal } from './pages/Member/MemberPortal';
import { ManagerPortal } from './pages/Manager/ManagerPortal';
import { PartnerPortal } from './pages/Partner/PartnerPortal';
import { CommunitiesPage } from './pages/Communities/CommunitiesPage';
import { MentorshipPage } from './pages/Mentorship/MentorshipPage';

function RoleGuard({ allowedRole, children }) {
  const { currentAccount } = useAuth();
  if (!currentAccount) {
    return <Navigate to="/login" replace />;
  }
  if (allowedRole && currentAccount.role !== allowedRole) {
    return <Navigate to="/login" replace />;
  }
  return children;
}

function AppShell() {
  const { notifications, dismissNotification } = useApp();
  const location = useLocation();

  return (
    <div className="min-h-screen flex flex-col relative">
      <GlobalBackground />
      <Navbar />
      <main className="flex-1">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<PageTransition><LandingPage /></PageTransition>} />
            <Route path="/login" element={<PageTransition><LoginPage /></PageTransition>} />
            <Route path="/communities" element={<PageTransition><CommunitiesPage /></PageTransition>} />
            <Route path="/mentorship" element={<PageTransition><MentorshipPage /></PageTransition>} />
            <Route
              path="/member"
              element={
                <RoleGuard allowedRole="member">
                  <PageTransition><MemberPortal /></PageTransition>
                </RoleGuard>
              }
            />
            <Route
              path="/manager"
              element={
                <RoleGuard allowedRole="manager">
                  <PageTransition><ManagerPortal /></PageTransition>
                </RoleGuard>
              }
            />
            <Route
              path="/partner"
              element={
                <RoleGuard allowedRole="partner">
                  <PageTransition><PartnerPortal /></PageTransition>
                </RoleGuard>
              }
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </AnimatePresence>
      </main>
      <Footer />
      <ToastStack notifications={notifications} onDismiss={dismissNotification} />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <AuthProvider>
          <AppProvider>
            <AppShell />
          </AppProvider>
        </AuthProvider>
      </ThemeProvider>
    </BrowserRouter>
  );
}

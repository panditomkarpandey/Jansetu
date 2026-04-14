import { Suspense, lazy } from 'react';
import type { ReactNode } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { Navbar } from './components/layout/Navbar';
import { BottomNav } from './components/layout/BottomNav';
import ChatBot from './components/ChatBot';
import { useAuth } from './hooks/useAuth';
import { useAuthStore } from './store/authStore';
import { Skeleton } from './components/ui/Skeleton';
import { ErrorBoundary } from './components/ui/ErrorBoundary';

// Lazy-loaded pages
const Landing         = lazy(() => import('./pages/Landing'));
const Login           = lazy(() => import('./pages/Login'));
const Dashboard       = lazy(() => import('./pages/Dashboard'));
const ComplaintMap    = lazy(() => import('./pages/ComplaintMap'));
const FileComplaint   = lazy(() => import('./pages/FileComplaint'));
const ComplaintDetail = lazy(() => import('./pages/ComplaintDetail'));
const SchemeWizard    = lazy(() => import('./pages/SchemeWizard'));
const MLAScorecard    = lazy(() => import('./pages/MLAScorecard'));
const RTIGenerator    = lazy(() => import('./pages/RTIGenerator'));
const Profile         = lazy(() => import('./pages/Profile'));
const Leaderboard     = lazy(() => import('./pages/Leaderboard'));
const NotFound        = lazy(() => import('./pages/NotFound'));
const PrivacyPolicy   = lazy(() => import('./pages/PrivacyPolicy'));
const TermsOfService  = lazy(() => import('./pages/TermsOfService'));
const RTIAct2005      = lazy(() => import('./pages/RTIAct2005'));
const GrievancePolicy = lazy(() => import('./pages/GrievancePolicy'));

const PageLoader = () => (
  <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', gap: 20, padding: '100px 20px 40px' }}>
    <Skeleton height={40} width="60%" />
    <Skeleton height={20} width="40%" />
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16, marginTop: 8 }}>
      {[1,2,3,4].map(i => <Skeleton key={i} height={140} />)}
    </div>
  </div>
);

const ProtectedRoute = ({ children }: { children: ReactNode }) => {
  const { isAuthenticated } = useAuthStore();
  return isAuthenticated ? <>{children}</> : <Navigate to="/login" replace />;
};

function AppContent() {
  useAuth(); // sets up firebase listener

  return (
    <>
      <Navbar />
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route path="/"               element={<Landing />} />
          <Route path="/login"          element={<Login />} />
          <Route path="/map"            element={<ComplaintMap />} />
          <Route path="/complaints/new" element={<ProtectedRoute><FileComplaint /></ProtectedRoute>} />
          <Route path="/complaints/:id" element={<ComplaintDetail />} />
          <Route path="/schemes"        element={<SchemeWizard />} />
          <Route path="/mla"            element={<MLAScorecard />} />
          <Route path="/rti"            element={<RTIGenerator />} />
          <Route path="/leaderboard"    element={<Leaderboard />} />
          <Route path="/dashboard"      element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="/profile"        element={<ProtectedRoute><Profile /></ProtectedRoute>} />
          
          {/* Legal & Policy Pages */}
          <Route path="/privacy-policy"   element={<PrivacyPolicy />} />
          <Route path="/terms-of-service" element={<TermsOfService />} />
          <Route path="/rti-act-2005"     element={<RTIAct2005 />} />
          <Route path="/grievance-policy" element={<GrievancePolicy />} />
          
          <Route path="*"              element={<NotFound />} />
        </Routes>
      </Suspense>
      <BottomNav />
      <ChatBot />

      <Toaster
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: {
            fontFamily: 'Sora, sans-serif',
            fontWeight: 600,
            fontSize: 14,
            borderRadius: '12px',
            boxShadow: '0 8px 32px rgba(27,42,107,0.15)',
          },
          success: { iconTheme: { primary: '#0A9B6A', secondary: '#fff' } },
          error:   { iconTheme: { primary: '#E53E3E', secondary: '#fff' } },
        }}
      />
    </>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <AppContent />
      </BrowserRouter>
    </ErrorBoundary>
  );
}

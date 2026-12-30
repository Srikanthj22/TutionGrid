import { BrowserRouter, Routes, Route, Outlet, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { ScrollToTop } from './components/layout/ScrollToTop';
import { ProtectedRoute } from './components/common/ProtectedRoute';

// Public pages
import { HomePage } from './pages/public/HomePage';
import { TuitionsPage } from './pages/public/TuitionsPage';
import { TuitionDetailsPage } from './pages/public/TuitionDetailsPage';
import { AboutPage } from './pages/public/AboutPage';
import { ContactPage } from './pages/public/ContactPage';
import { NotFoundPage } from './pages/public/NotFoundPage';

// Auth pages
import { LoginPage } from './pages/auth/LoginPage';
import { TutorRegisterPage } from './pages/auth/TutorRegisterPage';

// Tutor pages (managed directly on the main website — no separate admin-style panel)
import { MyApplications } from './pages/tutor/MyApplications';
import { TutorProfile } from './pages/tutor/TutorProfile';

// Admin-only panel
import { AdminDashboard } from './pages/admin/AdminDashboard';
import { CreateTuition } from './pages/admin/CreateTuition';
import { ManageTuitions } from './pages/admin/ManageTuitions';
import { ManageApplications } from './pages/admin/ManageApplications';
import { ManageTutors } from './pages/admin/ManageTutors';

function PublicLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-[#F6F7F4] text-[#101210]">
      <Navbar />
      <div className="flex-1">
        <Outlet />
      </div>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          {/* Main Website Routes (Public + Logged-in Tutor actions) */}
          <Route element={<PublicLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/tuitions" element={<TuitionsPage />} />
            <Route path="/tuitions/:id" element={<TuitionDetailsPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/register" element={<TutorRegisterPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route
              path="/my-applications"
              element={
                <ProtectedRoute allowedRoles={['TUTOR']}>
                  <MyApplications />
                </ProtectedRoute>
              }
            />
            <Route
              path="/my-profile"
              element={
                <ProtectedRoute allowedRoles={['TUTOR']}>
                  <TutorProfile />
                </ProtectedRoute>
              }
            />
            {/* Redirect legacy /tutor paths cleanly to main website */}
            <Route path="/tutor/*" element={<Navigate to="/tuitions" replace />} />
            <Route path="/tutor" element={<Navigate to="/tuitions" replace />} />
          </Route>

          {/* Admin-only Dashboard Panel */}
          <Route
            path="/admin"
            element={
              <ProtectedRoute allowedRoles={['ADMIN']}>
                <AdminDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/create-tuition"
            element={
              <ProtectedRoute allowedRoles={['ADMIN']}>
                <CreateTuition />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/tuitions"
            element={
              <ProtectedRoute allowedRoles={['ADMIN']}>
                <ManageTuitions />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/applications"
            element={
              <ProtectedRoute allowedRoles={['ADMIN']}>
                <ManageApplications />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/tutors"
            element={
              <ProtectedRoute allowedRoles={['ADMIN']}>
                <ManageTutors />
              </ProtectedRoute>
            }
          />

          <Route element={<PublicLayout />}>
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

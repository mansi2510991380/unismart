import { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Provider } from 'react-redux';
import { store } from './redux/store';
import { AuthProvider } from './context/AuthContext';
import { ToastProvider } from './context/ToastContext';
import ProtectedRoute from './components/ProtectedRoute';
import PortalLayout from './layouts/PortalLayout';
import LoadingSpinner from './components/LoadingSpinner';
import Toast from './components/Toast';

// Code splitting & lazy loading for route-level performance optimization
const LandingPage = lazy(() => import('./pages/LandingPage'));
const LoginPage = lazy(() => import('./pages/LoginPage'));
const RegisterPage = lazy(() => import('./pages/RegisterPage'));
const DashboardPage = lazy(() => import('./pages/DashboardPage'));
const ProfilePage = lazy(() => import('./pages/ProfilePage'));
const TimetablePage = lazy(() => import('./pages/TimetablePage'));
const AttendancePage = lazy(() => import('./pages/AttendancePage'));
const AcademicsPage = lazy(() => import('./pages/AcademicsPage'));
const PlannerPage = lazy(() => import('./pages/PlannerPage'));
const AIDoubtSolverPage = lazy(() => import('./pages/AIDoubtSolverPage'));
const ProductivityPage = lazy(() => import('./pages/ProductivityPage'));
const SettingsPage = lazy(() => import('./pages/SettingsPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

export default function App() {
  return (
    <Provider store={store}>
      <AuthProvider>
        <ToastProvider>
          <BrowserRouter>
            <Suspense fallback={<LoadingSpinner label="Loading UniSmart..." />}>
              <Routes>
                <Route path="/" element={<LandingPage />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/register" element={<RegisterPage />} />

                <Route
                  element={
                    <ProtectedRoute>
                      <PortalLayout />
                    </ProtectedRoute>
                  }
                >
                  <Route path="/dashboard" element={<DashboardPage />} />
                  <Route path="/profile" element={<ProfilePage />} />
                  <Route path="/timetable" element={<TimetablePage />} />
                  <Route path="/attendance" element={<AttendancePage />} />
                  <Route path="/academics" element={<AcademicsPage />} />
                  <Route path="/planner" element={<PlannerPage />} />
                  <Route path="/ai-doubt-solver" element={<AIDoubtSolverPage />} />
                  <Route path="/productivity" element={<ProductivityPage />} />
                  <Route path="/settings" element={<SettingsPage />} />
                </Route>

                <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </Suspense>
            <Toast />
          </BrowserRouter>
        </ToastProvider>
      </AuthProvider>
    </Provider>
  );
}

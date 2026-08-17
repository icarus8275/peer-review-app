import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { SessionProvider, useSession } from './context/SessionContext';
import AppHeader from './components/layout/AppHeader';
import LoginPage from './pages/LoginPage';
import GuidePage from './pages/GuidePage';
import ProfessorDashboard from './pages/ProfessorDashboard';
import StudentDashboard from './pages/StudentDashboard';
import './App.css';

const routerBasename = import.meta.env.BASE_URL.replace(/\/$/, '') || undefined;

function RoleRoute({ role, children }) {
  const { user } = useSession();

  if (!user || user.role !== role) {
    return <Navigate to="/" replace />;
  }

  return children;
}

function HomeRoute() {
  const { user } = useSession();

  if (user?.role === 'professor') {
    return <Navigate to="/professor" replace />;
  }

  if (user?.role === 'student') {
    return <Navigate to="/student" replace />;
  }

  return <LoginPage />;
}

function AppRoutes() {
  return (
    <div className="app">
      <AppHeader />
      <Routes>
        <Route path="/" element={<HomeRoute />} />
        <Route path="/guide" element={<GuidePage />} />
        <Route
          path="/professor"
          element={
            <RoleRoute role="professor">
              <ProfessorDashboard />
            </RoleRoute>
          }
        />
        <Route
          path="/student"
          element={
            <RoleRoute role="student">
              <StudentDashboard />
            </RoleRoute>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
}

function App() {
  return (
    <SessionProvider>
      <BrowserRouter basename={routerBasename}>
        <AppRoutes />
      </BrowserRouter>
    </SessionProvider>
  );
}

export default App;

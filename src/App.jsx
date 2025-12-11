import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import AccessCodeLogin from './components/AccessCodeLogin';
import ProfessorDashboard from './components/ProfessorDashboard';
import StudentDashboard from './components/StudentDashboard';
import './App.css';

function App() {
  const [currentUser, setCurrentUser] = useState(null);
  const [currentCourse, setCurrentCourse] = useState(null);

  const handleLogin = (user, course) => {
    setCurrentUser(user);
    setCurrentCourse(course);
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setCurrentCourse(null);
  };

  return (
    <Router>
      <div className="app">
        <header className="app-header">
          <h1>Team Work - Peer Review</h1>
          {currentUser && (
            <button onClick={handleLogout} className="logout-btn">
              Logout
            </button>
          )}
        </header>

        <Routes>
          <Route 
            path="/" 
            element={
              currentUser ? (
                currentUser.role === 'professor' ? (
                  <Navigate to="/professor" replace />
                ) : (
                  <Navigate to="/student" replace />
                )
              ) : (
                <AccessCodeLogin onLogin={handleLogin} />
              )
            } 
          />
          
          <Route 
            path="/professor" 
            element={
              currentUser && currentUser.role === 'professor' ? (
                <ProfessorDashboard 
                  course={currentCourse}
                  onLogout={handleLogout}
                />
              ) : (
                <Navigate to="/" replace />
              )
            } 
          />
          
          <Route 
            path="/student" 
            element={
              currentUser && currentUser.role === 'student' ? (
                <StudentDashboard 
                  course={currentCourse}
                  studentName={currentUser.name}
                />
              ) : (
                <Navigate to="/" replace />
              )
            } 
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;


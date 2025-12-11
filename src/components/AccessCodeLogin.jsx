import React, { useState, useEffect } from 'react';
import { getCourseByAccessCode, createCourse, getStudentsByCourse } from '../services/firebaseService';
import { RUBRIC_CATEGORIES } from '../constants/rubric';

function AccessCodeLogin({ onLogin }) {
  const [accessCode, setAccessCode] = useState('');
  const [studentName, setStudentName] = useState('');
  const [courseName, setCourseName] = useState('');
  const [professorPassword, setProfessorPassword] = useState('');
  const [role, setRole] = useState('student');
  const [professorMode, setProfessorMode] = useState('existing'); // 'existing' or 'new'
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [studentList, setStudentList] = useState([]);
  const [loadingStudents, setLoadingStudents] = useState(false);

  const generateAccessCode = () => {
    const code = Math.random().toString(36).substring(2, 8).toUpperCase();
    setAccessCode(code);
  };

  // Load student list when student enters access code
  const handleAccessCodeChange = async (code) => {
    setAccessCode(code.toUpperCase());
    setError('');
    setStudentList([]);
    setStudentName('');

    if (role === 'student' && code.trim().length >= 4) {
      setLoadingStudents(true);
      const result = await getCourseByAccessCode(code.toUpperCase());
      
      if (result.success) {
        const studentsResult = await getStudentsByCourse(result.course.id);
        if (studentsResult.success) {
          setStudentList(studentsResult.students);
        }
      }
      setLoadingStudents(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      // For professor creating new course
      if (role === 'professor' && professorMode === 'new') {
        if (!courseName.trim()) {
          setError('Please enter a course name.');
          setLoading(false);
          return;
        }
        
        if (!accessCode.trim()) {
          setError('Please enter or generate an access code.');
          setLoading(false);
          return;
        }

        if (!professorPassword.trim() || professorPassword.length < 6) {
          setError('Please enter a professor password (minimum 6 characters).');
          setLoading(false);
          return;
        }

        // Create new course with default rubric
        const createResult = await createCourse(
          courseName, 
          accessCode, 
          professorPassword,
          RUBRIC_CATEGORIES
        );
        
        if (createResult.success) {
          onLogin(
            { role: 'professor', name: 'Professor' },
            { 
              id: createResult.id, 
              name: courseName, 
              accessCode: accessCode,
              rubric: RUBRIC_CATEGORIES
            }
          );
        } else {
          setError('Failed to create course. Access code might already exist.');
        }
        setLoading(false);
        return;
      }

      // For existing course (professor or student)
      const result = await getCourseByAccessCode(accessCode);
      
      if (result.success) {
        // For professor, verify password
        if (role === 'professor') {
          if (!professorPassword.trim()) {
            setError('Please enter professor password.');
            setLoading(false);
            return;
          }

          if (professorPassword !== result.course.professorPassword) {
            setError('Incorrect professor password.');
            setLoading(false);
            return;
          }

          onLogin(
            { role: 'professor', name: 'Professor' },
            result.course
          );
          setLoading(false);
          return;
        }

        // For student
        if (role === 'student') {
          if (!studentName.trim()) {
            setError('Please select your name.');
            setLoading(false);
            return;
          }

          // Verify student exists in the course
          const studentsResult = await getStudentsByCourse(result.course.id);
          if (studentsResult.success) {
            const studentExists = studentsResult.students.find(
              s => s.id === studentName
            );
            
            if (!studentExists) {
              setError('Student not found. Please contact your professor.');
              setLoading(false);
              return;
            }

            onLogin(
              { 
                role, 
                name: studentExists.name,
                id: studentExists.id
              }, 
              result.course
            );
          } else {
            setError('Failed to verify student information.');
            setLoading(false);
            return;
          }
        }
      } else {
        setError('Invalid access code.');
      }
    } catch (err) {
      setError('An error occurred during login.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h2>Login</h2>
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Select Role</label>
            <div className="role-selector">
              <label className="radio-label">
                <input
                  type="radio"
                  value="student"
                  checked={role === 'student'}
                  onChange={(e) => {
                    setRole(e.target.value);
                    setError('');
                  }}
                />
                Student
              </label>
              <label className="radio-label">
                <input
                  type="radio"
                  value="professor"
                  checked={role === 'professor'}
                  onChange={(e) => {
                    setRole(e.target.value);
                    setError('');
                  }}
                />
                Professor
              </label>
            </div>
          </div>

          {role === 'professor' && (
            <div className="form-group">
              <label>Professor Options</label>
              <div className="role-selector">
                <label className="radio-label">
                  <input
                    type="radio"
                    value="existing"
                    checked={professorMode === 'existing'}
                    onChange={(e) => setProfessorMode(e.target.value)}
                  />
                  Access Existing Course
                </label>
                <label className="radio-label">
                  <input
                    type="radio"
                    value="new"
                    checked={professorMode === 'new'}
                    onChange={(e) => setProfessorMode(e.target.value)}
                  />
                  Create New Course
                </label>
              </div>
            </div>
          )}

          {role === 'professor' && professorMode === 'new' && (
            <>
              <div className="form-group">
                <label>Course Name</label>
                <input
                  type="text"
                  value={courseName}
                  onChange={(e) => setCourseName(e.target.value)}
                  placeholder="e.g. Spring 2024 - Team Project"
                  required
                />
              </div>
              
              <div className="form-group">
                <label>Professor Password</label>
                <input
                  type="password"
                  value={professorPassword}
                  onChange={(e) => setProfessorPassword(e.target.value)}
                  placeholder="Create a password (min. 6 characters)"
                  required
                  minLength="6"
                />
                <small>This password protects professor access. Keep it secure!</small>
              </div>
            </>
          )}

          {role === 'professor' && professorMode === 'existing' && (
            <div className="form-group">
              <label>Professor Password</label>
              <input
                type="password"
                value={professorPassword}
                onChange={(e) => setProfessorPassword(e.target.value)}
                placeholder="Enter professor password"
                required
              />
            </div>
          )}

          <div className="form-group">
            <label>Access Code</label>
            <div className="input-with-button">
              <input
                type="text"
                value={accessCode}
                onChange={(e) => handleAccessCodeChange(e.target.value)}
                placeholder="Enter access code"
                required
              />
              {role === 'professor' && professorMode === 'new' && (
                <button 
                  type="button"
                  className="btn btn-secondary"
                  onClick={generateAccessCode}
                  disabled={loading}
                >
                  Generate
                </button>
              )}
            </div>
            {role === 'professor' && professorMode === 'new' && (
              <small>This code will be shared with students to access the course.</small>
            )}
            {role === 'student' && accessCode && (
              <small>Enter the access code provided by your professor, then select your name below.</small>
            )}
          </div>

          {role === 'student' && (
            <div className="form-group">
              <label>Select Your Name</label>
              {loadingStudents ? (
                <p className="loading-text">Loading student list...</p>
              ) : studentList.length > 0 ? (
                <select
                  value={studentName}
                  onChange={(e) => setStudentName(e.target.value)}
                  required
                >
                  <option value="">-- Select your name --</option>
                  {studentList.map(student => (
                    <option key={student.id} value={student.id}>
                      {student.name}
                    </option>
                  ))}
                </select>
              ) : accessCode.trim().length >= 4 ? (
                <p className="empty-message">No students registered yet or invalid access code.</p>
              ) : (
                <p className="help-message">Enter access code first to see the student list.</p>
              )}
              <small>Select your name exactly as registered by your professor.</small>
            </div>
          )}

          {error && <div className="error-message">{error}</div>}

          <button 
            type="submit" 
            className="btn btn-primary"
            disabled={loading}
          >
            {loading ? 'Processing...' : (
              role === 'professor' && professorMode === 'new' 
                ? 'Create Course & Login' 
                : 'Login'
            )}
          </button>
        </form>

        {role === 'professor' && (
          <div className="help-text">
            <h4>💡 How to get started:</h4>
            <ol>
              <li><strong>Create New Course:</strong> Enter course name and generate/create an access code</li>
              <li><strong>Add Students:</strong> Go to Student Management tab</li>
              <li><strong>Create Groups:</strong> Go to Group Management tab</li>
              <li><strong>Share Access Code:</strong> Students use this code to login</li>
            </ol>
          </div>
        )}

        {role === 'student' && (
          <div className="help-text">
            <p>📌 Enter the access code provided by your professor and your name exactly as registered.</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default AccessCodeLogin;


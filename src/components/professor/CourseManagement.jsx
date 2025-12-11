import React, { useState } from 'react';
import { createCourse } from '../../services/firebaseService';

function CourseManagement({ onCourseCreated }) {
  const [courseName, setCourseName] = useState('');
  const [accessCode, setAccessCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const generateAccessCode = () => {
    const code = Math.random().toString(36).substring(2, 8).toUpperCase();
    setAccessCode(code);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!courseName.trim() || !accessCode.trim()) {
      setError('Please enter course name and access code.');
      return;
    }

    setLoading(true);
    setError('');

    const result = await createCourse(courseName, accessCode);
    
    if (result.success) {
      setCourseName('');
      setAccessCode('');
      if (onCourseCreated) {
        onCourseCreated();
      }
    } else {
      setError(result.error);
    }
    
    setLoading(false);
  };

  return (
    <div className="course-management">
      <h3>Create New Course</h3>
      
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Course Name</label>
          <input
            type="text"
            value={courseName}
            onChange={(e) => setCourseName(e.target.value)}
            placeholder="e.g. 2024 Spring - Team Project"
            disabled={loading}
          />
        </div>

        <div className="form-group">
          <label>Access Code</label>
          <div className="input-with-button">
            <input
              type="text"
              value={accessCode}
              onChange={(e) => setAccessCode(e.target.value)}
              placeholder="Access code"
              disabled={loading}
            />
            <button 
              type="button"
              className="btn btn-secondary"
              onClick={generateAccessCode}
              disabled={loading}
            >
              Auto Generate
            </button>
          </div>
          <small>This code will be used by students to access the course.</small>
        </div>

        {error && <div className="error-message">{error}</div>}

        <button type="submit" className="btn btn-primary" disabled={loading}>
          {loading ? 'Creating...' : 'Create Course'}
        </button>
      </form>
    </div>
  );
}

export default CourseManagement;


import React, { useState, useEffect } from 'react';
import { 
  getStudentsByCourse, 
  addStudent, 
  addMultipleStudents,
  deleteStudent 
} from '../../services/firebaseService';

function StudentManagement({ courseId, onStudentsChange, students, setStudents }) {
  const [newStudentName, setNewStudentName] = useState('');
  const [bulkStudents, setBulkStudents] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showBulkAdd, setShowBulkAdd] = useState(false);

  useEffect(() => {
    loadStudents();
  }, [courseId]);

  const loadStudents = async () => {
    const result = await getStudentsByCourse(courseId);
    if (result.success) {
      setStudents(result.students);
    }
  };

  const handleAddStudent = async (e) => {
    e.preventDefault();
    if (!newStudentName.trim()) return;

    setLoading(true);
    setError('');

    const result = await addStudent(courseId, newStudentName);
    
    if (result.success) {
      setNewStudentName('');
      loadStudents();
      onStudentsChange?.();
    } else {
      setError(result.error);
    }
    
    setLoading(false);
  };

  const handleBulkAdd = async (e) => {
    e.preventDefault();
    if (!bulkStudents.trim()) return;

    setLoading(true);
    setError('');

    const studentNames = bulkStudents
      .split('\n')
      .map(name => name.trim())
      .filter(name => name.length > 0);

    const result = await addMultipleStudents(courseId, studentNames);
    
    if (result.success) {
      setBulkStudents('');
      setShowBulkAdd(false);
      loadStudents();
      onStudentsChange?.();
    } else {
      setError(result.error);
    }
    
    setLoading(false);
  };

  const handleDeleteStudent = async (studentId) => {
    if (!confirm('Are you sure you want to delete this student?')) return;

    const result = await deleteStudent(studentId);
    
    if (result.success) {
      loadStudents();
      onStudentsChange?.();
    } else {
      setError(result.error);
    }
  };

  return (
    <div className="student-management">
      <div className="section-header">
        <h3>Student List ({students.length} students)</h3>
        <button 
          className="btn btn-secondary"
          onClick={() => setShowBulkAdd(!showBulkAdd)}
        >
          {showBulkAdd ? 'Add Individual' : 'Bulk Add'}
        </button>
      </div>

      {!showBulkAdd ? (
        <form onSubmit={handleAddStudent} className="add-student-form">
          <input
            type="text"
            value={newStudentName}
            onChange={(e) => setNewStudentName(e.target.value)}
            placeholder="Student name"
            disabled={loading}
          />
          <button type="submit" className="btn btn-primary" disabled={loading}>
            Add
          </button>
        </form>
      ) : (
        <form onSubmit={handleBulkAdd} className="bulk-add-form">
          <textarea
            value={bulkStudents}
            onChange={(e) => setBulkStudents(e.target.value)}
            placeholder="Enter one student name per line"
            rows="10"
            disabled={loading}
          />
          <button type="submit" className="btn btn-primary" disabled={loading}>
            Bulk Add
          </button>
        </form>
      )}

      {error && <div className="error-message">{error}</div>}

      <div className="student-list">
        {students.length === 0 ? (
          <p className="empty-message">No students registered.</p>
        ) : (
          <table className="data-table">
            <thead>
              <tr>
                <th>No.</th>
                <th>Name</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {students.map((student, index) => (
                <tr key={student.id}>
                  <td>{index + 1}</td>
                  <td>{student.name}</td>
                  <td>
                    <button 
                      className="btn btn-danger btn-sm"
                      onClick={() => handleDeleteStudent(student.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default StudentManagement;


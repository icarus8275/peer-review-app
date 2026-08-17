import React, { useState, useEffect } from 'react';
import { 
  createGroup, 
  getGroupsByCourse, 
  updateGroup,
  deleteGroup 
} from '../../services/firebaseService';

function GroupManagement({ courseId, students, onGroupsChange, groups, setGroups }) {
  const [groupName, setGroupName] = useState('');
  const [selectedStudents, setSelectedStudents] = useState([]);
  const [editingGroup, setEditingGroup] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    loadGroups();
  }, [courseId]);

  const loadGroups = async () => {
    const result = await getGroupsByCourse(courseId);
    if (result.success) {
      setGroups(result.groups);
    }
  };

  const handleStudentToggle = (studentId) => {
    setSelectedStudents(prev => 
      prev.includes(studentId)
        ? prev.filter(id => id !== studentId)
        : [...prev, studentId]
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!groupName.trim() || selectedStudents.length === 0) {
      setError('Please enter a group name and select at least one student.');
      return;
    }

    setLoading(true);
    setError('');

    let result;
    if (editingGroup) {
      result = await updateGroup(editingGroup.id, groupName, selectedStudents);
    } else {
      result = await createGroup(courseId, groupName, selectedStudents);
    }

    if (result.success) {
      resetForm();
      loadGroups();
      onGroupsChange?.();
    } else {
      setError(result.error);
    }

    setLoading(false);
  };

  const handleEdit = (group) => {
    setEditingGroup(group);
    setGroupName(group.name);
    setSelectedStudents(group.studentIds);
  };

  const handleDelete = async (groupId) => {
    if (!confirm('Are you sure you want to delete this group?')) return;

    const result = await deleteGroup(groupId);
    
    if (result.success) {
      loadGroups();
      onGroupsChange?.();
    } else {
      setError(result.error);
    }
  };

  const resetForm = () => {
    setGroupName('');
    setSelectedStudents([]);
    setEditingGroup(null);
    setError('');
  };

  const getStudentNameById = (studentId) => {
    const student = students.find(s => s.id === studentId);
    return student ? student.name : 'Unknown';
  };

  // Check which group a student belongs to
  const getStudentGroup = (studentId) => {
    // Exclude the currently editing group
    const otherGroups = editingGroup 
      ? groups.filter(g => g.id !== editingGroup.id)
      : groups;
    
    return otherGroups.find(g => g.studentIds.includes(studentId));
  };

  // Check if student is already in another group
  const isStudentInAnotherGroup = (studentId) => {
    return getStudentGroup(studentId) !== undefined;
  };

  return (
    <div className="group-management">
      <div className="section-header">
        <h3>Group List ({groups.length} groups)</h3>
      </div>

      <form onSubmit={handleSubmit} className="group-form">
        <div className="form-group">
          <label>Group Name</label>
          <input
            type="text"
            value={groupName}
            onChange={(e) => setGroupName(e.target.value)}
            placeholder="Enter group name"
            disabled={loading}
          />
        </div>

        <div className="form-group">
          <label>Select Group Members ({selectedStudents.length} selected)</label>
          {students.length === 0 ? (
            <p className="empty-message">Please register students first.</p>
          ) : (
            <div className="student-checkbox-list">
              {students.map(student => {
                const existingGroup = getStudentGroup(student.id);
                const isInAnotherGroup = existingGroup !== undefined;
                
                return (
                  <label 
                    key={student.id} 
                    className={`checkbox-label ${isInAnotherGroup ? 'disabled-student' : ''}`}
                    title={isInAnotherGroup ? `Already in "${existingGroup.name}"` : ''}
                  >
                    <input
                      type="checkbox"
                      checked={selectedStudents.includes(student.id)}
                      onChange={() => handleStudentToggle(student.id)}
                      disabled={loading || isInAnotherGroup}
                    />
                    <span className="student-name">
                      {student.name}
                      {isInAnotherGroup && (
                        <span className="group-badge">in {existingGroup.name}</span>
                      )}
                    </span>
                  </label>
                );
              })}
            </div>
          )}
        </div>

        {error && <div className="error-message">{error}</div>}

        <div className="form-actions">
          <button type="submit" className="btn btn-primary" disabled={loading}>
            {editingGroup ? 'Update Group' : 'Create Group'}
          </button>
          {editingGroup && (
            <button 
              type="button" 
              className="btn btn-secondary" 
              onClick={resetForm}
              disabled={loading}
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      <div className="group-list">
        {groups.length === 0 ? (
          <p className="empty-message">No groups created.</p>
        ) : (
          <div className="groups-grid">
            {groups.map(group => (
              <div key={group.id} className="group-card">
                <div className="group-card-header">
                  <h4>{group.name}</h4>
                  <div className="group-actions">
                    <button 
                      className="btn btn-secondary btn-sm"
                      onClick={() => handleEdit(group)}
                    >
                      Edit
                    </button>
                    <button 
                      className="btn btn-danger btn-sm"
                      onClick={() => handleDelete(group.id)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
                <div className="group-members">
                  <strong>Members ({group.studentIds.length}):</strong>
                  <ul>
                    {group.studentIds.map(studentId => (
                      <li key={studentId}>{getStudentNameById(studentId)}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default GroupManagement;


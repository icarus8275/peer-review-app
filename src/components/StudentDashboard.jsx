import React, { useState, useEffect } from 'react';
import { getGroupsByCourse, getStudentsByCourse } from '../services/firebaseService';
import PeerReviewForm from './student/PeerReviewForm';

function StudentDashboard({ course, studentName }) {
  const [groups, setGroups] = useState([]);
  const [students, setStudents] = useState([]);
  const [selectedGroup, setSelectedGroup] = useState(null);
  const [currentStudent, setCurrentStudent] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, [course.id, studentName]);

  const loadData = async () => {
    setLoading(true);
    
    // Load groups and students
    const [groupsResult, studentsResult] = await Promise.all([
      getGroupsByCourse(course.id),
      getStudentsByCourse(course.id)
    ]);

    if (groupsResult.success) {
      setGroups(groupsResult.groups);
    }

    if (studentsResult.success) {
      setStudents(studentsResult.students);
      
      // Find current student by name (exact match)
      const student = studentsResult.students.find(
        s => s.name === studentName
      );
      setCurrentStudent(student);
    }

    setLoading(false);
  };

  const getGroupMembers = (group) => {
    if (!currentStudent) return [];
    
    // Return group members excluding the current student
    return group.studentIds
      .filter(id => id !== currentStudent.id)
      .map(id => students.find(s => s.id === id))
      .filter(s => s); // Remove undefined
  };

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  if (!currentStudent) {
    return (
      <div className="dashboard">
        <div className="error-message">
          <p>Student information not found.</p>
          <p>Please contact your professor to be added to the student list.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h2>{course.name}</h2>
        <p>Welcome, <strong>{studentName}</strong></p>
      </div>

      {!selectedGroup ? (
        <div className="group-selection">
          <h3>Select Your Group to Review</h3>
          
          {groups.length === 0 ? (
            <p className="empty-message">No groups have been created yet.</p>
          ) : (
            <div className="groups-grid">
              {groups.map(group => {
                const members = getGroupMembers(group);
                const isMember = group.studentIds.includes(currentStudent.id);
                
                return (
                  <div 
                    key={group.id} 
                    className={`group-card ${isMember ? 'member' : 'other-group'}`}
                  >
                    <h4>{group.name}</h4>
                    {isMember ? (
                      <span className="badge badge-success">My Group</span>
                    ) : (
                      <span className="badge badge-secondary">Other Group</span>
                    )}
                    <p>Members to review: {members.length}</p>
                    <ul className="member-list">
                      {members.map(member => (
                        <li key={member.id}>{member.name}</li>
                      ))}
                    </ul>
                    {isMember ? (
                      <button 
                        className="btn btn-primary"
                        onClick={() => setSelectedGroup(group)}
                        disabled={members.length === 0}
                      >
                        Review My Team
                      </button>
                    ) : (
                      <button 
                        className="btn btn-secondary"
                        disabled
                        title="You can only review members of your own group"
                      >
                        Not Your Group
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      ) : (
        <PeerReviewForm
          course={course}
          group={selectedGroup}
          currentStudent={currentStudent}
          groupMembers={getGroupMembers(selectedGroup)}
          onBack={() => setSelectedGroup(null)}
          onSubmitSuccess={() => {
            alert('Review submitted successfully!');
            setSelectedGroup(null);
          }}
        />
      )}
    </div>
  );
}

export default StudentDashboard;


import React, { useState, useEffect } from 'react';
import CourseManagement from './professor/CourseManagement';
import StudentManagement from './professor/StudentManagement';
import GroupManagement from './professor/GroupManagement';
import ReviewResults from './professor/ReviewResults';
import RubricManagement from './professor/RubricManagement';

function ProfessorDashboard({ course, onLogout }) {
  const [activeTab, setActiveTab] = useState('students');
  const [students, setStudents] = useState([]);
  const [groups, setGroups] = useState([]);
  const [currentRubric, setCurrentRubric] = useState(course.rubric || []);
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const handleRefresh = () => {
    setRefreshTrigger(prev => prev + 1);
  };

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h2>{course.name}</h2>
        <p className="access-code">Access Code: <strong>{course.accessCode}</strong></p>
      </div>

      <div className="tabs">
        <button 
          className={`tab ${activeTab === 'rubric' ? 'active' : ''}`}
          onClick={() => setActiveTab('rubric')}
        >
          Rubric
        </button>
        <button 
          className={`tab ${activeTab === 'students' ? 'active' : ''}`}
          onClick={() => setActiveTab('students')}
        >
          Students
        </button>
        <button 
          className={`tab ${activeTab === 'groups' ? 'active' : ''}`}
          onClick={() => setActiveTab('groups')}
        >
          Groups
        </button>
        <button 
          className={`tab ${activeTab === 'results' ? 'active' : ''}`}
          onClick={() => setActiveTab('results')}
        >
          Results
        </button>
      </div>

      <div className="tab-content">
        {activeTab === 'rubric' && (
          <RubricManagement 
            courseId={course.id}
            initialRubric={currentRubric}
            onRubricUpdate={setCurrentRubric}
          />
        )}

        {activeTab === 'students' && (
          <StudentManagement 
            courseId={course.id} 
            onStudentsChange={handleRefresh}
            students={students}
            setStudents={setStudents}
          />
        )}
        
        {activeTab === 'groups' && (
          <GroupManagement 
            courseId={course.id}
            students={students}
            onGroupsChange={handleRefresh}
            groups={groups}
            setGroups={setGroups}
          />
        )}
        
        {activeTab === 'results' && (
          <ReviewResults 
            courseId={course.id}
            students={students}
          />
        )}
      </div>
    </div>
  );
}

export default ProfessorDashboard;


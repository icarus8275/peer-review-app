import React, { useEffect, useState } from 'react';
import { useSession } from '../context/SessionContext';
import { getGroupsByCourse, getStudentsByCourse } from '../services/firebaseService';
import StudentManagement from '../components/professor/StudentManagement';
import GroupManagement from '../components/professor/GroupManagement';
import ReviewResults from '../components/professor/ReviewResults';
import RubricManagement from '../components/professor/RubricManagement';

function ProfessorDashboard() {
  const { course } = useSession();
  const [activeTab, setActiveTab] = useState('students');
  const [students, setStudents] = useState([]);
  const [groups, setGroups] = useState([]);
  const [currentRubric, setCurrentRubric] = useState(course.rubric || []);

  useEffect(() => {
    const loadCourseData = async () => {
      const [studentsResult, groupsResult] = await Promise.all([
        getStudentsByCourse(course.id),
        getGroupsByCourse(course.id),
      ]);
      if (studentsResult.success) setStudents(studentsResult.students);
      if (groupsResult.success) setGroups(groupsResult.groups);
    };
    loadCourseData();
  }, [course.id]);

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
            students={students}
            setStudents={setStudents}
          />
        )}

        {activeTab === 'groups' && (
          <GroupManagement
            courseId={course.id}
            students={students}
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

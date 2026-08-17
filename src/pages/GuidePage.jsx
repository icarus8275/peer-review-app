import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './GuidePage.css';

function GuidePage() {
  const [activeGuide, setActiveGuide] = useState('professor');
  const navigate = useNavigate();

  return (
    <div className="guide-page">
      <div className="guide-container">
        <button onClick={() => navigate('/')} className="btn btn-secondary back-btn">
          ← Back to Login
        </button>

        <h1>User Guide</h1>

        <div className="guide-tabs">
          <button
            className={`guide-tab ${activeGuide === 'professor' ? 'active' : ''}`}
            onClick={() => setActiveGuide('professor')}
          >
            👨‍🏫 Professor Guide
          </button>
          <button
            className={`guide-tab ${activeGuide === 'student' ? 'active' : ''}`}
            onClick={() => setActiveGuide('student')}
          >
            👨‍🎓 Student Guide
          </button>
        </div>

        {activeGuide === 'professor' ? (
          <div className="guide-content">
            <h2>Professor Guide</h2>

            <section className="guide-section">
              <h3>🚀 Getting Started</h3>
              <ol>
                <li>
                  <strong>Create a Course (First Time)</strong>
                  <ul>
                    <li>Select "Professor" role</li>
                    <li>Choose "Create New Course"</li>
                    <li>Enter course name (e.g., "Spring 2024 - Team Project")</li>
                    <li>Create a professor password (min. 6 characters) - Keep this secure!</li>
                    <li>Click "Generate" to create an access code or enter your own</li>
                    <li>Click "Create Course & Login"</li>
                  </ul>
                </li>
                <li>
                  <strong>Access Existing Course</strong>
                  <ul>
                    <li>Select "Professor" role</li>
                    <li>Choose "Access Existing Course"</li>
                    <li>Enter your access code</li>
                    <li>Enter your professor password</li>
                    <li>Click "Login"</li>
                  </ul>
                </li>
              </ol>
            </section>

            <section className="guide-section">
              <h3>📝 Managing Your Course</h3>

              <div className="feature-card">
                <h4>1. Rubric Management</h4>
                <p>Customize your evaluation criteria:</p>
                <ul>
                  <li>Edit category names and point values</li>
                  <li>Modify scoring level descriptions</li>
                  <li>Add or remove categories</li>
                  <li>Changes apply to future reviews</li>
                </ul>
              </div>

              <div className="feature-card">
                <h4>2. Student Management</h4>
                <p>Add and manage students:</p>
                <ul>
                  <li><strong>Individual Add:</strong> Enter one name at a time</li>
                  <li><strong>Bulk Add:</strong> Click "Bulk Add" and paste multiple names (one per line)</li>
                  <li>Delete students as needed</li>
                  <li>Students must use the exact name you enter when logging in</li>
                </ul>
              </div>

              <div className="feature-card">
                <h4>3. Group Management</h4>
                <p>Create teams for peer review:</p>
                <ul>
                  <li>Enter a group name</li>
                  <li>Select students to include (3-5 recommended)</li>
                  <li>Click "Create Group"</li>
                  <li>Students in the same group will review each other</li>
                  <li>Edit or delete groups as needed</li>
                  <li>Students already in a group are disabled when creating new groups</li>
                </ul>
              </div>

              <div className="feature-card">
                <h4>4. Review Results</h4>
                <p>Monitor student performance:</p>
                <ul>
                  <li>View average scores per student</li>
                  <li>See number of reviews received</li>
                  <li>Read detailed review history</li>
                  <li>View individual comments from peers</li>
                  <li>Track submission dates</li>
                </ul>
              </div>
            </section>

            <section className="guide-section">
              <h3>💡 Tips for Success</h3>
              <div className="tips-box">
                <ul>
                  <li>📌 <strong>Save your access code and password</strong> - You'll need them to login</li>
                  <li>👥 <strong>Add students early</strong> - Do this before creating groups</li>
                  <li>🔢 <strong>Optimal group size:</strong> 3-5 students per group</li>
                  <li>📊 <strong>Monitor regularly</strong> - Check review results throughout the semester</li>
                  <li>🔐 <strong>Keep professor password secure</strong> - Only you should have access to results</li>
                  <li>📤 <strong>Share only access code with students</strong> - Never share professor password</li>
                </ul>
              </div>
            </section>
          </div>
        ) : (
          <div className="guide-content">
            <h2>Student Guide</h2>

            <section className="guide-section">
              <h3>🎓 How to Login</h3>
              <ol>
                <li>Select "Student" role</li>
                <li>Enter the <strong>Access Code</strong> provided by your professor</li>
                <li>Wait for the student list to load</li>
                <li>Select <strong>your name</strong> from the dropdown (must match exactly as registered)</li>
                <li>Click "Login"</li>
              </ol>
              <div className="warning-box">
                <strong>⚠️ Important:</strong> Your name must be exactly as your professor registered it. If you don't see your name, contact your professor.
              </div>
            </section>

            <section className="guide-section">
              <h3>📋 How to Submit Peer Reviews</h3>

              <div className="feature-card">
                <h4>Step 1: Select Your Group</h4>
                <ul>
                  <li>You'll see a list of available groups</li>
                  <li>Your group is highlighted with a "My Group" badge</li>
                  <li>Click "Review My Team" button</li>
                  <li>You can only review members of your own group</li>
                </ul>
              </div>

              <div className="feature-card">
                <h4>Step 2: Choose a Teammate</h4>
                <ul>
                  <li>Select a team member from the dropdown</li>
                  <li>You cannot review yourself</li>
                  <li>Team members you've already reviewed won't appear in the list</li>
                </ul>
              </div>

              <div className="feature-card">
                <h4>Step 3: Rate Your Teammate</h4>
                <ul>
                  <li>Read each category description carefully</li>
                  <li>Select a score for <strong>all 5 categories</strong> (required)</li>
                  <li>Each category has 4 scoring levels (1-4 points)</li>
                  <li>Total score is calculated automatically (out of 20 points)</li>
                </ul>
              </div>

              <div className="feature-card">
                <h4>Step 4: Add Comments (Optional)</h4>
                <ul>
                  <li>Provide specific feedback in the comment box</li>
                  <li>Be constructive and respectful</li>
                  <li>Comments help teammates improve</li>
                </ul>
              </div>

              <div className="feature-card">
                <h4>Step 5: Submit Review</h4>
                <ul>
                  <li>Review your ratings</li>
                  <li>Click "Submit Review"</li>
                  <li>You'll see a success message</li>
                  <li>The teammate will be removed from your dropdown</li>
                </ul>
              </div>
            </section>

            <section className="guide-section">
              <h3>✏️ Editing Reviews</h3>
              <p>You can modify your reviews after submission:</p>
              <ul>
                <li>Your completed reviews appear at the top of the form</li>
                <li>Click "Edit Review" next to any completed review</li>
                <li>Modify scores or comments</li>
                <li>Click "Update Review" to save changes</li>
              </ul>
            </section>

            <section className="guide-section">
              <h3>🏆 Evaluation Rubric</h3>
              <p>You'll evaluate your teammates on 5 categories (20 points total):</p>
              <div className="rubric-overview">
                <div className="rubric-item">
                  <strong>1. Contributes to Team Meetings</strong> (4 pts)
                  <p>How effectively they participate in team discussions</p>
                </div>
                <div className="rubric-item">
                  <strong>2. Facilitates the Contributions of Team Members</strong> (4 pts)
                  <p>How well they help others contribute to the team</p>
                </div>
                <div className="rubric-item">
                  <strong>3. Individual Contributions Outside of Team Meetings</strong> (4 pts)
                  <p>Quality and completion of individual work</p>
                </div>
                <div className="rubric-item">
                  <strong>4. Fosters Constructive Team Climate</strong> (4 pts)
                  <p>How they create a positive team environment</p>
                </div>
                <div className="rubric-item">
                  <strong>5. Responds to Conflict</strong> (4 pts)
                  <p>How they handle disagreements and challenges</p>
                </div>
              </div>
            </section>

            <section className="guide-section">
              <h3>💡 Tips for Good Peer Reviews</h3>
              <div className="tips-box">
                <ul>
                  <li>🎯 <strong>Be honest and fair</strong> - Your feedback helps teammates improve</li>
                  <li>📝 <strong>Be specific</strong> - General comments are less helpful</li>
                  <li>🤝 <strong>Be respectful</strong> - Focus on behaviors, not personality</li>
                  <li>⏰ <strong>Submit on time</strong> - Professors can see submission dates</li>
                  <li>💬 <strong>Use the comment box</strong> - Explain your ratings when helpful</li>
                  <li>🔄 <strong>You can edit</strong> - Reviews can be updated after submission</li>
                </ul>
              </div>
            </section>

            <section className="guide-section">
              <h3>❓ FAQ</h3>
              <div className="faq-item">
                <strong>Q: What if I don't see my name in the dropdown?</strong>
                <p>A: Contact your professor. They need to add you to the student list.</p>
              </div>
              <div className="faq-item">
                <strong>Q: Can I review the same person twice?</strong>
                <p>A: No, but you can edit your existing review at any time.</p>
              </div>
              <div className="faq-item">
                <strong>Q: Are reviews anonymous?</strong>
                <p>A: Professors can see who submitted each review, but students cannot see who reviewed them.</p>
              </div>
              <div className="faq-item">
                <strong>Q: Can I see my own peer review scores?</strong>
                <p>A: No, only professors can view review results.</p>
              </div>
            </section>
          </div>
        )}
      </div>
    </div>
  );
}

export default GuidePage;

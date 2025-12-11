import React, { useState, useEffect } from 'react';
import { getReviewsByCourse } from '../../services/firebaseService';
import { MAX_TOTAL_SCORE } from '../../constants/rubric';

function ReviewResults({ courseId, students }) {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [averages, setAverages] = useState({});

  useEffect(() => {
    loadReviews();
  }, [courseId]);

  const loadReviews = async () => {
    setLoading(true);
    const result = await getReviewsByCourse(courseId);
    
    if (result.success) {
      setReviews(result.reviews);
      calculateAverages(result.reviews);
    }
    
    setLoading(false);
  };

  const calculateAverages = (reviewsData) => {
    const studentScores = {};

    reviewsData.forEach(review => {
      if (!studentScores[review.revieweeId]) {
        studentScores[review.revieweeId] = {
          scores: [],
          reviewCount: 0
        };
      }
      
      studentScores[review.revieweeId].scores.push(review.totalScore);
      studentScores[review.revieweeId].reviewCount++;
    });

    const avgScores = {};
    Object.keys(studentScores).forEach(studentId => {
      const data = studentScores[studentId];
      const sum = data.scores.reduce((a, b) => a + b, 0);
      avgScores[studentId] = {
        average: (sum / data.reviewCount).toFixed(2),
        count: data.reviewCount
      };
    });

    setAverages(avgScores);
  };

  const getStudentNameById = (studentId) => {
    const student = students.find(s => s.id === studentId);
    return student ? student.name : 'Unknown';
  };

  const getReviewsForStudent = (studentId) => {
    return reviews.filter(r => r.revieweeId === studentId);
  };

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="review-results">
      <div className="section-header">
        <h3>Peer Review Results</h3>
        <button onClick={loadReviews} className="btn btn-secondary">
          Refresh
        </button>
      </div>

      {reviews.length === 0 ? (
        <p className="empty-message">No reviews submitted yet.</p>
      ) : (
        <>
          <div className="results-summary">
            <h4>Average Scores by Student</h4>
            <table className="data-table">
              <thead>
                <tr>
                  <th>Student Name</th>
                  <th>Reviews Received</th>
                  <th>Average Score</th>
                  <th>Rating (out of {MAX_TOTAL_SCORE} points)</th>
                </tr>
              </thead>
              <tbody>
                {students.map(student => {
                  const avg = averages[student.id];
                  if (!avg) return null;
                  
                  return (
                    <tr key={student.id}>
                      <td><strong>{student.name}</strong></td>
                      <td>{avg.count} times</td>
                      <td>{avg.average} pts</td>
                      <td>
                        <div className="score-bar-container">
                          <div 
                            className="score-bar" 
                            style={{width: `${(avg.average / MAX_TOTAL_SCORE) * 100}%`}}
                          />
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="detailed-reviews">
            <h4>Detailed Review History</h4>
            {students.map(student => {
              const studentReviews = getReviewsForStudent(student.id);
              if (studentReviews.length === 0) return null;

              return (
                <div key={student.id} className="student-reviews">
                  <h5>Reviews for {student.name} ({studentReviews.length} reviews)</h5>
                  <div className="reviews-list">
                    {studentReviews.map((review, index) => (
                      <div key={review.id} className="review-card">
                        <div className="review-header">
                          <span className="review-number">Review #{index + 1}</span>
                          <span className="review-score">
                            Total: {review.totalScore}/{MAX_TOTAL_SCORE}
                          </span>
                        </div>
                        <div className="review-details">
                          <div className="category-scores">
                            {Object.entries(review.scores).map(([categoryId, score]) => (
                              <div key={categoryId} className="category-score">
                                <span className="category-name">{categoryId}:</span>
                                <span className="score">{score} pts</span>
                              </div>
                            ))}
                          </div>
                          {review.comment && (
                            <div className="review-comment">
                              <strong>Comment:</strong>
                              <p>{review.comment}</p>
                            </div>
                          )}
                        </div>
                        <div className="review-footer">
                          <small>
                            Submitted: {review.submittedAt?.toDate().toLocaleDateString('en-US')}
                          </small>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}

export default ReviewResults;


import React, { useState, useEffect } from 'react';
import { submitReview, getReviewsByReviewer, updateReview } from '../../services/firebaseService';

function PeerReviewForm({ course, group, currentStudent, groupMembers, onBack, onSubmitSuccess }) {
  const RUBRIC_CATEGORIES = course.rubric || [];
  const MAX_TOTAL_SCORE = RUBRIC_CATEGORIES.reduce((sum, cat) => sum + cat.maxPoints, 0);
  const [selectedReviewee, setSelectedReviewee] = useState('');
  const [scores, setScores] = useState({});
  const [comment, setComment] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [existingReviews, setExistingReviews] = useState([]);
  const [editingReview, setEditingReview] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadExistingReviews();
  }, [course.id, currentStudent.id, group.id]);

  const loadExistingReviews = async () => {
    setLoading(true);
    const result = await getReviewsByReviewer(course.id, currentStudent.id, group.id);
    if (result.success) {
      setExistingReviews(result.reviews);
    }
    setLoading(false);
  };

  const handleScoreChange = (categoryId, score) => {
    setScores(prev => ({
      ...prev,
      [categoryId]: score
    }));
  };

  const calculateTotal = () => {
    return Object.values(scores).reduce((sum, score) => sum + score, 0);
  };

  const allScoresSelected = () => {
    return RUBRIC_CATEGORIES.every(category => scores[category.id] !== undefined);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!selectedReviewee) {
      setError('Please select a reviewee.');
      return;
    }

    if (!allScoresSelected()) {
      setError('Please select a score for all categories.');
      return;
    }

    setSubmitting(true);
    setError('');

    const reviewData = {
      courseId: course.id,
      groupId: group.id,
      reviewerId: currentStudent.id,
      reviewerName: currentStudent.name,
      revieweeId: selectedReviewee,
      revieweeName: groupMembers.find(m => m.id === selectedReviewee)?.name || '',
      scores: scores,
      totalScore: calculateTotal(),
      comment: comment.trim(),
    };

    let result;
    if (editingReview) {
      // Update existing review
      result = await updateReview(editingReview.id, reviewData);
    } else {
      // Submit new review
      result = await submitReview(reviewData);
    }

    if (result.success) {
      loadExistingReviews();
      resetForm();
      if (!editingReview) {
        alert('Review submitted successfully!');
      } else {
        alert('Review updated successfully!');
      }
    } else {
      setError(result.error || 'Failed to submit review.');
    }

    setSubmitting(false);
  };

  const handleEditReview = (review) => {
    setEditingReview(review);
    setSelectedReviewee(review.revieweeId);
    setScores(review.scores);
    setComment(review.comment || '');
    setError('');
  };

  const handleCancelEdit = () => {
    setEditingReview(null);
    resetForm();
  };

  const resetForm = () => {
    setSelectedReviewee('');
    setScores({});
    setComment('');
    setError('');
    setEditingReview(null);
  };

  // Get members that haven't been reviewed yet
  const getAvailableMembers = () => {
    const reviewedMemberIds = existingReviews.map(r => r.revieweeId);
    return groupMembers.filter(member => !reviewedMemberIds.includes(member.id));
  };

  const getReviewedMember = (revieweeId) => {
    return groupMembers.find(m => m.id === revieweeId);
  };

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="peer-review-form">
      <div className="form-header">
        <button onClick={onBack} className="btn btn-secondary">
          ← Back to Groups
        </button>
        <h3>Peer Review - {group.name}</h3>
      </div>

      {/* Show completed reviews */}
      {existingReviews.length > 0 && !editingReview && (
        <div className="completed-reviews">
          <h4>Your Completed Reviews ({existingReviews.length})</h4>
          <div className="reviews-list">
            {existingReviews.map(review => {
              const member = getReviewedMember(review.revieweeId);
              return (
                <div key={review.id} className="review-summary-card">
                  <div className="review-summary-header">
                    <strong>{member?.name || 'Unknown'}</strong>
                    <span className="review-score-badge">
                      {review.totalScore}/{MAX_TOTAL_SCORE} pts
                    </span>
                  </div>
                  <button 
                    className="btn btn-secondary btn-sm"
                    onClick={() => handleEditReview(review)}
                  >
                    Edit Review
                  </button>
                </div>
              );
            })}
          </div>
          <hr />
        </div>
      )}

      <form onSubmit={handleSubmit}>
        {editingReview && (
          <div className="editing-notice">
            <strong>Editing Review for: {getReviewedMember(editingReview.revieweeId)?.name}</strong>
            <button 
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={handleCancelEdit}
            >
              Cancel Edit
            </button>
          </div>
        )}

        {!editingReview && (
          <div className="form-group">
            <label>Select Team Member to Review *</label>
            {getAvailableMembers().length === 0 ? (
              <p className="empty-message">
                You have reviewed all team members! 
                You can edit your existing reviews above.
              </p>
            ) : (
              <select
                value={selectedReviewee}
                onChange={(e) => setSelectedReviewee(e.target.value)}
                required
                disabled={submitting}
              >
                <option value="">-- Select a team member --</option>
                {getAvailableMembers().map(member => (
                  <option key={member.id} value={member.id}>
                    {member.name}
                  </option>
                ))}
              </select>
            )}
          </div>
        )}

        <div className="rubric-section">
          <h4>Team Work Evaluation ({calculateTotal()}/{MAX_TOTAL_SCORE} points)</h4>
          
          {RUBRIC_CATEGORIES.map(category => (
            <div key={category.id} className="category-section">
              <h5>{category.name} ({category.maxPoints} points)</h5>
              
              <div className="score-options">
                {category.levels.map(level => (
                  <label 
                    key={level.score}
                    className={`score-option ${scores[category.id] === level.score ? 'selected' : ''}`}
                  >
                    <input
                      type="radio"
                      name={category.id}
                      value={level.score}
                      checked={scores[category.id] === level.score}
                      onChange={() => handleScoreChange(category.id, level.score)}
                      disabled={submitting}
                    />
                    <div className="score-label">
                      <strong>{level.label} ({level.score} pts)</strong>
                      <p>{level.description}</p>
                    </div>
                  </label>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="form-group">
          <label>Additional Comments (Optional)</label>
          <textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Provide additional feedback here..."
            rows="4"
            disabled={submitting}
          />
        </div>

        {error && <div className="error-message">{error}</div>}

        <div className="form-actions">
          <button 
            type="submit" 
            className="btn btn-primary"
            disabled={submitting || !allScoresSelected() || (!selectedReviewee && !editingReview) || (getAvailableMembers().length === 0 && !editingReview)}
          >
            {submitting ? (editingReview ? 'Updating...' : 'Submitting...') : 
             editingReview ? `Update Review (${calculateTotal()}/${MAX_TOTAL_SCORE} pts)` :
             `Submit Review (${calculateTotal()}/${MAX_TOTAL_SCORE} pts)`}
          </button>
          
          {editingReview ? (
            <button 
              type="button" 
              className="btn btn-secondary"
              onClick={handleCancelEdit}
              disabled={submitting}
            >
              Cancel Edit
            </button>
          ) : (
            <button 
              type="button" 
              className="btn btn-secondary"
              onClick={resetForm}
              disabled={submitting}
            >
              Reset Form
            </button>
          )}
        </div>
      </form>
    </div>
  );
}

export default PeerReviewForm;


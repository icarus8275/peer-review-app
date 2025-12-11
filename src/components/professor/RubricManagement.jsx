import React, { useState } from 'react';
import { updateCourseRubric } from '../../services/firebaseService';

function RubricManagement({ courseId, initialRubric, onRubricUpdate }) {
  const [rubric, setRubric] = useState(initialRubric || []);
  const [editingCategory, setEditingCategory] = useState(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const handleAddCategory = () => {
    const newCategory = {
      id: `category_${Date.now()}`,
      name: 'New Category',
      maxPoints: 4,
      levels: [
        { score: 4, label: 'Capstone', description: 'Excellent performance' },
        { score: 3, label: 'Milestone', description: 'Good performance' },
        { score: 2, label: 'Milestone', description: 'Adequate performance' },
        { score: 1, label: 'Benchmark', description: 'Basic performance' }
      ]
    };
    setRubric([...rubric, newCategory]);
    setEditingCategory(rubric.length);
  };

  const handleUpdateCategory = (index, field, value) => {
    const updated = [...rubric];
    updated[index] = { ...updated[index], [field]: value };
    setRubric(updated);
  };

  const handleUpdateLevel = (categoryIndex, levelIndex, field, value) => {
    const updated = [...rubric];
    updated[categoryIndex].levels[levelIndex] = {
      ...updated[categoryIndex].levels[levelIndex],
      [field]: value
    };
    setRubric(updated);
  };

  const handleDeleteCategory = (index) => {
    if (!confirm('Are you sure you want to delete this category?')) return;
    const updated = rubric.filter((_, i) => i !== index);
    setRubric(updated);
    setEditingCategory(null);
  };

  const handleSaveRubric = async () => {
    setSaving(true);
    setError('');
    setSuccessMessage('');

    const result = await updateCourseRubric(courseId, rubric);

    if (result.success) {
      setSuccessMessage('Rubric updated successfully!');
      setEditingCategory(null);
      if (onRubricUpdate) {
        onRubricUpdate(rubric);
      }
      setTimeout(() => setSuccessMessage(''), 3000);
    } else {
      setError(result.error || 'Failed to update rubric.');
    }

    setSaving(false);
  };

  const calculateTotalPoints = () => {
    return rubric.reduce((sum, cat) => sum + cat.maxPoints, 0);
  };

  return (
    <div className="rubric-management">
      <div className="section-header">
        <div>
          <h3>Rubric Management</h3>
          <p className="total-points">Total Points: {calculateTotalPoints()}</p>
        </div>
        <div className="header-actions">
          <button 
            className="btn btn-secondary"
            onClick={handleAddCategory}
          >
            + Add Category
          </button>
          <button 
            className="btn btn-primary"
            onClick={handleSaveRubric}
            disabled={saving}
          >
            {saving ? 'Saving...' : 'Save Rubric'}
          </button>
        </div>
      </div>

      {error && <div className="error-message">{error}</div>}
      {successMessage && <div className="success-message">{successMessage}</div>}

      <div className="rubric-categories">
        {rubric.map((category, catIndex) => (
          <div key={category.id} className="rubric-category-card">
            <div className="category-header">
              {editingCategory === catIndex ? (
                <div className="editing-header">
                  <input
                    type="text"
                    value={category.name}
                    onChange={(e) => handleUpdateCategory(catIndex, 'name', e.target.value)}
                    className="category-name-input"
                    placeholder="Category Name"
                  />
                  <input
                    type="number"
                    value={category.maxPoints}
                    onChange={(e) => handleUpdateCategory(catIndex, 'maxPoints', parseInt(e.target.value))}
                    className="max-points-input"
                    min="1"
                    max="10"
                  />
                  <span>points</span>
                </div>
              ) : (
                <div className="display-header">
                  <h4>{category.name}</h4>
                  <span className="points-badge">{category.maxPoints} points</span>
                </div>
              )}
              
              <div className="category-actions">
                {editingCategory === catIndex ? (
                  <button
                    className="btn btn-secondary btn-sm"
                    onClick={() => setEditingCategory(null)}
                  >
                    Done
                  </button>
                ) : (
                  <button
                    className="btn btn-secondary btn-sm"
                    onClick={() => setEditingCategory(catIndex)}
                  >
                    Edit
                  </button>
                )}
                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => handleDeleteCategory(catIndex)}
                >
                  Delete
                </button>
              </div>
            </div>

            {editingCategory === catIndex && (
              <div className="levels-editor">
                <h5>Scoring Levels:</h5>
                {category.levels.map((level, levelIndex) => (
                  <div key={levelIndex} className="level-editor">
                    <div className="level-header">
                      <input
                        type="number"
                        value={level.score}
                        onChange={(e) => handleUpdateLevel(catIndex, levelIndex, 'score', parseInt(e.target.value))}
                        className="score-input"
                        min="0"
                        max={category.maxPoints}
                      />
                      <input
                        type="text"
                        value={level.label}
                        onChange={(e) => handleUpdateLevel(catIndex, levelIndex, 'label', e.target.value)}
                        className="label-input"
                        placeholder="Level label"
                      />
                    </div>
                    <textarea
                      value={level.description}
                      onChange={(e) => handleUpdateLevel(catIndex, levelIndex, 'description', e.target.value)}
                      className="description-input"
                      placeholder="Description"
                      rows="2"
                    />
                  </div>
                ))}
              </div>
            )}

            {editingCategory !== catIndex && (
              <div className="levels-display">
                {category.levels.map((level, idx) => (
                  <div key={idx} className="level-display">
                    <strong>{level.label} ({level.score} pts):</strong>
                    <p>{level.description}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      {rubric.length === 0 && (
        <div className="empty-message">
          <p>No categories defined. Click "Add Category" to create your first rubric category.</p>
        </div>
      )}
    </div>
  );
}

export default RubricManagement;


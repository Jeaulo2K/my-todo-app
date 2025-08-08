import React, { useState } from 'react';

function AddTodoForm({ onAddTodo, categories, onAddCategory }) {
  const [text, setText] = useState('');
  const [priority, setPriority] = useState('medium');
  const [category, setCategory] = useState('Personal');
  const [dueDate, setDueDate] = useState('');
  const [showNewCategoryForm, setShowNewCategoryForm] = useState(false);
  const [newCategory, setNewCategory] = useState('');
  const [error, setError] = useState('');

  // nagpapagana para masend yung handle form submission????
  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!text.trim()) {
      setError('Please enter a TODO item');
      return;
    }

    onAddTodo(text.trim(), priority, category, dueDate || null);
    setText('');
    setDueDate('');
    setError('');
  };
  // function para mag add ng bagong category at mag set
  const handleAddCategory = (e) => {
    e.preventDefault();
    
    if (!newCategory.trim()) {
      return;
    }

    const success = onAddCategory(newCategory);
    if (success) {
      setCategory(newCategory);
      setNewCategory('');
      setShowNewCategoryForm(false);
    }
  };

  const today = new Date().toISOString().split('T')[0];

   // nirerender yung form
  return (
    <div className="add-todo-container">
      <form onSubmit={handleSubmit}>
        <div className="form-row">
          <div className="form-group" style={{ flex: 2 }}>
            <label htmlFor="todo-text">What needs to be done?</label>
            <input
              id="todo-text"
              type="text"
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Enter your TODO..."
              className="todo-input"
              autoFocus
            />
          </div>
          
          
          {/* // mga form group para sa priority at category at due dates */}
          <div className="form-group">
            <label htmlFor="priority-select">Priority</label>
            <select 
              id="priority-select"
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
              className="priority-select"
            >
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="category-select">Category</label>
            <div className="category-input-group">
              <select 
                id="category-select"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="category-select"
              >
                {categories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
              <button
                type="button"
                onClick={() => setShowNewCategoryForm(!showNewCategoryForm)}
                className="add-category-btn"
                title="Add new category"
              >
                +
              </button>
            </div>
          </div>
                {/*  form group para sa due date */}
          <div className="form-group">
            <label htmlFor="due-date">Due Date</label>
            <input 
              id="due-date"
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              min={today}
              className="date-input"
            />
          </div>
                {/* button para sa pag add ng todo stuff */}
          <div className="form-group">
            <button type="submit" className="add-btn">
              Add TODO
            </button>
          </div>
        </div>
                {/* bagong category form */}
        {showNewCategoryForm && (
          <div className="new-category-form">
            <input
              type="text"
              value={newCategory}
              onChange={(e) => setNewCategory(e.target.value)}
              placeholder="New category name..."
              className="new-category-input"
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  handleAddCategory(e);
                } else if (e.key === 'Escape') {
                  setShowNewCategoryForm(false);
                  setNewCategory('');
                }
              }}
              autoFocus
            />
            <button
              type="button"
              onClick={handleAddCategory}
              className="save-category-btn"
            >
              Save
            </button>
            <button
              type="button"
              onClick={() => {
                setShowNewCategoryForm(false);
                setNewCategory('');
              }}
              className="cancel-category-btn"
            >
              Cancel
            </button>
          </div>
        )}

        {error && <div className="error-message">{error}</div>}
      </form>
    </div>
  );
}

export default AddTodoForm;
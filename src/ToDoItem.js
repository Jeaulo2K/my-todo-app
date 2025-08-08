import React, { useState } from 'react';

function TodoItem({ todo, onToggle, onDelete, onEdit, categories }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);
  const [editPriority, setEditPriority] = useState(todo.priority);
  const [editCategory, setEditCategory] = useState(todo.category);
  const [editDueDate, setEditDueDate] = useState(todo.dueDate || '');
  const [error, setError] = useState('');

  // para makuha yung mga due date natutunan ko lang to sa yt btw so di ko kapa
  const getDueDateInfo = (dueDate) => {
    if (!dueDate) return null;
    
    const today = new Date();
    const due = new Date(dueDate);
    const diffTime = due - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays < 0) {
      const overdueDays = Math.abs(diffDays);
      return {
        text: `${overdueDays} day${overdueDays === 1 ? '' : 's'} overdue`,
        className: 'overdue',
        status: 'overdue'
      };
    } else if (diffDays === 0) {
      return {
        text: 'Due today',
        className: 'due-today',
        status: 'today'
      };
    } else if (diffDays === 1) {
      return {
        text: 'Due tomorrow',
        className: 'due-soon',
        status: 'soon'
      };
    } else if (diffDays <= 3) {
      return {
        text: `Due in ${diffDays} days`,
        className: 'due-soon',
        status: 'soon'
      };
    } else if (diffDays <= 7) {
      return {
        text: `Due in ${diffDays} days`,
        className: 'due-future',
        status: 'future'
      };
    } else {
      return {
        text: `Due in ${diffDays} days`,
        className: 'due-future',
        status: 'future'
      };
    }
  };

  // pang kuha ng due date
  const dueDateInfo = getDueDateInfo(todo.dueDate);

  const handleDoubleClick = () => {
    setIsEditing(true);
    setEditText(todo.text);
    setEditPriority(todo.priority);
    setEditCategory(todo.category);
    setEditDueDate(todo.dueDate || '');
    setError('');
  };
  
  // pang handle ng submit hahaha 
  const handleEditSubmit = (e) => {
    e.preventDefault();
    
    // vinavalidate yung inputs
    if (!editText.trim()) {
      setError('TODO cannot be empty');
      return;
    }

    // tinatawag yung edit function kasama yung lahat ng updated fields
    const success = onEdit(todo.id, {
      text: editText,
      priority: editPriority,
      category: editCategory,
      dueDate: editDueDate || null
    });
    
    if (success) {
      setIsEditing(false);
      setError('');
    }
  };

  // pang handle ng cancel ng edits
  const handleEditCancel = () => {
    setIsEditing(false);
    setEditText(todo.text);
    setEditPriority(todo.priority);
    setEditCategory(todo.category);
    setEditDueDate(todo.dueDate || '');
    setError('');
  };

  // para sa mga key events sa edit forms ang key events ay kung ano gagawin nung user 
  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      handleEditSubmit(e);
    } else if (e.key === 'Escape') {
      handleEditCancel();
    }
  };

  //pang blur lang to
  const handleBlur = (e) => {
    setTimeout(() => {
      const activeElement = document.activeElement;
      const editForm = e.target.closest('.edit-form');
      
      if (!editForm?.contains(activeElement)) {
        handleEditCancel();
      }
    }, 150);
  };


  //para sa date inputs to
  const today = new Date().toISOString().split('T')[0];

  if (isEditing) {
    return (
      <li className="todo-item editing">
        <form onSubmit={handleEditSubmit} className="edit-form">
          <input
            type="text"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            onKeyDown={handleKeyDown}
            onBlur={handleBlur}
            autoFocus
            className="edit-input"
          />
          <div className="edit-details">
            <select
              value={editPriority}
              onChange={(e) => setEditPriority(e.target.value)}
              className="edit-priority-select"
            >
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>
            
            <select
              value={editCategory}
              onChange={(e) => setEditCategory(e.target.value)}
              className="edit-category-select"
            >
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
            
            <input
              type="date"
              value={editDueDate}
              onChange={(e) => setEditDueDate(e.target.value)}
              min={today}
              className="edit-date-input"
            />
          </div>
          <div className="edit-buttons">
            <button type="submit" className="save-btn">Save</button>
            <button type="button" onClick={handleEditCancel} className="cancel-btn">
              Cancel
            </button>
          </div>
        </form>
        {error && <div className="error-message">{error}</div>}
      </li>
    );
  }

  // pang render ng mga todo items
  return (
    <li className={`todo-item priority-${todo.priority} ${todo.completed ? 'completed' : ''} ${dueDateInfo?.status || ''}`}>
      <div className="todo-details">
        <div className="todo-main">
          <input
            type="checkbox"
            checked={todo.completed}
            onChange={() => onToggle(todo.id)}
            className="todo-checkbox"
          />
          <span 
            className="todo-text"
            onDoubleClick={handleDoubleClick}
            title="Double-click to edit"
          >
            {todo.text}
          </span>
        </div>
        
        <div className="todo-badges">
          <span className={`priority-badge priority-${todo.priority}`}>
            {todo.priority.toUpperCase()}
          </span>
          <span className="category-badge">
            {todo.category}
          </span>
          {dueDateInfo && (
            <span className={`due-date-info ${dueDateInfo.className}`}>
              {dueDateInfo.text}
            </span>
          )}
        </div>
      </div>
      
      <div className="todo-actions">
        <button
          onClick={handleDoubleClick}
          className="edit-btn"
          title="Edit TODO"
        >
          Edit
        </button>
        <button
          onClick={() => onDelete(todo.id)}
          className="delete-btn"
          title="Delete TODO"
        >
          Delete
        </button>
      </div>
    </li>
  );
}

export default TodoItem;
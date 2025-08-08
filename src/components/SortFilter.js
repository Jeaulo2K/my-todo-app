import React from 'react';


// ETO na mismo yung pang sort ng filter nakalagay naman sa pangalan haha
function SortControls({ sortBy, onSortChange }) {
  return (
    <div className="sort-controls">
      <label>Sort by:</label>
      <select 
        value={sortBy} 
        onChange={(e) => onSortChange(e.target.value)}
        className="sort-select"
      >
        <option value="priority">Priority (High first)</option>
        <option value="dueDate">Due Date (Earliest first)</option>
        <option value="created">Recently Added</option>
      </select>
    </div>
  );
}

export default SortControls;
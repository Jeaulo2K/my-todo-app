import React, { useState } from 'react';

// pang filter ng mga to do items sa categories
function CategoryFilter({ 
  categories, 
  selectedCategory, 
  onCategoryChange, 
  onDeleteCategory 
}) {
  const [showManage, setShowManage] = useState(false);

  return (
    <div className="category-filter">
      <div className="category-tabs">
        <button
          className={`category-btn ${selectedCategory === 'all' ? 'active' : ''}`}
          onClick={() => onCategoryChange('all')}
        >
          All Categories
        </button>
        {categories.map(category => (
          <button
            key={category}
            className={`category-btn ${selectedCategory === category ? 'active' : ''}`}
            onClick={() => onCategoryChange(category)}
          >
            {category}
          </button>
        ))}
        <button
          className="manage-categories-btn"
          onClick={() => setShowManage(!showManage)}
        >
        Manage
        </button>
      </div>

      {showManage && (
        <div className="category-management">
          <h4>Manage Categories</h4>
          <div className="category-list">
            {categories.map(category => (
              <div key={category} className="category-item">
                <span>{category}</span>
                {categories.length > 1 && (
                  <button
                    onClick={() => onDeleteCategory(category)}
                    className="delete-category-btn"
                    title={`Delete ${category} category`}
                  >
                    
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default CategoryFilter;
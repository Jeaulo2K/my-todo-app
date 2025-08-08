import React, { useState, useEffect } from 'react';
import TodoItem from './ToDoItem';
import AddTodoForm from './AddToDoForm';
import './App.css';
import SearchBar from './components/SearchBar';
import FilterTabs from './components/FilterTabs';
import CategoryFilter from './components/CategoryFilter';
import SortControls from './components/SortControls';

function App() {
  // State management
  const [todos, setTodos] = useState([]);
  const [nextId, setNextId] = useState(1);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [sortBy, setSortBy] = useState('priority'); // 'priority', 'dueDate', 'created'
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [categories, setCategories] = useState(['Work', 'Personal', 'Learning', 'Training', 'Gaming']);

  // Effect hooks
  useEffect(() => {
    // Load initial data from localStorage
    const savedTodos = localStorage.getItem('todos');
    const savedNextId = localStorage.getItem('nextId');

    if (savedTodos) {
      setTodos(JSON.parse(savedTodos));
    } else {
      // Sineset neto yung default todos na may new structure
      setTodos([
        { 
          id: 1, 
          text: 'Learn React basics', 
          completed: false,
          priority: 'high',
          category: 'Learning',
          dueDate: '2024-08-15',
          createdAt: new Date().toISOString()
        },
        { 
          id: 2, 
          text: 'Build a TODO app', 
          completed: false,
          priority: 'medium',
          category: 'Projects',
          dueDate: '2024-08-20',
          createdAt: new Date().toISOString()
        },
        { 
          id: 3, 
          text: 'Master React hooks', 
          completed: false,
          priority: 'low',
          category: 'Learning',
          dueDate: null,
          createdAt: new Date().toISOString()
        }
      ]);
      setNextId(4);
    }

    if (savedNextId) {
      setNextId(parseInt(savedNextId));
    }
  }, []);

  useEffect(() => {
    // Tinutuloy yung todos sa localStorage
    if (todos.length > 0) {
      localStorage.setItem('todos', JSON.stringify(todos));
    }
  }, [todos]);

  useEffect(() => {
    // Tinutuloy yung nextId sa localStorage
    localStorage.setItem('nextId', nextId.toString());
  }, [nextId]);

  // mga Todo operations
  const addTodo = (text, priority = 'medium', category = 'Personal', dueDate = null) => {
    const newTodo = {
      id: nextId,
      text,
      completed: false,
      priority,
      category,
      dueDate,
      createdAt: new Date().toISOString()
    };
    setTodos([...todos, newTodo]);
    setNextId(nextId + 1);
  };

  const toggleTodo = (id) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  const deleteTodo = (id) => {
    if(todos.length >= 1) {localStorage.clear();}
    setTodos(todos.filter(todo => todo.id !== id));
  };

const editTodo = (id, updates) => {
  // nag aadd ng safety check para sa updates at updates na .text
  if (!updates || !updates.text || !updates.text.trim()) {
    return false;
  }
  
  setTodos(todos.map(todo =>
    todo.id === id ? { 
      ...todo, 
      ...updates, 
      text: updates.text.trim() 
    } : todo
  ));
  return true;
};

  // nagaadd ng category function
  const addCategory = (newCategory) => {
    if (newCategory.trim() && !categories.includes(newCategory.trim())) {
      setCategories([...categories, newCategory.trim()]);
      return true;
    }
    return false;
  };
  // nagdedelete ng mga categories
  const deleteCategory = (categoryToDelete) => {
    if (categories.length > 1) {
      setCategories(categories.filter(cat => cat !== categoryToDelete));
     
      // naguupdate ng todos na meron sa category had
      setTodos(todos.map(todo => 
        todo.category === categoryToDelete 
          ? { ...todo, category: 'Personal' }
          : todo
      ));
      if (selectedCategory === categoryToDelete) {
        setSelectedCategory('all');
      }
    }
  };

  // kinukuha yung values
  const completedCount = todos.filter(t => t.completed).length;

  //  filter at search logic
  const getFilteredAndSortedTodos = () => {
    let filtered = todos.filter(todo => {
      // search filter
      const matchesSearch = todo.text.toLowerCase().includes(searchTerm.toLowerCase());
      
      // status filter
      const matchesStatus = 
        filterStatus === 'all' || 
        (filterStatus === 'active' && !todo.completed) ||
        (filterStatus === 'completed' && todo.completed);
      
      // category filter
      const matchesCategory = 
        selectedCategory === 'all' || todo.category === selectedCategory;
      
      return matchesSearch && matchesStatus && matchesCategory;
    });

    // sorting (umasa lang ako sa yt di ko alam kung tama o pano to)
    filtered.sort((a, b) => {
      if (sortBy === 'priority') {
        const priorityOrder = { high: 3, medium: 2, low: 1 };
        return (priorityOrder[b.priority] || 0) - (priorityOrder[a.priority] || 0);
      } else if (sortBy === 'dueDate') {
        if (!a.dueDate && !b.dueDate) return 0;
        if (!a.dueDate) return 1;
        if (!b.dueDate) return -1;
        return new Date(a.dueDate) - new Date(b.dueDate);
      } else if (sortBy === 'created') {
        return new Date(b.createdAt || 0) - new Date(a.createdAt || 0);
      }
      return 0;
    });

    return filtered;
  };

  const filteredTodos = getFilteredAndSortedTodos();

  // render
  return (
    <div className="App">
      <header className="App-header">
        <h1>My TODO App</h1>
      </header>
      
      <main>
        <AddTodoForm 
          onAddTodo={addTodo}
          categories={categories}
          onAddCategory={addCategory}
        />
        
        <div className="controls-section">
          <SearchBar 
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
          />

          <div className="filters-row">
            <FilterTabs
              currentFilter={filterStatus}
              onFilterChange={setFilterStatus}
            />
            
            <SortControls
              sortBy={sortBy}
              onSortChange={setSortBy}
            />
          </div>

          <CategoryFilter
            categories={categories}
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
            onDeleteCategory={deleteCategory}
          />
        </div>

        {todos.length === 0 ? (
          <p className="no-todos">No TODOs yet. Add one above!</p>
        ) : (
          <ul className="todo-list">
            {filteredTodos.map(todo => (
              <TodoItem
                key={todo.id}
                todo={todo}
                onToggle={toggleTodo}
                onDelete={deleteTodo}
                onEdit={editTodo}
                categories={categories}
              />
            ))}
          </ul>
        )}
        
        <div className="todo-stats">
          <p>
            Showing: {filteredTodos.length} of {todos.length} | 
            Completed: {completedCount} |
            Overdue: {todos.filter(t => !t.completed && t.dueDate && new Date(t.dueDate) < new Date()).length}
          </p>
        </div>
      </main>
    </div>
  );
}

export default App;
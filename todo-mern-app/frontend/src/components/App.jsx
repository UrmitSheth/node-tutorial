import React, { useState, useEffect } from 'react';
import '../styles/App.css';
import TodoForm from './TodoForm';
import TodoList from './TodoList';
import { todoAPI } from '../api';

export default function App() {
  const [todos, setTodos] = useState([]);
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch todos on component mount
  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    try {
      setLoading(true);
      const response = await todoAPI.getAllTodos();
      setTodos(response.data);
      setError(null);
    } catch (err) {
      setError('Failed to load todos');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddTodo = async (todoData) => {
    try {
      const response = await todoAPI.createTodo(todoData);
      setTodos([response.data, ...todos]);
      setError(null);
    } catch (err) {
      setError('Failed to add todo');
      console.error(err);
    }
  };

  const handleToggleTodo = async (id, completed) => {
    try {
      const response = await todoAPI.updateTodo(id, { completed });
      setTodos(todos.map(t => t._id === id ? response.data : t));
      setError(null);
    } catch (err) {
      setError('Failed to update todo');
      console.error(err);
    }
  };

  const handleDeleteTodo = async (id) => {
    try {
      await todoAPI.deleteTodo(id);
      setTodos(todos.filter(t => t._id !== id));
      setError(null);
    } catch (err) {
      setError('Failed to delete todo');
      console.error(err);
    }
  };

  const handleEditTodo = (todo) => {
    alert(`Edit feature: ${todo.title}`);
    // Can be extended with a modal for full editing
  };

  const activeCount = todos.filter(t => !t.completed).length;
  const completedCount = todos.filter(t => t.completed).length;

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-content">
          <h1>✓ Todo List</h1>
          <p>Stay organized and productive</p>
        </div>
      </header>

      <main className="app-main">
        <div className="container">
          {error && <div className="error-message">{error}</div>}

          <TodoForm onAddTodo={handleAddTodo} />

          <div className="stats">
            <div className="stat">
              <span className="stat-label">Total</span>
              <span className="stat-value">{todos.length}</span>
            </div>
            <div className="stat">
              <span className="stat-label">Active</span>
              <span className="stat-value">{activeCount}</span>
            </div>
            <div className="stat">
              <span className="stat-label">Completed</span>
              <span className="stat-value">{completedCount}</span>
            </div>
          </div>

          <div className="filters">
            <button
              onClick={() => setFilter('all')}
              className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
            >
              All
            </button>
            <button
              onClick={() => setFilter('active')}
              className={`filter-btn ${filter === 'active' ? 'active' : ''}`}
            >
              Active
            </button>
            <button
              onClick={() => setFilter('completed')}
              className={`filter-btn ${filter === 'completed' ? 'active' : ''}`}
            >
              Completed
            </button>
            <button
              onClick={fetchTodos}
              className="filter-btn refresh"
            >
              Refresh
            </button>
          </div>

          {loading ? (
            <div className="loading">Loading todos...</div>
          ) : (
            <TodoList
              todos={todos}
              onToggle={handleToggleTodo}
              onDelete={handleDeleteTodo}
              onEdit={handleEditTodo}
              filter={filter}
            />
          )}
        </div>
      </main>

      <footer className="app-footer">
        <p>MERN Stack Todo Application</p>
      </footer>
    </div>
  );
}

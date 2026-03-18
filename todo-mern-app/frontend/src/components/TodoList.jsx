import React, { useState, useEffect } from 'react';
import '../styles/TodoList.css';
import TodoItem from './TodoItem';

export default function TodoList({ todos, onToggle, onDelete, onEdit, filter }) {
  const [filteredTodos, setFilteredTodos] = useState(todos);

  useEffect(() => {
    let filtered = todos;
    if (filter === 'completed') {
      filtered = todos.filter(t => t.completed);
    } else if (filter === 'active') {
      filtered = todos.filter(t => !t.completed);
    }
    setFilteredTodos(filtered);
  }, [todos, filter]);

  if (todos.length === 0) {
    return <div className="empty-state">No todos yet. Create one to get started!</div>;
  }

  if (filteredTodos.length === 0) {
    return <div className="empty-state">No todos match your filter.</div>;
  }

  return (
    <div className="todo-list">
      {filteredTodos.map((todo) => (
        <TodoItem
          key={todo._id}
          todo={todo}
          onToggle={onToggle}
          onDelete={onDelete}
          onEdit={onEdit}
        />
      ))}
    </div>
  );
}

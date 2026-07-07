/* ==================== File Path: src/App.jsx ==================== */
import React, { useState } from 'react';
import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';

function App() {
  const [todos, setTodos] = useState([
    { id: 1, text: "Explore Event modules in Node.js", completed: true },
    { id: 2, text: "Build a single page app in React", completed: false },
    { id: 3, text: "Verify local database connection using JDBC", completed: false }
  ]);

  // Task Creation logic
  const addTodo = (text) => {
    const newTodo = {
      id: Date.now(), // Generates a unique timestamp ID
      text: text,
      completed: false
    };
    setTodos([...todos, newTodo]);
  };

  // Task state inversion logic (complete / incomplete)
  const toggleComplete = (id) => {
    setTodos(
        todos.map(todo =>
            todo.id === id ? { ...todo, completed: !todo.completed } : todo
        )
    );
  };

  // Task removal logic
  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  return (
      <div className="container my-5">
        <div className="row">
          <div className="col-md-6 mx-auto">
            <div className="card p-4 shadow-sm bg-white">
              <h3 className="text-center mb-4 text-primary fw-bold">My Task Tracker (Todo)</h3>

              <TodoForm addTodo={addTodo} />

              <TodoList
                  todos={todos}
                  toggleComplete={toggleComplete}
                  deleteTodo={deleteTodo}
              />

              <div className="card-footer bg-white border-0 text-center mt-3 text-muted">
                <small>Completed: {todos.filter(t => t.completed).length} / Total: {todos.length}</small>
              </div>
            </div>
          </div>
        </div>
      </div>
  );
}

export default App;
/* ==================== File Path: src/components/TodoItem.jsx ==================== */
import React from 'react';

function TodoItem({ todo, toggleComplete, deleteTodo }) {
    return (
        <div className="list-group-item d-flex justify-content-between align-items-center py-3 my-1 border rounded bg-white">
            <div className="d-flex align-items-center flex-grow-1">
                <input
                    type="checkbox"
                    className="form-check-input me-3"
                    checked={todo.completed}
                    onChange={() => toggleComplete(todo.id)}
                    style={{ width: '20px', height: '20px', cursor: 'pointer' }}
                />
                <span
                    style={{
                        textDecoration: todo.completed ? 'line-through' : 'none',
                        color: todo.completed ? '#6c757d' : '#212529',
                        fontSize: '1.1rem'
                    }}
                >
          {todo.text}
        </span>
            </div>
            <button
                className="btn btn-outline-danger btn-sm"
                onClick={() => deleteTodo(todo.id)}
            >
                Remove
            </button>
        </div>
    );
}

export default TodoItem;
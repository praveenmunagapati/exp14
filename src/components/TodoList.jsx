/* ==================== File Path: src/components/TodoList.jsx ==================== */
import React from 'react';
import TodoItem from './TodoItem';

function TodoList({ todos, toggleComplete, deleteTodo }) {
    if (todos.length === 0) {
        return (
            <div className="text-center text-muted my-4">
                <p className="fs-5">No tasks remaining. Keep it up!</p>
            </div>
        );
    }

    return (
        <div className="list-group">
            {todos.map(todo => (
                <TodoItem
                    key={todo.id}
                    todo={todo}
                    toggleComplete={toggleComplete}
                    deleteTodo={deleteTodo}
                />
            ))}
        </div>
    );
}

export default TodoList;
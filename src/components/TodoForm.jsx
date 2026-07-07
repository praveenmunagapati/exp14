/* ==================== File Path: src/components/TodoForm.jsx ==================== */
import React, { useState } from 'react';

function TodoForm({ addTodo }) {
    const [value, setValue] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!value.trim()) return;
        addTodo(value); // Execute parent state addition trigger
        setValue(''); // Clear input box
    };

    return (
        <form onSubmit={handleSubmit} className="input-group mb-4">
            <input
                type="text"
                className="form-control"
                placeholder="Add a new task..."
                value={value}
                onChange={(e) => setValue(e.target.value)}
            />
            <button type="submit" className="btn btn-primary px-4">Add Task</button>
        </form>
    );
}

export default TodoForm;
import React, { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";

function Todo() {

    const [todos, setTodos] = useState([]);
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [editId, setEditId] = useState(null);

    const API = "http://localhost:5000/api/todos";

    // GET - Fetch Todos
    const getTodos = async () => {
        try {
            const response = await axios.get(API);
            setTodos(response.data);
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        getTodos();
    }, []);

    // POST and PUT - Add or Update Todo
    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!title.trim()) return;

        try {
            if (editId) {
                await axios.put(`${API}/${editId}`, {
                    title,
                    description
                });
                setEditId(null);
            } else {
                await axios.post(API, {
                    title,
                    description
                });
            }

            setTitle("");
            setDescription("");
            getTodos();

        } catch (error) {
            console.log(error);
        }
    };

    // DELETE - Remove Todo
    const handleDelete = async (id) => {
        try {
            await axios.delete(`${API}/${id}`);
            getTodos();
        } catch (error) {
            console.log(error);
        }
    };

    // EDIT - Load Todo into Input
    const handleEdit = (todo) => {
        setTitle(todo.title);
        setDescription(todo.description || "");
        setEditId(todo._id);
    };

    // COMPLETE - Change Status
    const handleComplete = async (id) => {
        try {
            await axios.put(`${API}/complete/${id}`);
            getTodos();
        } catch (error) {
            console.log(error);
        }
    };

    const completed = todos.filter(
        (todo) => todo.completed
    ).length;

    const pending = todos.length - completed;

    return (
        <div className="page">

            <div className="todo-container">

                <div className="header">
                    <div>
                        <h1>My Tasks</h1>
                        <p>Stay organized. Get things done.</p>
                    </div>
                    <span className="header-icon">✓</span>
                </div>

                {/* Statistics */}
                <div className="stats">

                    <div className="stat-card">
                        <h2>{todos.length}</h2>
                        <p>Total Tasks</p>
                    </div>

                    <div className="stat-card">
                        <h2 className="green">{completed}</h2>
                        <p>Completed</p>
                    </div>

                    <div className="stat-card">
                        <h2 className="yellow">{pending}</h2>
                        <p>Pending</p>
                    </div>

                </div>

                {/* Add Task */}
                <form onSubmit={handleSubmit}>

                    <h3>
                        {editId ? "Update Task" : "Add a New Task"}
                    </h3>

                    <input
                        type="text"
                        placeholder="Enter task title..."
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                    />

                    <textarea
                        placeholder="Enter task description..."
                        value={description}
                        onChange={(e) =>
                            setDescription(e.target.value)
                        }
                    />

                    <button type="submit" className="add-btn">
                        {editId ? "Update Task" : "+ Add Task"}
                    </button>

                </form>

                {/* Task List */}
                <div className="task-section">

                    <div className="task-heading">
                        <h3>My Task List</h3>
                        <span>{todos.length} Tasks</span>
                    </div>

                    {todos.length === 0 ? (
                        <div className="empty">
                            <h3>No tasks yet!</h3>
                            <p>Add your first task to get started.</p>
                        </div>
                    ) : (

                        todos.map((todo) => (

                            <div className="task-card" key={todo._id}>

                                <input
                                    type="checkbox"
                                    checked={todo.completed}
                                    onChange={() =>
                                        handleComplete(todo._id)
                                    }
                                />

                                <div className="task-content">

                                    <h4 className={
                                        todo.completed ? "done" : ""
                                    }>
                                        {todo.title}
                                    </h4>

                                    <p>{todo.description}</p>

                                    <small>
                                        {todo.completed
                                            ? "Completed"
                                            : "Pending"}
                                    </small>

                                </div>

                                <div className="actions">

                                    <button
                                        className="edit-btn"
                                        onClick={() => handleEdit(todo)}
                                        type="button"
                                    >
                                        Edit
                                    </button>

                                    <button
                                        className="delete-btn"
                                        onClick={() =>
                                            handleDelete(todo._id)
                                        }
                                        type="button"
                                    >
                                        Delete
                                    </button>

                                </div>

                            </div>

                        ))

                    )}

                </div>

            </div>

        </div>
    );
}

export default Todo;
import { useState, useEffect } from 'react';
import './TaskList.css';

export default function TaskList() {
    const [todos, setTodos] = useState([]);
    const [loading, setLoading] = useState(true);
    
    // States managing inline editing mode
    const [editingId, setEditingId] = useState(null);
    const [editTitle, setEditTitle] = useState("");
    const [editDescription, setEditDescription] = useState("");

    // State to store selected task IDs for bulk delete
    const [selectedIds, setSelectedIds] = useState([]);

    // Fetch tasks automatically on initial component render
    useEffect(() => {
        fetchTasks();
    }, []);

    // GET Request to fetch all tasks from the backend database
    const fetchTasks = async () => {
        try {
            const response = await fetch('http://localhost:5000/api/todos');
            const result = await response.json();

            if (result.success) {
                setTodos(result.data); 
            } else {
                console.error("Dashboard engine failed parsing dataset:", result.error);
            }
        } catch (error) {
            console.error("Network communication pipeline offline:", error.message);
        } finally {
            setLoading(false); 
        }
    };

    // --- Checkbox Selection Handlers ---

    // Toggle individual task selection
    const handleSelectTask = (id) => {
        setSelectedIds((prev) =>
            prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
        );
    };

    // Toggle Select All tasks
    const handleSelectAll = () => {
        if (selectedIds.length === todos.length) {
            setSelectedIds([]); // Unselect all
        } else {
            const allIds = todos.map((todo) => todo._id || todo.id);
            setSelectedIds(allIds); // Select all
        }
    };

    // --- Bulk Delete Function ---
    const handleBulkDelete = async () => {
        if (selectedIds.length === 0) return;

        if (window.confirm(`Are you sure you want to delete ${selectedIds.length} selected task(s)?`)) {
            try {
                // If backend supports bulk delete API, call it directly.
                // Otherwise, delete selected tasks in parallel:
                const deleteRequests = selectedIds.map((id) =>
                    fetch(`http://localhost:5000/api/todos/${id}`, { method: 'DELETE' })
                );

                await Promise.all(deleteRequests);

                setSelectedIds([]); // Clear selection
                await fetchTasks(); // Refresh list
            } catch (error) {
                console.error("Bulk delete error:", error.message);
            }
        }
    };

    // Activates edit mode for a specific task row
    const startEdit = (todo) => {
        const id = todo._id || todo.id;
        setEditingId(id);
        setEditTitle(todo.title || "");
        setEditDescription(todo.description || "");
    };

    // Cancels editing state
    const cancelEdit = () => {
        setEditingId(null);
        setEditTitle("");
        setEditDescription("");
    };

    // PUT Request to submit updated details
    const handleUpdateTask = async (id) => {
        if (!editTitle.trim()) {
            alert("Title cannot be empty!");
            return;
        }

        try {
            const response = await fetch(`http://localhost:5000/api/todos/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    title: editTitle,
                    description: editDescription
                })
            });
            const result = await response.json();

            if (result.success) {
                setEditingId(null);
                await fetchTasks();
            } else {
                alert("Server error during update: " + result.message);
            }
        } catch (error) {
            console.error("Network interface communication failure:", error.message);
        }
    };

    // DELETE Request to remove single item
    const handleDeleteTask = async (todoItem) => {
        const id = todoItem._id || todoItem.id;

        if (!id) {
            alert("Error: Unique ID missing!");
            return;
        }

        if (window.confirm("Are you sure you want to delete this task?")) {
            try {
                const response = await fetch(`http://localhost:5000/api/todos/${id}`, {
                    method: 'DELETE'
                });
                const result = await response.json();

                if (result.success) {
                    // Remove from selected list if present
                    setSelectedIds((prev) => prev.filter((itemId) => itemId !== id));
                    await fetchTasks(); 
                } else {
                    alert("Server error: " + result.message);
                }
            } catch (error) {
                console.error("Network error:", error.message);
            }
        }
    };

    if (loading) {
        return <div className="status-msg">Loading dashboard grid structures...</div>;
    }

    return (
        <div className="table-wrapper">
            <div className="table-header-title" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h2>To Do List</h2>
                
                {/* Bulk Delete Button - visible only when items are selected */}
                {selectedIds.length > 0 && (
                    <button className="delete-btn bulk-delete-btn" onClick={handleBulkDelete}>
                        Delete Selected ({selectedIds.length})
                    </button>
                )}
            </div>
            
            {todos.length === 0 ? (
                <p className="empty-msg">No tasks found. Please add a new task item above.</p>
            ) : (
                <div className="responsive-table-container">
                    <table className="modern-todo-table">
                        <thead>
                            <tr>
                                {/* Select All Checkbox Header */}
                                <th style={{ width: '5%', textAlign: 'center' }}>
                                    <input 
                                        type="checkbox" 
                                        onChange={handleSelectAll}
                                        checked={todos.length > 0 && selectedIds.length === todos.length}
                                    />
                                </th>
                                <th style={{ width: '10%' }}>S.No</th>
                                <th style={{ width: '25%' }}>Title</th>
                                <th style={{ width: '35%' }}>Description</th>
                                <th style={{ width: '25%', textAlign: 'center' }}>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {todos.map((todo, index) => {
                                const id = todo._id || todo.id;
                                const isEditing = editingId === id;
                                const isSelected = selectedIds.includes(id);

                                return (
                                    <tr key={id || index} className={isSelected ? 'selected-row' : ''}>
                                        {/* Row Checkbox */}
                                        <td style={{ textAlign: 'center' }}>
                                            <input 
                                                type="checkbox" 
                                                checked={isSelected}
                                                onChange={() => handleSelectTask(id)}
                                            />
                                        </td>

                                        <td className="serial-num">{index + 1}</td>
                                        
                                        {/* Dynamic Title Cell */}
                                        <td className="task-title-cell">
                                            {isEditing ? (
                                                <input 
                                                    type="text" 
                                                    className="edit-input"
                                                    value={editTitle} 
                                                    onChange={(e) => setEditTitle(e.target.value)} 
                                                />
                                            ) : (
                                                todo.title
                                            )}
                                        </td>
                                        
                                        {/* Dynamic Description Cell */}
                                        <td className="task-desc-cell">
                                            {isEditing ? (
                                                <input 
                                                    type="text" 
                                                    className="edit-input"
                                                    value={editDescription} 
                                                    onChange={(e) => setEditDescription(e.target.value)} 
                                                />
                                            ) : (
                                                todo.description || "—"
                                            )}
                                        </td>
                                        
                                        {/* Action Buttons */}
                                        <td style={{ textAlign: 'center' }}>
                                            {isEditing ? (
                                                <div className="btn-group">
                                                    <button className="save-btn" onClick={() => handleUpdateTask(id)}>Save</button>
                                                    <button className="cancel-btn" onClick={cancelEdit}>Cancel</button>
                                                </div>
                                            ) : (
                                                <div className="btn-group">
                                                    <button className="edit-btn" onClick={() => startEdit(todo)}>Edit</button>
                                                    <button className="delete-btn" onClick={() => handleDeleteTask(todo)}>Delete</button>
                                                </div>
                                            )}
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}
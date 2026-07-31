
import { useState } from 'react'; 
import './AddTask.css';

export default function AddTask() {
    // Initializing object keys explicitly prevents state mutations bugs
    const [taskData, setTaskData] = useState({ title: '', description: '' });

    const handleAddTask = async () => {
         console.log("Sending data payload:", taskData);
         
         try {
             let result = await fetch('http://localhost:5000/api/todos', {
                 method: 'POST',
                 body: JSON.stringify(taskData),
                 headers: {
                    'Content-Type': 'application/json' // Exact casing match rule
                 }
             });

             result = await result.json();

             if (result.success) {
                 console.log("Success message response:", result.message);
                 
                 // Resets state fields automatically clears UI elements inputs
                // setTaskData({ title: '', description: '' });
             } else {
                 console.error("Backend structure error catch:", result.message);
             }
         } catch (error) {
             console.error("Network communication pipeline down:", error.message);
         }
    };

    return (
        <div className="container">
            <h1>Add New Task</h1>
        
            <label htmlFor="titleInput">Title</label>
            <input 
                id="titleInput"
                type="text" 
                name="title" 
                value={taskData.title} // Strict structural link mapping
                placeholder="Enter task title" 
                onChange={(event) => setTaskData({ ...taskData, title: event.target.value })}
            />

            <label htmlFor="descInput">Description</label>
            <textarea   
                id="descInput"
                rows={4}      
                name="description" 
                value={taskData.description} // Strict structural link mapping
                placeholder="Enter task description" 
                onChange={(event) => setTaskData({ ...taskData, description: event.target.value })}
            ></textarea>

            <button onClick={handleAddTask} className="submit">
                Add new task
            </button>
        </div>
    );   
}

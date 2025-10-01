import axios from 'axios';
import { useEffect, useState } from 'react';

function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingTask, setEditingTask] = useState(null);
  
  const [formData, setFormData] = useState({
    name: '',
    deadline: '',
    category: 'Work'
  });

  useEffect(() => {
    loadTasks();
  }, []);

  const loadTasks = async () => {
    try {
      setLoading(true);
      const response = await axios.get('/api/tasks');
      // Sort tasks by deadline (earliest first)
      const sortedTasks = response.data.sort((a, b) => new Date(a.deadline) - new Date(b.deadline));
      setTasks(sortedTasks);
    } catch (error) {
      alert('Error loading tasks!');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  // Check if a task is overdue
  const isOverdue = (deadline) => {
    const today = new Date();
    const taskDeadline = new Date(deadline);
    today.setHours(0, 0, 0, 0);
    taskDeadline.setHours(0, 0, 0, 0);
    return taskDeadline < today;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Basic validation
    if (!formData.name || !formData.deadline) {
      alert('Please fill in all fields!');
      return;
    }

    try {
      if (editingTask) {
        // Update existing task
        await axios.put(`/api/tasks/${editingTask.id}`, formData);
        alert('Task updated!');
      } else {
        // Create new task
        await axios.post('/api/tasks', formData);
        alert('Task created!');
      }
      
      // Reset form and reload tasks
      setFormData({ name: '', deadline: '', category: 'Work' });
      setEditingTask(null);
      loadTasks();
    } catch (error) {
      alert('Error saving task!');
      console.error(error);
    }
  };

  // Start editing a task
  const startEdit = (task) => {
    setEditingTask(task);
    setFormData({
      name: task.name,
      deadline: task.deadline,
      category: task.category
    });
  };

  // Cancel editing
  const cancelEdit = () => {
    setEditingTask(null);
    setFormData({ name: '', deadline: '', category: 'Work' });
  };

  // Delete a task
  const deleteTask = async (id) => {
    if (confirm('Are you sure you want to delete this task?')) {
      try {
        await axios.delete(`/api/tasks/${id}`);
        alert('Task deleted!');
        loadTasks();
      } catch (error) {
        alert('Error deleting task!');
        console.error(error);
      }
    }
  };

  return (
    <div className="app">
      <h1>Task Manager</h1>
      
      {/* Task Form */}
      <div className="form-card">
        <h2>{editingTask ? 'Edit Task' : 'Add New Task'}</h2>
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Task Name:</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              placeholder="Enter task name..."
              required
            />
          </div>
          
          <div className="form-group">
            <label>Deadline:</label>
            <input
              type="date"
              name="deadline"
              value={formData.deadline}
              onChange={handleInputChange}
              required
            />
          </div>
          
          <div className="form-group">
            <label>Category:</label>
            <select
              name="category"
              value={formData.category}
              onChange={handleInputChange}
            >
              <option value="Work">Work</option>
              <option value="Personal">Personal</option>
              <option value="Shopping">Shopping</option>
              <option value="Other">Other</option>
            </select>
          </div>
          
          <div className="form-actions">
            <button type="submit" className="btn-primary">
              {editingTask ? 'Update Task' : 'Add Task'}
            </button>
            {editingTask && (
              <button type="button" onClick={cancelEdit} className="btn-cancel">
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      {/* Tasks List */}
      <div className="tasks-card">
        <h2>Your Tasks ({tasks.length})</h2>
        
        {loading ? (
          <div className="loading">Loading tasks...</div>
        ) : tasks.length === 0 ? (
          <div className="no-tasks">
            <p>No tasks yet. Add your first task above!</p>
          </div>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Task Name</th>
                <th>Deadline</th>
                <th>Category</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {tasks.map(task => (
                <tr key={task.id} className={isOverdue(task.deadline) ? 'overdue-task' : ''}>
                  <td>{task.name}</td>
                  <td>{task.deadline}</td>
                  <td>{task.category}</td>
                  <td>
                    <button 
                      onClick={() => startEdit(task)} 
                      className="btn-edit"
                    >
                      Edit
                    </button>
                    <button 
                      onClick={() => deleteTask(task.id)} 
                      className="btn-delete"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default App;

import { use, useEffect, useState } from 'react'
import './App.css';
import { ToastContainer, toast } from "react-toastify";



import axios from 'axios';

const API = "http://localhost:8080/api/tasks";

function App() {
  const [tasks, setTasks] = useState([]);
  const [form, setForm] = useState({
    title: '',
    description: '',
  });

  const [editId, setEditId] = useState(null);

  const fetchTasks = async () => {
    try {
      const response = await axios.get(API);
      setTasks(response.data);
    } catch (error) {
      console.error('Error fetching tasks:', error);
    }
  }

  useEffect(() => {
    fetchTasks();
  }, []);


    const handleSubmit = async () => {
    if (!form.title) {
      toast.error("Title is required!");
      return;
    }

    if (editId) {
      await axios.put(`${API}/${editId}`, form);
      toast.success("Task updated ✅");
      setEditId(null);
    } else {
      await axios.post(API, form);
      toast.success("Task added 🎉");
    }

    setForm({ title: "", description: "" });
    fetchTasks();
  };

  const handleDelete = async (id) => {
    await axios.delete(`${API}/${id}`);
    toast.success("Task deleted 🗑️");
    fetchTasks();
  };

  const handleEdit = (task) => {
    setForm({ title: task.title, description: task.description });
    setEditId(task._id);
  };

  const markComplete = async (id) => {
    await axios.patch(`${API}/${id}/complete`);
    toast.success("Task completed 🎯");
    fetchTasks();
  };


  return (
    <>
  <div className="container">
      <ToastContainer position="top-right" autoClose={2000} />

      <div className="card">
        <h1>✨ Task Manager</h1>

        {/* FORM */}
        <div className="form">
          <input
            placeholder="Task Title"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
          />

          <textarea
            placeholder="Task Description"
            value={form.description}
            onChange={(e) =>
              setForm({ ...form, description: e.target.value })
            }
          />

          <button onClick={handleSubmit}>
            {editId ? "Update Task" : "Add Task"}
          </button>
        </div>

        {/* TASK LIST */}
        <div className="task-list">
          {tasks.length === 0 && <p>No tasks available</p>}

          {tasks.map((task) => (
            <div key={task._id} className="task-card">
              <div className="task-header">
                <h2>{task.title}</h2>
                <span className={task.status}>
                  {task.status}
                </span>
              </div>

              <p>{task.description}</p>

              <div className="buttons">
                <button className="edit" onClick={() => handleEdit(task)}>
                  Edit
                </button>

                <button
                  className="delete"
                  onClick={() => handleDelete(task._id)}
                >
                  Delete
                </button>

                <button
                  className="complete"
                  onClick={() => markComplete(task._id)}
                >
                  Complete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  
    </>
  )
}

export default App

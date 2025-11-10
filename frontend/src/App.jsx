import React, { useEffect, useState } from 'react'
import axios from 'axios'
import './App.css'

const API = "http://localhost:3000"

function App() {
  const [tasks, setTasks] = useState([]);
  const [form, setForm] = useState({
    task: "",
    priority: "",
    status: "",
    id: "",
  });

async function GetData() {
  try {
    const res = await axios.get(`${API}/get-task`);
    setTasks(res.data || []);
  } catch (err) {
    console.error("GetData error:",err);
    alert("Failed to fetch tasks.");
  }
} 

async function AddTask(e) {
  e.preventDefault();
  try {
    const {task,priority,status} = form;
    await axios.post(`${API}/post-task, {task,priority,status}`);   
    setForm({task: "", priority: "", status: ""});
    await GetData();
    alert("User added");
  } catch (err) {
    console.error("AddTask error:",err);
    alert("Failed to add task");
  }
}

async function UpdateTask(e) {
  e.preventDefault();
  try{
    const {id, task, priority, status} = form;
    if (!id) return alert("PLease provide id to update");
    await axios.put(`${API}/put-task/${id}, {task, priority, status}`);
    setForm({ task: "", priority: "", status: ""});
    await GetData();
    alert("User updated");
  } catch (err) {
    console.error("UpdateTask error:",err);
    alert("Failed to update task");
  }
}

async function DeleteTask(id) {
  try {
    if (!window.confirm("Delete this task?")) return;
    await axios.delete(`${API}/delete-task/${id}`);
    await GetData();
    alert("Task deleted");
  } catch (err) {
    console.error("DeleteTask:",err);
    alert("Failed to delete task");
  }
}

useEffect(() => {
  GetData();
}, []);

return (
  <div className='app'>
    <h1>Frontend</h1>

    <form className='form' onSubmit={AddTask}>
      <h3>Add Task</h3>
      <input placeholder='Task' value={form.task} 
      onChange={(e) => setForm((f) => ({ ...f, task: e.target.value}))}
      />
      <input placeholder='Priority' value={form.priority}
      onChange={(e) => setForm((f) => ({ ...f, priority: e.target.value}))}
      />
      <input placeholder='Status' value={form.status}
      onChange={(e) => setForm((f) => ({ ...f, status: e.target.value}))}
      />
      <button type='submit'>Add</button>
    </form>

    <form className='form' onSubmit={UpdateTask}>
      <h3>Update Task</h3>
      <input placeholder='New Task' value={form.task} 
      onChange={(e) => setForm((f) => ({ ...f, task: e.target.value}))}
      />
      <input placeholder='New Priority' value={form.priority}
      onChange={(e) => setForm((f) => ({ ...f, priority: e.target.value}))}
      />
      <input placeholder='New Status' value={form.status}
      onChange={(e) => setForm((f) => ({ ...f, status: e.target.value}))}
      />
      <button type='submit'>Update</button>
    </form>

    <section className='list'>
      <h3>All Tasks</h3>
      {tasks.length === 0 ? (
        <p>No Tasks</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Task</th>
              <th>Priority</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {tasks.map((u) => (
              <tr key={u.id}>
                <td>{u.id}</td>
                <td>{u.task}</td>
                <td>{u.priority}</td>
                <td>{u.status}</td>
                <td>
                  <button onClick={() =>
                    setForm({
                      id: String(u.id),
                      task: u.task,
                      priority: u.priority,
                      status: "",
                    })
                  } >Edit</button>
                  <button onClick={() => DeleteTask(u.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  </div>
);
}

export default App;
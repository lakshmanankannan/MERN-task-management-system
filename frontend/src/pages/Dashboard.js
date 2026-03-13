import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";

function Dashboard() {

  const token = localStorage.getItem("token");

  let userRole = "";
  let userName = "";

  if (token) {
    const decoded = jwtDecode(token);
    userRole = decoded.role;
    userName = decoded.name;
  }
  const navigate = useNavigate();

  // STATE VARIABLES
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [editId, setEditId] = useState(null);


  // GET ALL TASKS
  const getTasks = async () => {

    const res = await axios.get(
      "http://localhost:5000/api/tasks",
      { headers: { Authorization: `Bearer ${token}` } }
    );

    setTasks(res.data);
  };


  // RUN WHEN PAGE LOADS
  useEffect(() => {
    getTasks();
  }, [getTasks]);


  // CREATE OR UPDATE TASK
  const handleSubmit = async (e) => {
    e.preventDefault();

    // UPDATE TASK
    if (editId) {

      await axios.put(
        `http://localhost:5000/api/tasks/${editId}`,
        { title, description },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setEditId(null);

    }

    // CREATE TASK
    else {

      await axios.post(
        "http://localhost:5000/api/tasks",
        { title, description },
        { headers: { Authorization: `Bearer ${token}` } }
      );

    }

    setTitle("");
    setDescription("");

    getTasks();
  };


  // DELETE TASK
  const deleteTask = async (id) => {

    await axios.delete(
      `http://localhost:5000/api/tasks/${id}`,
      { headers: { Authorization: `Bearer ${token}` } }
    );

    getTasks();

  };


  // EDIT TASK
  const editTask = (task) => {

    setTitle(task.title);
    setDescription(task.description);
    setEditId(task._id);

  };


  // LOGOUT
  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };


  return (

    <div className="container">


      <h2>Hi {userName}, Welcome to Task Management</h2>

      {userRole === "admin" ? (
        <p>You can see all your team's tasks here.</p>
      ) : (
        <p>You can view your tasks here.</p>
      )}

      <button className="logout" onClick={logout}>Logout</button>


      <h3>{editId ? "Update Task" : "Create Task"}</h3>

      <form onSubmit={handleSubmit}>

        <input
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <button
          className={editId ? "update-btn" : "create-btn"}
          type="submit"
        >
          {editId ? "Update Task" : "Create Task"}
        </button>

      </form>


      <h3>Tasks</h3>

      {tasks.map((task) => (

        <div className="task-card" key={task._id}>

          <h4>{task.title}</h4>

          <p>{task.description}</p>

          <button className="edit-btn" onClick={() => editTask(task)}>
            Edit
          </button>

          <button className="delete-btn" onClick={() => deleteTask(task._id)}>
            Delete
          </button>

        </div>

      ))}

    </div>

  );

}


export default Dashboard;

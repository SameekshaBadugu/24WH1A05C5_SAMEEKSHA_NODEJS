import { useEffect, useState } from "react";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import "./App.css";
function App() {
  const [todos, setTodos] = useState([]);
  const [filter, setFilter] = useState("all");
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("todos"));
    if (saved) setTodos(saved);
  }, []);
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);
  const addTodo = (text) => {
    if (!text.trim()) return;
    setTodos([
      ...todos,
      { id: Date.now(), text, completed: false, isEditing: false },
    ]);
  };
  const deleteTodo = (id) => {
    setTodos(todos.filter((t) => t.id !== id));
  };
  const toggleTodo = (id) => {
    setTodos(
      todos.map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t
      )
    );
  };
  const editTodo = (id, newText) => {
    setTodos(
      todos.map((t) =>
        t.id === id ? { ...t, text: newText, isEditing: false } : t
      )
    );
  };
  const toggleEdit = (id) => {
    setTodos(
      todos.map((t) =>
        t.id === id ? { ...t, isEditing: !t.isEditing } : t
      )
    );
  };
  const filteredTodos = todos.filter((t) => {
    if (filter === "active") return !t.completed;
    if (filter === "completed") return t.completed;
    return true;
  });
  return (
    <div className="app-container">
      {/* HEADER */}
      <div className="header">
        <div className="title-section">
          <h1>TODO APPLICATION</h1>
          <p>Manage your daily tasks</p>
        </div>
        <div className="student-badge">
          <span>24WH1A05C5_SAMEEKSHA</span>
        </div>
      </div>
      <TodoForm addTodo={addTodo} />
      {/* FILTER BUTTONS */}
      <div className="filters">
        <button
          onClick={() => setFilter("all")}
          style={{
            background: filter === "all" ? "#2563eb" : "",
            color: filter === "all" ? "white" : ""
          }}
        >
          All
        </button>
        <button
          onClick={() => setFilter("active")}
          style={{
            background: filter === "active" ? "#2563eb" : "",
            color: filter === "active" ? "white" : ""
          }}
        >
          Active
        </button>
        <button
          onClick={() => setFilter("completed")}
          style={{
            background: filter === "completed" ? "#2563eb" : "",
            color: filter === "completed" ? "white" : ""
          }}
        >
          Completed
        </button>
      </div>
      {/* TODO LIST */}
      <TodoList
        todos={filteredTodos}
        toggleTodo={toggleTodo}
        deleteTodo={deleteTodo}
        editTodo={editTodo}
        toggleEdit={toggleEdit}
      />
      {filteredTodos.length === 0 && (
        <div className="empty">No tasks added yet</div>
      )}
    </div>
  );
}
export default App;
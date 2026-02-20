'use client';

import React, { useState, useEffect } from 'react';

// Định nghĩa kiểu dữ liệu cho Task
interface Task {
  id: number;
  title: string;
  desc: string;
  completed: boolean;
}

export default function TodoApp() {
  // --- STATE MANAGEMENT ---
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [currentEditId, setCurrentEditId] = useState<number | null>(null);
  const [showPassword, setShowPassword] = useState(false);

  // Các state cho form nhập liệu
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [editTitle, setEditTitle] = useState('');
  const [editDesc, setEditDesc] = useState('');

  // --- LOGIC XỬ LÝ ---

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoggedIn(true);
  };

  const addTask = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && newTaskTitle.trim() !== "") {
      const newTask: Task = {
        id: Date.now(),
        title: newTaskTitle,
        desc: "",
        completed: false
      };
      setTasks([...tasks, newTask]);
      setNewTaskTitle('');
    }
  };

  const toggleTaskStatus = (id: number) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const selectTask = (task: Task) => {
    setCurrentEditId(task.id);
    setEditTitle(task.title);
    setEditDesc(task.desc);
  };

  const saveChanges = () => {
    if (currentEditId) {
      setTasks(tasks.map(t =>
        t.id === currentEditId ? { ...t, title: editTitle, desc: editDesc } : t
      ));
      alert("Đã lưu thay đổi!");
    }
  };

  const deleteTask = () => {
    if (currentEditId && confirm("Bạn muốn xóa việc này?")) {
      setTasks(tasks.filter(t => t.id !== currentEditId));
      setCurrentEditId(null);
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setTasks([]);
    setCurrentEditId(null);
  };

  // --- GIAO DIỆN ĐĂNG NHẬP ---
  if (!isLoggedIn) {
    return (
      <div className="login-container">
        <div className="banner">
          <div className="name"><h1>TO DO LIST</h1></div>
        </div>
        <div className="form-section">
          <div className="form-wrapper">
            <h2>Sign in</h2>
            <form onSubmit={handleSignIn}>
              <div className="input-group">
                <input type="email" placeholder="name@gmail.com" required />
              </div>
              <div className="input-group password-group" style={{ position: 'relative' }}>
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="********"
                  required
                />
                <span
                  className="view-password"
                  onClick={() => setShowPassword(!showPassword)}
                  style={{ cursor: 'pointer', position: 'absolute', right: '10px', top: '10px' }}
                >
                  {showPassword ? '🙈' : '👁'}
                </span>
              </div>
              <button type="submit" className="btn-main">Sign in</button>
            </form>
          </div>
        </div>
      </div>
    );
  }

  // --- GIAO DIỆN DASHBOARD ---
  const currentTask = tasks.find(t => t.id === currentEditId);

  return (
    <div className="dashboard-container">
      <aside className="sidebar">
        <h2>Menu</h2>
        <nav className="nav-section">
          <ul>
            <li className="active">Today <span className="count">{tasks.length}</span></li>
          </ul>
        </nav>
        <button onClick={handleLogout} className="btn-logout">Sign out</button>
      </aside>

      <main className="main-content">
        <div className="main-header">
          <h1>Today</h1>
          <span className="task-badge">{tasks.length}</span>
        </div>
        <div className="add-task-box">
          <input
            type="text"
            placeholder="+ Add New Task"
            value={newTaskTitle}
            onChange={(e) => setNewTaskTitle(e.target.value)}
            onKeyDown={addTask}
          />
        </div>
        <div className="task-items">
          {tasks.map(task => (
            <div
              key={task.id}
              className={`task-card ${currentEditId === task.id ? 'active-task' : ''}`}
              onClick={() => selectTask(task)}
            >
              <input
                type="checkbox"
                checked={task.completed}
                onChange={() => toggleTaskStatus(task.id)}
                onClick={(e) => e.stopPropagation()}
              />
              <span className={task.completed ? 'completed-text' : ''}>{task.title}</span>
            </div>
          ))}
        </div>
      </main>

      <aside className="detail-panel">
        <h3>Task Details</h3>
        {currentEditId ? (
          <div id="detail-form">
            <input
              type="text"
              className="edit-field"
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
            />
            <textarea
              className="edit-field"
              value={editDesc}
              onChange={(e) => setEditDesc(e.target.value)}
            ></textarea>
            <div className="detail-actions">
              <button onClick={deleteTask} className="btn-delete">Delete Task</button>
              <button onClick={saveChanges} className="btn-save">Save changes</button>
            </div>
          </div>
        ) : (
          <p>Select a task to see details</p>
        )}
      </aside>
    </div>
  );
}
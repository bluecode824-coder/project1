import React, { useState, useEffect } from 'react';
import './index.css';

import Dashboard from './components/Dashboard';
import TaskBoard from './components/TaskBoard';
import FocusTimer from './components/FocusTimer';
import AICoach from './components/AICoach';
import Notes from './components/Notes';
import Habits from './components/Habits';
import Auth from './components/Auth';
import Analytics from './components/Analytics';

function App() {
  const [user, setUser] = useState(null);
  const [activeTab, setActiveTab] = useState('dashboard');
  
  // Lifted State
  const [tasks, setTasks] = useState([]);
  const [focusTime, setFocusTime] = useState(0); // in minutes
  const [activeTaskId, setActiveTaskId] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem('mindspace_token');
    const name  = localStorage.getItem('mindspace_name');
    if (token) setUser({ token, name: name || '' });
  }, []);

  const handleLogin = (data) => {
    if (data.name) localStorage.setItem('mindspace_name', data.name);
    setUser(data);
  };

  const handleLogout = () => {
    localStorage.removeItem('mindspace_token');
    localStorage.removeItem('mindspace_name');
    setUser(null);
  };

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const response = await fetch('http://127.0.0.1:5001/api/tasks');
        const data = await response.json();
        setTasks(data);
      } catch (err) {
        console.error("Failed to fetch tasks", err);
      }
    };
    fetchTasks();
  }, []);

  if (!user) {
    return <Auth onLogin={handleLogin} />;
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard': return <Dashboard tasks={tasks} focusTime={focusTime} setActiveTab={setActiveTab} userName={user?.name || ''} />;
      case 'tasks': return <TaskBoard tasks={tasks} setTasks={setTasks} activeTaskId={activeTaskId} setActiveTaskId={setActiveTaskId} setActiveTab={setActiveTab} />;
      case 'timer': return <FocusTimer focusTime={focusTime} setFocusTime={setFocusTime} activeTaskId={activeTaskId} tasks={tasks} setTasks={setTasks} />;
      case 'ai': return <AICoach />;
      case 'notes': return <Notes />;
      case 'habits': return <Habits />;
      case 'analytics': return <Analytics tasks={tasks} focusTime={focusTime} />;
      default: return <Dashboard tasks={tasks} focusTime={focusTime} setActiveTab={setActiveTab} userName={user?.name || ''} />;
    }
  };

  return (
    <div className="app-container">
      {/* Sidebar Navigation */}
      <aside className="sidebar">
        <div>
          <h1 className="sidebar-logo">MindSpace AI</h1>
          <p style={{ fontSize: '0.85rem', marginTop: '4px' }}>Productivity Dashboard</p>
        </div>
        
        <nav className="nav-links">
          <div 
            className={`nav-item ${activeTab === 'dashboard' ? 'active' : ''}`}
            onClick={() => setActiveTab('dashboard')}
          >
            📊 Dashboard
          </div>
          <div 
            className={`nav-item ${activeTab === 'tasks' ? 'active' : ''}`}
            onClick={() => setActiveTab('tasks')}
          >
            ✅ Tasks
          </div>
          <div 
            className={`nav-item ${activeTab === 'timer' ? 'active' : ''}`}
            onClick={() => setActiveTab('timer')}
          >
            ⏱️ Focus Timer
          </div>
          <div 
            className={`nav-item ${activeTab === 'ai' ? 'active' : ''}`}
            onClick={() => setActiveTab('ai')}
          >
            🧠 AI Coach
          </div>
          <div 
            className={`nav-item ${activeTab === 'notes' ? 'active' : ''}`}
            onClick={() => setActiveTab('notes')}
          >
            📝 Notes
          </div>
          <div 
            className={`nav-item ${activeTab === 'habits' ? 'active' : ''}`}
            onClick={() => setActiveTab('habits')}
          >
            🌱 Habits
          </div>
          <div 
            className={`nav-item ${activeTab === 'analytics' ? 'active' : ''}`}
            onClick={() => setActiveTab('analytics')}
          >
            📈 Analytics
          </div>
        </nav>
        
        <div style={{ padding: '24px', marginTop: 'auto', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
          <button onClick={handleLogout} className="btn" style={{ width: '100%', background: 'rgba(239, 68, 68, 0.2)', color: 'var(--danger)', border: '1px solid var(--danger)' }}>
            Logout 🚪
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="main-content">
        {renderContent()}
      </main>
    </div>
  );
}

export default App;

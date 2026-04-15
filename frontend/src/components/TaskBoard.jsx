import React, { useState } from 'react';

const TaskBoard = ({ tasks, setTasks, activeTaskId, setActiveTaskId, setActiveTab }) => {
  const [newTask, setNewTask] = useState('');
  const [difficulty, setDifficulty] = useState('medium');
  const [dueDate, setDueDate] = useState(''); // INTERVIEW EXPLANATION: Added state to track the due date from the form
  const [filter, setFilter] = useState('all');
  const [isBreakingDown, setIsBreakingDown] = useState(null);

  const handleBreakDown = async (task) => {
    setIsBreakingDown(task._id);
    try {
      const response = await fetch('http://127.0.0.1:5001/api/ai/breakdown', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ taskTitle: task.title })
      });
      const data = await response.json();
      if (data.subtasks) {
        const subTasksCreated = [];
        for (const stip of data.subtasks) {
          const res = await fetch('http://127.0.0.1:5001/api/tasks', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              title: `↳ ${stip.substring(0, 90)}`,
              priority: 'medium',
              difficulty: 'easy',
              status: 'todo'
            })
          });
          const createdTask = await res.json();
          subTasksCreated.push(createdTask);
        }
        setTasks(prev => [...subTasksCreated, ...prev]);
      }
    } catch(e) {
      console.error('Failed to break down task', e);
    } finally {
      setIsBreakingDown(null);
    }
  };

  const startPomodoro = (id) => {
    if (setActiveTaskId && setActiveTab) {
      setActiveTaskId(id);
      setActiveTab('timer');
    }
  };

  const handleAddTask = async (e) => {
    e.preventDefault();
    if (!newTask.trim()) return;
    
    const taskData = {
      title: newTask,
      priority: 'medium',
      difficulty: difficulty,
      status: 'todo',
      dueDate: dueDate ? dueDate : undefined // INTERVIEW EXPLANATION: Only pass dueDate if user selected one
    };
    
    try {
      const response = await fetch('http://127.0.0.1:5001/api/tasks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(taskData)
      });
      const data = await response.json();
      setTasks([data, ...tasks]);
      setNewTask('');
      setDifficulty('medium');
      setDueDate('');

    } catch (err) {
      console.error(err);
    }
  };

  const toggleTaskStatus = async (id) => {
    const taskToToggle = tasks.find(t => t._id === id);
    if (!taskToToggle) return;
    
    const newStatus = taskToToggle.status === 'done' ? 'todo' : 'done';
    try {
      const response = await fetch(`http://127.0.0.1:5001/api/tasks/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus })
      });
      const data = await response.json();
      setTasks(tasks.map(task => task._id === id ? data : task));
    } catch (err) {
      console.error(err);
    }
  };

  const deleteTask = async (id) => {
    try {
      await fetch(`http://127.0.0.1:5001/api/tasks/${id}`, {
        method: 'DELETE'
      });
      setTasks(tasks.filter(task => task._id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  const filteredTasks = tasks.filter(task => {
    if (filter === 'all') return true;
    return task.status === filter;
  });

  return (
    <div className="animate-fade-in">
      <header style={{ marginBottom: '24px' }}>
        <h2>Task Management ✅</h2>
        <p>Organize your day, your way. Check items off as you complete them.</p>
        
        <div style={{ display: 'flex', gap: '8px', marginTop: '16px' }}>
          <button 
            className={`btn`}
            style={{ padding: '6px 16px', color: 'white', border: 'none', cursor: 'pointer', background: filter === 'all' ? 'var(--primary)' : 'rgba(255,255,255,0.1)' }}
            onClick={() => setFilter('all')}
          >All</button>
          <button 
            className={`btn`}
            style={{ padding: '6px 16px', color: 'white', border: 'none', cursor: 'pointer', background: filter === 'todo' ? 'var(--primary)' : 'rgba(255,255,255,0.1)' }}
            onClick={() => setFilter('todo')}
          >To Do</button>
          <button 
            className={`btn`}
            style={{ padding: '6px 16px', color: 'white', border: 'none', cursor: 'pointer', background: filter === 'done' ? 'var(--primary)' : 'rgba(255,255,255,0.1)' }}
            onClick={() => setFilter('done')}
          >Done</button>
        </div>
      </header>
      
      <div className="glass-panel" style={{ marginBottom: '32px', display: 'flex', alignItems: 'center', gap: '16px' }}>
        <form onSubmit={handleAddTask} style={{ flex: 1, display: 'flex', gap: '16px' }}>
          <input 
            type="text" 
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
            placeholder="What needs to be done?"
            style={{ 
              flex: 1, 
              padding: '16px 20px', 
              borderRadius: '8px',
              border: '2px solid rgba(255,255,255,0.1)',
              background: 'rgba(0,0,0,0.3)',
              color: 'white',
              fontSize: '1.1rem',
              outline: 'none',
              transition: 'all 0.3s ease'
            }}
            onFocus={(e) => e.target.style.borderColor = 'var(--primary)'}
            onBlur={(e) => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
          />
          <select 
            value={difficulty} 
            onChange={(e) => setDifficulty(e.target.value)}
            style={{
              padding: '0 16px', borderRadius: '8px', border: '2px solid rgba(255,255,255,0.1)',
              background: 'rgba(0,0,0,0.3)', color: 'white', fontSize: '1rem', outline: 'none'
            }}
          >
            <option value="easy">Easy 🟢</option>
            <option value="medium">Medium 🟡</option>
            <option value="hard">Hard 🔴</option>
          </select>
          {/* INTERVIEW EXPLANATION: Native HTML5 date picker for selecting due dates */}
          <input 
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
            style={{
              padding: '0 16px', borderRadius: '8px', border: '2px solid rgba(255,255,255,0.1)',
              background: 'rgba(0,0,0,0.3)', color: 'white', fontSize: '1rem', outline: 'none',
              fontFamily: 'inherit'
            }}
          />
          <button type="submit" className="btn btn-primary" style={{ padding: '0 32px', fontSize: '1.1rem' }}>
            Add +
          </button>
        </form>
      </div>

      <div className="task-list">
        {filteredTasks.map(task => (
          <div key={task._id} className="task-item" style={{ opacity: task.status === 'done' ? 0.6 : 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flex: 1 }}>
              <input 
                type="checkbox" 
                checked={task.status === 'done'} 
                onChange={() => toggleTaskStatus(task._id)}
                style={{ 
                  width: '24px', 
                  height: '24px', 
                  cursor: 'pointer',
                  accentColor: 'var(--success)'
                }}
              />
              <span 
                className="task-title" 
                style={{ 
                  fontSize: '1.1rem',
                  textDecoration: task.status === 'done' ? 'line-through' : 'none', 
                  color: task.status === 'done' ? 'var(--text-muted)' : 'white' 
                }}
              >
                {task.title}
              </span>
            </div>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              {/* INTERVIEW EXPLANATION: Overdue checking logic. Compares task dueDate with today's date */}
              {task.dueDate && (
                <span className={`badge`} style={{ 
                  background: (new Date(task.dueDate) < new Date().setHours(0,0,0,0) && task.status !== 'done') ? 'rgba(239, 68, 68, 0.2)' : 'rgba(255,255,255,0.1)',
                  color: (new Date(task.dueDate) < new Date().setHours(0,0,0,0) && task.status !== 'done') ? 'var(--danger)' : 'white'
                }}>
                  📅 {new Date(task.dueDate).toLocaleDateString()}
                  {(new Date(task.dueDate) < new Date().setHours(0,0,0,0) && task.status !== 'done') && ' (OVERDUE)'}
                </span>
              )}
              <span className={`badge`} style={{ 
                background: task.difficulty === 'hard' ? 'rgba(239, 68, 68, 0.2)' : task.difficulty === 'easy' ? 'rgba(34, 197, 94, 0.2)' : 'rgba(245, 158, 11, 0.2)',
                color: task.difficulty === 'hard' ? 'var(--danger)' : task.difficulty === 'easy' ? 'var(--success)' : '#fbbf24'
              }}>
                {task.difficulty || 'medium'}
              </span>
              {(task.timeSpent > 0) && (
                <span className="badge" style={{ background: 'rgba(99, 102, 241, 0.2)', color: 'var(--primary)' }}>
                  ⌛ {task.timeSpent}m
                </span>
              )}
              {task.status !== 'done' && !task.title.startsWith('↳') && (
                <button 
                  className="btn"
                  onClick={() => handleBreakDown(task)}
                  disabled={isBreakingDown === task._id}
                  style={{ background: 'transparent', border: '1px solid var(--primary)', color: 'var(--primary)', padding: '4px 8px', fontSize: '0.85rem', cursor: isBreakingDown === task._id ? 'not-allowed' : 'pointer' }}
                  title="Break down with AI"
                >
                  {isBreakingDown === task._id ? '⏳' : '✨ Split'}
                </button>
              )}
              <button 
                className="btn btn-primary"
                onClick={() => startPomodoro(task._id)}
                style={{ padding: '4px 8px', fontSize: '0.85rem' }}
                title="Start Focus Timer"
              >
                ⏱️
              </button>
              <button 
                onClick={() => deleteTask(task._id)}
                style={{
                  background: 'transparent', border: 'none', color: 'var(--danger)',
                  cursor: 'pointer', fontSize: '1.2rem', opacity: 0.7, padding: '4px'
                }}
                title="Delete task"
              >
                ✕
              </button>
            </div>
          </div>
        ))}
        {filteredTasks.length === 0 && (
          <div style={{ textAlign: 'center', padding: '40px', color: 'var(--text-muted)' }}>
            <p style={{ fontSize: '1.2rem', marginBottom: '8px' }}>No tasks found.</p>
            <p>You're all caught up! Add a new task above.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default TaskBoard;

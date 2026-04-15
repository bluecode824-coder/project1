import React, { useState, useEffect } from 'react';

const FocusTimer = ({ focusTime, setFocusTime, activeTaskId, tasks, setTasks }) => {
  const [timeLeft, setTimeLeft] = useState(25 * 60); // 25 minutes
  const [isActive, setIsActive] = useState(false);
  const [mode, setMode] = useState('focus'); // focus, shortBreak, longBreak

  useEffect(() => {
    let interval = null;
    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(time => time - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      setIsActive(false);
      // Play sound or notification here
    }
    return () => clearInterval(interval);
  }, [isActive, timeLeft]);

  // Log focus time every minute
  useEffect(() => {
    if (isActive && mode === 'focus' && timeLeft > 0 && timeLeft % 60 === 0 && timeLeft !== 25 * 60) {
       if (setFocusTime) setFocusTime(prev => prev + 1);
       if (activeTaskId && tasks && setTasks) {
          const activeTask = tasks.find(t => t._id === activeTaskId);
          if (activeTask) {
             const updatedTime = (activeTask.timeSpent || 0) + 1;
             fetch(`http://127.0.0.1:5001/api/tasks/${activeTaskId}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ timeSpent: updatedTime })
             }).catch(err => console.error("Failed to log time", err));
             setTasks(tasks.map(t => t._id === activeTaskId ? { ...t, timeSpent: updatedTime } : t));
          }
       }
    }
  }, [timeLeft, isActive, mode, activeTaskId, tasks, setFocusTime, setTasks]);

  const toggleTimer = () => setIsActive(!isActive);

  const switchMode = (newMode) => {
    setMode(newMode);
    setIsActive(false);
    if (newMode === 'focus') setTimeLeft(25 * 60);
    if (newMode === 'shortBreak') setTimeLeft(5 * 60);
    if (newMode === 'longBreak') setTimeLeft(15 * 60);
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="animate-fade-in" style={{ textAlign: 'center' }}>
      <header style={{ marginBottom: '32px' }}>
        <h2>Focus Timer ⏱️</h2>
        <p>Boost your productivity with Pomodoro sessions.</p>
      </header>

      <div className="glass-panel" style={{ maxWidth: '400px', margin: '0 auto', padding: '40px' }}>
        {activeTaskId && tasks && (
          <div style={{ marginBottom: '24px', padding: '12px', background: 'rgba(99, 102, 241, 0.1)', border: '1px solid var(--primary)', borderRadius: '8px' }}>
            <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>🎯 Focusing on:</span>
            <div style={{ fontWeight: '600', color: 'white', marginTop: '4px' }}>
              {tasks.find(t => t._id === activeTaskId)?.title || "Unknown Task"}
            </div>
          </div>
        )}

        <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', marginBottom: '32px' }}>
          <button 
            className={`btn ${mode === 'focus' ? 'btn-primary' : ''}`}
            onClick={() => switchMode('focus')}
            style={{ padding: '8px 12px', fontSize: '0.9rem', background: mode !== 'focus' ? 'transparent' : '' }}
          >
            Pomodoro
          </button>
          <button 
            className={`btn ${mode === 'shortBreak' ? 'btn-primary' : ''}`}
            onClick={() => switchMode('shortBreak')}
            style={{ padding: '8px 12px', fontSize: '0.9rem', background: mode !== 'shortBreak' ? 'transparent' : '' }}
          >
            Short Break
          </button>
        </div>

        <div style={{ fontSize: '5rem', fontWeight: '800', fontFamily: 'monospace', letterSpacing: '4px', textShadow: '0 0 20px var(--primary-glow)', marginBottom: '32px' }}>
          {formatTime(timeLeft)}
        </div>

        <button 
          className="btn btn-primary" 
          onClick={toggleTimer}
          style={{ width: '100%', fontSize: '1.2rem', padding: '16px' }}
        >
          {isActive ? 'PAUSE' : 'START'}
        </button>
      </div>
    </div>
  );
};

export default FocusTimer;

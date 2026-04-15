import React, { useState, useEffect } from 'react';


const Dashboard = ({ tasks, focusTime, setActiveTab, userName }) => {
  const completedTasks = tasks.filter(t => t.status === 'done').length;
  const totalTasks = tasks.length;
  const completionRate = totalTasks === 0 ? 0 : Math.round((completedTasks / totalTasks) * 100);

  const quotes = [
    { text: "The secret of getting ahead is getting started.", author: "Mark Twain" },
    { text: "It always seems impossible until it's done.", author: "Nelson Mandela" },
    { text: "Good things happen to those who hustle.", author: "Anaïs Nin" },
    { text: "Don't watch the clock; do what it does. Keep going.", author: "Sam Levenson" },
    { text: "Success is not final, failure is not fatal.", author: "Winston Churchill" },
    { text: "Do what you can, with what you have, where you are.", author: "Theodore Roosevelt" }
  ];

  const [quoteOfTheDay, setQuoteOfTheDay] = useState(quotes[0]);

  useEffect(() => {
    // Pick a random quote on mount
    setQuoteOfTheDay(quotes[Math.floor(Math.random() * quotes.length)]);
  }, []);



  return (
    <div className="animate-fade-in">
      <header style={{ marginBottom: '32px' }}>
        <h2>Welcome back, {userName ? userName : 'there'} 👋</h2>
        <p>Here is your productivity overview for today.</p>
      </header>
      
      <div className="dashboard-grid">
        <div className="glass-panel stat-card" style={{ position: 'relative', overflow: 'hidden' }}>
          <p>Tasks Completed</p>
          <div className="stat-value text-accent">{completedTasks} / {totalTasks}</div>
          <p style={{ fontSize: '0.85rem', zIndex: 1 }}>
            {completionRate === 100 ? 'All caught up! 🎉' : `${completionRate}% Completion Rate`}
          </p>
          {/* Progress Bar Background */}
          <div style={{
            position: 'absolute', bottom: 0, left: 0, height: '4px',
            background: 'var(--accent)', width: `${completionRate}%`,
            transition: 'width 1s ease'
          }}></div>
        </div>
        
        <div className="glass-panel stat-card">
          <p>Focus Time</p>
          <div className="stat-value text-primary">{Math.floor(focusTime / 60)}h {focusTime % 60}m</div>
          <p style={{ fontSize: '0.85rem' }}>Time spent in Pomodoro</p>
        </div>
        
        <div className="glass-panel stat-card">
          <p>AI Insights</p>
          <div className="stat-value text-secondary">Ready</div>
          <p style={{ fontSize: '0.85rem' }}>Ask your coach for advice</p>
          <button 
             className="btn" 
             style={{ background: 'rgba(255,255,255,0.1)', color: 'white', marginTop: '12px', padding: '6px 12px', fontSize: '0.8rem' }}
             onClick={() => setActiveTab('ai')}
          >
            Chat Now
          </button>
        </div>
      </div>
      
      <div className="dashboard-grid" style={{ marginTop: '32px' }}>
        <div className="glass-panel" style={{ flex: 1 }}>
          <h3>Recent Tasks</h3>
          <div className="task-list" style={{ marginTop: '16px' }}>
            {tasks.slice(0, 3).map(task => (
              <div key={task._id} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '8px 0', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                <div style={{ 
                  width: '12px', height: '12px', borderRadius: '50%',
                  background: task.status === 'done' ? 'var(--success)' : 'var(--panel-border)'
                }}></div>
                <span style={{ 
                  textDecoration: task.status === 'done' ? 'line-through' : 'none', 
                  color: task.status === 'done' ? 'var(--text-muted)' : 'white' 
                }}>
                  {task.title}
                </span>
              </div>
            ))}
          </div>
          <button 
             className="btn" 
             style={{ width: '100%', marginTop: '16px', border: '1px solid var(--primary)', background: 'transparent', color: 'var(--primary)' }}
             onClick={() => setActiveTab('tasks')}
          >
            Manage All Tasks
          </button>
        </div>

        <div className="glass-panel" style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center' }}>
          <h3>Daily Motivation</h3>
          <p style={{ fontSize: '1.2rem', fontStyle: 'italic', color: 'var(--text-muted)', margin: '24px 0' }}>
            "{quoteOfTheDay.text}"
          </p>
          <span style={{ color: 'var(--primary)' }}>- {quoteOfTheDay.author}</span>
        </div>
      </div>


    </div>
  );
};

export default Dashboard;

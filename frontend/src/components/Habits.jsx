import React, { useState, useEffect } from 'react';

const Habits = () => {
  const [habits, setHabits] = useState([
    { id: 1, title: 'Read 20 pages', done: false },
    { id: 2, title: 'Workout 30 mins', done: false },
    { id: 3, title: 'Drink 2L water', done: false },
    { id: 4, title: 'Meditate 10 mins', done: false },
    { id: 5, title: 'No screen time before bed', done: false }
  ]);

  useEffect(() => {
    const saved = localStorage.getItem('mindspace_habits');
    const lastDate = localStorage.getItem('mindspace_habits_date');
    const today = new Date().toDateString();
    
    if (saved && lastDate === today) {
      setHabits(JSON.parse(saved));
    } else {
      localStorage.setItem('mindspace_habits_date', today);
    }
  }, []);

  const toggleHabit = (id) => {
    const updated = habits.map(h => h.id === id ? { ...h, done: !h.done } : h);
    setHabits(updated);
    localStorage.setItem('mindspace_habits', JSON.stringify(updated));
  };

  return (
    <div className="animate-fade-in">
      <header style={{ marginBottom: '24px' }}>
        <h2>Daily Habits 🌱</h2>
        <p>Build consistency. Check these off every single day.</p>
      </header>
      
      <div className="glass-panel">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {habits.map(habit => (
            <div 
              key={habit.id} 
              className="task-item" 
              style={{ 
                cursor: 'pointer',
                background: habit.done ? 'rgba(34, 197, 94, 0.1)' : 'rgba(0,0,0,0.2)',
                border: habit.done ? '1px solid var(--success)' : '1px solid rgba(255,255,255,0.05)',
                transition: 'all 0.3s ease'
              }}
              onClick={() => toggleHabit(habit.id)}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <div style={{ 
                  width: '28px', height: '28px', borderRadius: '50%',
                  display: 'flex', justifyContent: 'center', alignItems: 'center',
                  background: habit.done ? 'var(--success)' : 'transparent',
                  border: habit.done ? 'none' : '2px solid rgba(255,255,255,0.2)'
                }}>
                  {habit.done && <span style={{ color: 'white', fontSize: '14px' }}>✓</span>}
                </div>
                <span style={{ 
                  fontSize: '1.2rem',
                  color: habit.done ? 'var(--success)' : 'white',
                  textDecoration: habit.done ? 'line-through' : 'none'
                }}>{habit.title}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Habits;

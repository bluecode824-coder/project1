import React, { useMemo } from 'react';
import {
  PieChart, Pie, Cell, Tooltip as RechartsTooltip, Legend,
  BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer
} from 'recharts';
import './Analytics.css'; // Let's also create this CSS file to ensure it aligns nicely with the aesthetic.

const Analytics = ({ tasks, focusTime }) => {
  // Use useMemo to prevent recalculating on every re-render
  
  // STATS FORMULATION
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(t => t.status === 'done').length;
  const inProgressTasks = tasks.filter(t => t.status === 'in-progress').length;
  
  // PIE CHART DATA (Status Distribution)
  const statusData = useMemo(() => {
    const counts = { todo: 0, 'in-progress': 0, done: 0 };
    tasks.forEach(task => {
      if (counts[task.status] !== undefined) {
        counts[task.status]++;
      }
    });

    return [
      { name: 'To Do', value: counts['todo'] },
      { name: 'In Progress', value: counts['in-progress'] },
      { name: 'Done', value: counts['done'] },
    ];
  }, [tasks]);

  const COLORS = ['rgba(255, 255, 255, 0.5)', 'var(--primary)', 'var(--success)'];

  // BAR CHART DATA (Difficulty Distribution)
  const difficultyData = useMemo(() => {
    const counts = { easy: 0, medium: 0, hard: 0 };
    tasks.forEach(task => {
      // the schema default is 'medium'
      const diff = task.difficulty || 'medium';
      if (counts[diff] !== undefined) {
        counts[diff]++;
      }
    });

    return [
      { name: 'Easy', count: counts['easy'] },
      { name: 'Medium', count: counts['medium'] },
      { name: 'Hard', count: counts['hard'] },
    ];
  }, [tasks]);

  return (
    <div className="analytics-container fade-in">
      <header className="board-header">
        <h2>Yield Insights 📈</h2>
        <p>Analyze your productivity and take control of your time.</p>
      </header>

      {/* METRIC CARDS */}
      <div className="stats-grid">
        <div className="stat-card glass-panel">
          <h3>Total Tasks</h3>
          <div className="stat-value">{totalTasks}</div>
        </div>
        <div className="stat-card glass-panel">
          <h3>Completed</h3>
          <div className="stat-value" style={{ color: 'var(--success)' }}>{completedTasks}</div>
        </div>
        <div className="stat-card glass-panel">
          <h3>In Progress</h3>
          <div className="stat-value" style={{ color: 'var(--primary)' }}>{inProgressTasks}</div>
        </div>
        <div className="stat-card glass-panel">
          <h3>Focus Minutes</h3>
          <div className="stat-value" style={{ color: '#F59E0B' }}>{focusTime}</div>
        </div>
      </div>

      <div className="charts-grid">
        {/* PIE CHART */}
        <div className="chart-wrapper glass-panel">
          <h3>Task Status Distribution</h3>
          <div style={{ width: '100%', height: 300 }}>
            {totalTasks > 0 ? (
              <ResponsiveContainer>
                <PieChart>
                  <Pie
                    data={statusData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={90}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {statusData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <RechartsTooltip contentStyle={{ backgroundColor: 'rgba(15, 23, 42, 0.9)', border: 'none', borderRadius: '8px', color: '#fff' }} />
                  <Legend verticalAlign="bottom" height={36}/>
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="empty-chart">Add some tasks to see distribution!</div>
            )}
          </div>
        </div>

        {/* BAR CHART */}
        <div className="chart-wrapper glass-panel">
          <h3>Tasks by Difficulty</h3>
          <div style={{ width: '100%', height: 300 }}>
            {totalTasks > 0 ? (
               <ResponsiveContainer>
                <BarChart data={difficultyData} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" vertical={false} />
                  <XAxis dataKey="name" stroke="rgba(255,255,255,0.5)" />
                  <YAxis stroke="rgba(255,255,255,0.5)" allowDecimals={false} />
                  <RechartsTooltip cursor={{fill: 'rgba(255,255,255,0.05)'}} contentStyle={{ backgroundColor: 'rgba(15, 23, 42, 0.9)', border: 'none', borderRadius: '8px', color: '#fff' }} />
                  <Bar dataKey="count" fill="var(--secondary)" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="empty-chart">Add some tasks to see difficulty data!</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;

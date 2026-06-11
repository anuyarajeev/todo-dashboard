import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../api/axiosInstance';
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import './Dashboard.css';

const COLORS = { pending: '#818cf8', 'in-progress': '#38bdf8', done: '#4ade80' };

export default function Dashboard() {
  const { user } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/tasks').then(({ data }) => {
      setTasks(data);
      setLoading(false);
    });
  }, []);

  const total = tasks.length;
  const done = tasks.filter((t) => t.status === 'done').length;
  const pending = tasks.filter((t) => t.status === 'pending').length;
  const inProgress = tasks.filter((t) => t.status === 'in-progress').length;

  const chartData = [
    { name: 'Pending', value: pending },
    { name: 'In Progress', value: inProgress },
    { name: 'Done', value: done },
  ].filter((d) => d.value > 0);

  if (loading) return <div className="page-loading">Loading…</div>;

  return (
    <div className="dashboard-page">
      <div className="dashboard-header">
        <h1 className="dashboard-title">Dashboard</h1>
        <p className="dashboard-sub">Welcome back, <strong>{user?.name}</strong> 👋</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon" style={{ background: '#1e1b4b' }}>📋</div>
          <div>
            <p className="stat-label">Total Tasks</p>
            <p className="stat-value">{total}</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon" style={{ background: '#052e16' }}>✅</div>
          <div>
            <p className="stat-label">Completed</p>
            <p className="stat-value" style={{ color: '#4ade80' }}>{done}</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon" style={{ background: '#0c0a09' }}>⏳</div>
          <div>
            <p className="stat-label">Pending</p>
            <p className="stat-value" style={{ color: '#818cf8' }}>{pending}</p>
          </div>
        </div>
      </div>

      {chartData.length > 0 ? (
        <div className="chart-card">
          <h2 className="chart-title">Task Overview</h2>
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie data={chartData} cx="50%" cy="50%" outerRadius={100} dataKey="value" label={({ name, value }) => `${name}: ${value}`}>
                {chartData.map((entry) => (
                  <Cell key={entry.name} fill={COLORS[entry.name.toLowerCase().replace(' ', '-')] || '#7c3aed'} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ background: '#1a1a2e', border: '1px solid #2a2a4a', borderRadius: '8px', color: '#e2e8f0' }} />
              <Legend wrapperStyle={{ color: '#94a3b8' }} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      ) : (
        <div className="chart-card empty-chart">
          <p>No tasks yet. <a href="/tasks/new">Create your first task →</a></p>
        </div>
      )}
    </div>
  );
}

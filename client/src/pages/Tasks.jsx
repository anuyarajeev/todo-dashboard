import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api/axiosInstance';
import TaskCard from '../components/TaskCard';
import './Tasks.css';

const FILTERS = ['all', 'pending', 'in-progress', 'done'];

export default function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const fetchTasks = async () => {
    const { data } = await api.get('/tasks');
    setTasks(data);
    setLoading(false);
  };

  useEffect(() => { fetchTasks(); }, []);

  const handleDelete = async (id) => {
    if (!confirm('Delete this task?')) return;
    await api.delete(`/tasks/${id}`);
    setTasks((prev) => prev.filter((t) => t._id !== id));
  };

  const filtered = filter === 'all' ? tasks : tasks.filter((t) => t.status === filter);

  if (loading) return <div className="page-loading">Loading…</div>;

  return (
    <div className="tasks-page">
      <div className="tasks-header">
        <h1 className="tasks-title">My Tasks</h1>
        <Link to="/tasks/new" className="btn-new-task">+ New Task</Link>
      </div>

      <div className="filter-bar">
        {FILTERS.map((f) => (
          <button
            key={f}
            className={`filter-btn ${filter === f ? 'active' : ''}`}
            onClick={() => setFilter(f)}
          >
            {f === 'all' ? 'All' : f.charAt(0).toUpperCase() + f.slice(1)}
            <span className="filter-count">
              {f === 'all' ? tasks.length : tasks.filter((t) => t.status === f).length}
            </span>
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="tasks-empty">
          <p>No tasks here. <Link to="/tasks/new">Create one →</Link></p>
        </div>
      ) : (
        <div className="tasks-grid">
          {filtered.map((task) => (
            <TaskCard
              key={task._id}
              task={task}
              onEdit={(id) => navigate(`/tasks/${id}/edit`)}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
}

import './TaskCard.css';

const priorityColors = { low: 'priority-low', medium: 'priority-medium', high: 'priority-high' };
const statusColors = { pending: 'status-pending', 'in-progress': 'status-progress', done: 'status-done' };

export default function TaskCard({ task, onEdit, onDelete }) {
  const due = task.dueDate ? new Date(task.dueDate).toLocaleDateString() : 'No due date';

  return (
    <div className="task-card">
      <div className="task-card-header">
        <h3 className="task-title">{task.title}</h3>
        <span className={`priority-badge ${priorityColors[task.priority]}`}>{task.priority}</span>
      </div>
      {task.description && <p className="task-desc">{task.description}</p>}
      <div className="task-meta">
        <span className={`status-badge ${statusColors[task.status]}`}>{task.status}</span>
        <span className="task-due">📅 {due}</span>
      </div>
      <div className="task-actions">
        <button className="btn-edit" onClick={() => onEdit(task._id)}>Edit</button>
        <button className="btn-delete" onClick={() => onDelete(task._id)}>Delete</button>
      </div>
    </div>
  );
}

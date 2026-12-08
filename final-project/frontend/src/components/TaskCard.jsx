export default function TaskCard({ task, onToggle, onEdit, onDelete, busy }) {
  return (
    <li className={`task-item ${task.completed ? 'is-completed' : ''}`}>
      <input
        className="task-check"
        type="checkbox"
        checked={task.completed}
        onChange={() => onToggle(task)}
        disabled={busy}
        aria-label={`Marcar ${task.title} como ${task.completed ? 'pendiente' : 'completada'}`}
      />
      <div className="task-text">
        <div className="task-line">
          <strong>{task.title}</strong>
          <span className={`priority priority-${task.priority || 'media'}`}>
            {task.priority === 'alta' ? 'Alta' : task.priority === 'baja' ? 'Baja' : 'Media'}
          </span>
        </div>
        {task.description && <p>{task.description}</p>}
      </div>
      <div className="task-actions">
        <button type="button" className="text-button" onClick={() => onEdit(task)} disabled={busy}>Editar</button>
        <button type="button" className="text-button danger" onClick={() => onDelete(task)} disabled={busy}>Borrar</button>
      </div>
    </li>
  );
}

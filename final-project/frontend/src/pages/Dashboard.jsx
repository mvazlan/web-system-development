import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import TaskCard from '../components/TaskCard.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { errorMessage, taskService } from '../services/api.js';

const emptyForm = { title: '', description: '', completed: false, priority: 'media' };

const priorities = [
  { value: 'alta', label: 'Alta' },
  { value: 'media', label: 'Media' },
  { value: 'baja', label: 'Baja' },
];

export default function Dashboard() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    taskService.getAll()
      .then(setTasks)
      .catch((exception) => {
        if (exception.response?.status === 401) logout();
        else setError(errorMessage(exception));
      })
      .finally(() => setLoading(false));
  }, []);

  function handleError(exception) {
    if (exception.response?.status === 401) logout();
    else setError(errorMessage(exception));
  }

  function resetForm() {
    setForm(emptyForm);
    setEditingId(null);
  }

  async function saveTask(event) {
    event.preventDefault();
    setError('');
    if (!form.title.trim()) return setError('Escribe un título para la tarea.');
    if (form.title.length > 120 || form.description.length > 500) return setError('El texto es demasiado largo.');

    setBusy(true);
    try {
      const data = { ...form, title: form.title.trim() };
      if (editingId === null) {
        const created = await taskService.create(data);
        setTasks((list) => [created, ...list]);
      } else {
        const updated = await taskService.update(editingId, data);
        setTasks((list) => list.map((task) => task.id === editingId ? updated : task));
      }
      resetForm();
    } catch (exception) {
      handleError(exception);
    } finally {
      setBusy(false);
    }
  }

  function editTask(task) {
    setError('');
    setForm({ title: task.title, description: task.description, completed: task.completed, priority: task.priority });
    setEditingId(task.id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  async function toggleTask(task) {
    setError('');
    setBusy(true);
    try {
      const updated = await taskService.update(task.id, {
        title: task.title,
        description: task.description,
        completed: !task.completed,
        priority: task.priority,
      });
      setTasks((list) => list.map((item) => item.id === task.id ? updated : item));
      if (editingId === task.id) setForm((current) => ({ ...current, completed: updated.completed }));
    } catch (exception) {
      handleError(exception);
    } finally {
      setBusy(false);
    }
  }

  async function deleteTask(task) {
    if (!window.confirm(`¿Borrar «${task.title}»?`)) return;
    setError('');
    setBusy(true);
    try {
      await taskService.remove(task.id);
      setTasks((list) => list.filter((item) => item.id !== task.id));
      if (editingId === task.id) resetForm();
    } catch (exception) {
      handleError(exception);
    } finally {
      setBusy(false);
    }
  }

  function handleLogout() {
    logout();
    navigate('/login', { replace: true });
  }

  const pending = tasks.filter((task) => !task.completed).length;

  return (
    <div className="app-page">
      <header className="site-header">
        <div className="header-inner">
          <span className="site-title">Web System Development Final Project</span>
          <div className="header-user">
            <span>Hola, {user?.username}</span>
            <button type="button" className="text-button" onClick={handleLogout}>Salir</button>
          </div>
        </div>
      </header>

      <main className="main-content">
        <div className="page-heading">
          <h1>Mis tareas</h1>
          <p>{loading ? 'Cargando...' : `${pending} ${pending === 1 ? 'tarea pendiente' : 'tareas pendientes'}`}</p>
        </div>

        <div className="tasks-layout">
          <section className="panel task-editor" aria-labelledby="form-title">
            <h2 id="form-title">{editingId === null ? 'Nueva tarea' : 'Editar tarea'}</h2>
            <form className="form task-form" onSubmit={saveTask} noValidate>
              <label htmlFor="title">Título</label>
              <input id="title" value={form.title} onChange={(event) => setForm((previous) => ({ ...previous, title: event.target.value }))} placeholder="Ej. Preparar la presentación" maxLength={120} />
              <label htmlFor="description">Descripción <span className="optional">(opcional)</span></label>
              <textarea id="description" rows="2" value={form.description} onChange={(event) => setForm((previous) => ({ ...previous, description: event.target.value }))} placeholder="Añade algún detalle" maxLength={500} />
              <label htmlFor="priority">Prioridad</label>
              <select id="priority" value={form.priority} onChange={(event) => setForm((previous) => ({ ...previous, priority: event.target.value }))}>
                <option value="baja">Baja</option>
                <option value="media">Media</option>
                <option value="alta">Alta</option>
              </select>
              <div className="form-actions">
                <button className="button primary" type="submit" disabled={busy}>{busy ? 'Guardando...' : editingId === null ? 'Añadir tarea' : 'Guardar cambios'}</button>
                {editingId !== null && <button className="button secondary" type="button" onClick={resetForm} disabled={busy}>Cancelar</button>}
              </div>
            </form>
          </section>

          <section className="task-section" aria-labelledby="list-title">
            <div className="list-heading">
              <h2 id="list-title">Tus tareas</h2>
              <span>{tasks.length} en total</span>
            </div>
            {error && <p className="notice error" role="alert">{error}</p>}
            {loading ? (
              <div className="panel empty">Cargando tareas...</div>
            ) : (
              <div className="priority-groups">
                {priorities.map((priority) => {
                  const groupTasks = tasks.filter((task) => (task.priority || 'media') === priority.value);

                  return (
                    <section className="priority-group" key={priority.value} aria-labelledby={`group-${priority.value}`}>
                      <div className="priority-group-heading">
                        <h3 id={`group-${priority.value}`}>Prioridad {priority.label.toLowerCase()}</h3>
                        <span>{groupTasks.length}</span>
                      </div>
                      {groupTasks.length === 0 ? (
                        <p className="priority-empty">No hay tareas de prioridad {priority.label.toLowerCase()}.</p>
                      ) : (
                        <ul className="task-list">
                          {groupTasks.map((task) => (
                            <TaskCard key={task.id} task={task} onToggle={toggleTask} onEdit={editTask} onDelete={deleteTask} busy={busy} />
                          ))}
                        </ul>
                      )}
                    </section>
                  );
                })}
              </div>
            )}
          </section>
        </div>
      </main>
    </div>
  );
}

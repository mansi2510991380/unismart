import { useState, useMemo } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Plus, Trash2, Edit3, CheckCircle2, Circle } from 'lucide-react';
import { addTask, editTask, toggleTask, deleteTask } from '../redux/plannerSlice';
import { useToast } from '../context/ToastContext';
import { useDebounce } from '../hooks/useDebounce';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { validateTaskForm } from '../utils/validators';
import SearchBar from '../components/SearchBar';
import Modal from '../components/Modal';
import FormInput from '../components/FormInput';

const PAGE_SIZE = 6;

export default function PlannerPage() {
  useDocumentTitle('Study Planner');
  const tasks = useSelector((state) => state.planner.tasks);
  const dispatch = useDispatch();
  const { showToast } = useToast();

  const [filter, setFilter] = useState('all'); // all | pending | completed
  const [sortBy, setSortBy] = useState('deadline'); // deadline | priority
  const [searchTerm, setSearchTerm] = useState('');
  const debouncedSearch = useDebounce(searchTerm, 200);
  const [page, setPage] = useState(1);

  const [modalOpen, setModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [form, setForm] = useState({
    title: '',
    subject: '',
    deadline: '',
    priority: 'Medium',
  });
  const [errors, setErrors] = useState({});

  const filteredTasks = useMemo(() => {
    const query = debouncedSearch.trim().toLowerCase();
    const priorityRank = { High: 1, Medium: 2, Low: 3 };

    return tasks
      .filter((t) => {
        if (filter === 'pending') return !t.completed;
        if (filter === 'completed') return t.completed;
        return true;
      })
      .filter(
        (t) =>
          !query ||
          t.title.toLowerCase().includes(query) ||
          t.subject.toLowerCase().includes(query)
      )
      .sort((a, b) => {
        if (sortBy === 'priority') {
          return (priorityRank[a.priority] || 9) - (priorityRank[b.priority] || 9);
        }
        return String(a.deadline).localeCompare(String(b.deadline));
      });
  }, [tasks, filter, debouncedSearch, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filteredTasks.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const visibleTasks = filteredTasks.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE
  );

  const openAddModal = () => {
    setEditingTask(null);
    setForm({ title: '', subject: '', deadline: '', priority: 'Medium' });
    setErrors({});
    setModalOpen(true);
  };

  const openEditModal = (task) => {
    setEditingTask(task);
    setForm({
      title: task.title,
      subject: task.subject,
      deadline: task.deadline,
      priority: task.priority,
    });
    setErrors({});
    setModalOpen(true);
  };

  const handleSaveTask = (e) => {
    e.preventDefault();
    const validationErrors = validateTaskForm(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    if (editingTask) {
      dispatch(editTask({ id: editingTask.id, ...form }));
      showToast('Study task updated!', 'success');
    } else {
      dispatch(addTask(form));
      showToast('New study task added!', 'success');
    }
    setModalOpen(false);
  };

  return (
    <div>
      <div className="page-header animate-fade-up">
        <div>
          <h2 style={{ fontSize: '1.4rem', fontWeight: 800 }}>Study Planner</h2>
          <p className="page-subtitle">
            Organize assignments, deadlines, and revision goals—saved automatically in LocalStorage.
          </p>
        </div>
        <button type="button" className="btn btn-primary" onClick={openAddModal}>
          <Plus size={16} /> Add Study Task
        </button>
      </div>

      {/* Controls Bar */}
      <div
        className="card animate-fade-up delay-100"
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '14px',
          marginBottom: '20px',
          padding: '16px',
        }}
      >
        <div className="tabs-row">
          {['all', 'pending', 'completed'].map((tab) => (
            <button
              key={tab}
              type="button"
              className={`tab-btn ${filter === tab ? 'active' : ''}`}
              onClick={() => {
                setFilter(tab);
                setPage(1);
              }}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        <SearchBar
          value={searchTerm}
          onChange={(val) => {
            setSearchTerm(val);
            setPage(1);
          }}
          placeholder="Search tasks or subjects..."
        />

        <select
          aria-label="Sort tasks"
          className="form-control"
          style={{ width: 'auto', minWidth: '160px' }}
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
        >
          <option value="deadline">Sort by Deadline</option>
          <option value="priority">Sort by Priority</option>
        </select>
      </div>

      {/* Task List */}
      {visibleTasks.length === 0 ? (
        <div className="card animate-fade-up" style={{ textAlign: 'center', padding: '40px 20px' }}>
          <p style={{ color: 'var(--text-secondary)' }}>
            No matching study tasks found. Click &ldquo;Add Study Task&rdquo; to create one.
          </p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {visibleTasks.map((task) => (
            <article
              key={task.id}
              className="card card-interactive animate-fade-up"
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '14px',
                padding: '16px 20px',
                opacity: task.completed ? 0.72 : 1,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '14px', minWidth: 0 }}>
                <button
                  type="button"
                  aria-label={`Toggle ${task.title}`}
                  onClick={() => {
                    dispatch(toggleTask(task.id));
                    showToast(
                      task.completed ? 'Task marked pending.' : 'Task completed!',
                      'success'
                    );
                  }}
                  style={{ color: task.completed ? 'var(--color-success)' : 'var(--text-muted)' }}
                >
                  {task.completed ? <CheckCircle2 size={22} /> : <Circle size={22} />}
                </button>
                <div style={{ minWidth: 0 }}>
                  <div
                    style={{
                      fontWeight: 600,
                      textDecoration: task.completed ? 'line-through' : 'none',
                    }}
                  >
                    {task.title}
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '2px' }}>
                    {task.subject} · Due {task.deadline}
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexShrink: 0 }}>
                <span
                  className={`badge ${
                    task.priority === 'High'
                      ? 'badge-danger'
                      : task.priority === 'Medium'
                      ? 'badge-warning'
                      : 'badge-primary'
                  }`}
                >
                  {task.priority}
                </span>
                <button
                  type="button"
                  className="icon-btn"
                  aria-label={`Edit ${task.title}`}
                  onClick={() => openEditModal(task)}
                >
                  <Edit3 size={15} />
                </button>
                <button
                  type="button"
                  className="icon-btn"
                  aria-label={`Delete ${task.title}`}
                  onClick={() => {
                    dispatch(deleteTask(task.id));
                    showToast('Task deleted.', 'info');
                  }}
                >
                  <Trash2 size={15} color="var(--color-danger)" />
                </button>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', marginTop: '20px' }}>
          <button
            type="button"
            className="btn btn-secondary"
            disabled={safePage <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
          >
            Previous
          </button>
          <span style={{ alignSelf: 'center', fontSize: '0.875rem', fontWeight: 600 }}>
            Page {safePage} of {totalPages}
          </span>
          <button
            type="button"
            className="btn btn-secondary"
            disabled={safePage >= totalPages}
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
          >
            Next
          </button>
        </div>
      )}

      {/* Add / Edit Task Modal */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingTask ? 'Edit Study Task' : 'New Study Task'}
      >
        <form onSubmit={handleSaveTask} noValidate>
          <FormInput
            id="task-title"
            label="Task Title"
            placeholder="Revise React Hooks & Context API"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            error={errors.title}
            required
          />
          <FormInput
            id="task-subject"
            label="Subject"
            placeholder="Front End Engineering II"
            value={form.subject}
            onChange={(e) => setForm({ ...form, subject: e.target.value })}
            error={errors.subject}
            required
          />
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            <FormInput
              id="task-deadline"
              label="Deadline"
              type="date"
              value={form.deadline}
              onChange={(e) => setForm({ ...form, deadline: e.target.value })}
              error={errors.deadline}
              required
            />
            <div className="form-group">
              <label htmlFor="task-priority" className="form-label">
                Priority
              </label>
              <select
                id="task-priority"
                className="form-control"
                value={form.priority}
                onChange={(e) => setForm({ ...form, priority: e.target.value })}
              >
                <option value="High">High</option>
                <option value="Medium">Medium</option>
                <option value="Low">Low</option>
              </select>
            </div>
          </div>
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '6px' }}>
            <button type="button" className="btn btn-secondary" onClick={() => setModalOpen(false)}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              {editingTask ? 'Save Changes' : 'Add Task'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}

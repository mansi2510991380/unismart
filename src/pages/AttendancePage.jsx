import { useState, useMemo } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Plus } from 'lucide-react';
import {
  markPresent,
  markAbsent,
  updateSubjectAttendance,
  addSubjectAttendance,
} from '../redux/attendanceSlice';
import { useToast } from '../context/ToastContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { calculateAttendancePercentage } from '../utils/calculations';
import AttendanceCard from '../components/AttendanceCard';
import Modal from '../components/Modal';
import FormInput from '../components/FormInput';

export default function AttendancePage() {
  useDocumentTitle('Attendance Calculator');
  const subjects = useSelector((state) => state.attendance.subjects);
  const dispatch = useDispatch();
  const { showToast } = useToast();

  const [editingItem, setEditingItem] = useState(null);
  const [editAttended, setEditAttended] = useState('');
  const [editTotal, setEditTotal] = useState('');

  const [addOpen, setAddOpen] = useState(false);
  const [newSub, setNewSub] = useState({
    code: '',
    subject: '',
    faculty: '',
    attended: '0',
    total: '1',
  });

  const overallPct = useMemo(() => {
    const totals = subjects.reduce(
      (acc, cur) => ({
        attended: acc.attended + cur.attended,
        total: acc.total + cur.total,
      }),
      { attended: 0, total: 0 }
    );
    return calculateAttendancePercentage(totals.attended, totals.total);
  }, [subjects]);

  const openEditModal = (item) => {
    setEditingItem(item);
    setEditAttended(String(item.attended));
    setEditTotal(String(item.total));
  };

  const handleSaveEdit = (e) => {
    e.preventDefault();
    const totalNum = Math.max(0, Number(editTotal) || 0);
    const attendedNum = Math.max(0, Math.min(Number(editAttended) || 0, totalNum));
    dispatch(
      updateSubjectAttendance({
        id: editingItem.id,
        attended: attendedNum,
        total: totalNum,
      })
    );
    showToast(`Updated attendance for ${editingItem.subject}.`, 'success');
    setEditingItem(null);
  };

  const handleAddSubject = (e) => {
    e.preventDefault();
    if (!newSub.code.trim() || !newSub.subject.trim()) {
      showToast('Subject code and name are required.', 'error');
      return;
    }
    dispatch(addSubjectAttendance(newSub));
    showToast(`Added ${newSub.subject} to attendance tracker.`, 'success');
    setNewSub({ code: '', subject: '', faculty: '', attended: '0', total: '1' });
    setAddOpen(false);
  };

  return (
    <div>
      <div className="page-header animate-fade-up">
        <div>
          <h2 style={{ fontSize: '1.4rem', fontWeight: 800 }}>
            Attendance Calculator ({overallPct}% Overall)
          </h2>
          <p className="page-subtitle">
            Track subject-wise attendance and see exact classes needed to stay above 75%.
          </p>
        </div>
        <button type="button" className="btn btn-primary" onClick={() => setAddOpen(true)}>
          <Plus size={16} /> Add Subject
        </button>
      </div>

      <div className="cards-grid-auto">
        {subjects.map((item) => (
          <AttendanceCard
            key={item.id}
            item={item}
            onMarkPresent={(id) => {
              dispatch(markPresent(id));
              showToast('Marked present (+1).', 'success');
            }}
            onMarkAbsent={(id) => {
              dispatch(markAbsent(id));
              showToast('Marked absent.', 'warning');
            }}
            onEdit={openEditModal}
          />
        ))}
      </div>

      {/* Edit Attendance Modal */}
      <Modal
        isOpen={Boolean(editingItem)}
        onClose={() => setEditingItem(null)}
        title={editingItem ? `Edit ${editingItem.subject}` : 'Edit Attendance'}
      >
        <form onSubmit={handleSaveEdit}>
          <FormInput
            id="edit-attended"
            label="Classes Attended"
            type="number"
            min="0"
            value={editAttended}
            onChange={(e) => setEditAttended(e.target.value)}
            required
          />
          <FormInput
            id="edit-total"
            label="Total Classes Conducted"
            type="number"
            min="0"
            value={editTotal}
            onChange={(e) => setEditTotal(e.target.value)}
            required
          />
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
            <button type="button" className="btn btn-secondary" onClick={() => setEditingItem(null)}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              Save Changes
            </button>
          </div>
        </form>
      </Modal>

      {/* Add Subject Modal */}
      <Modal
        isOpen={addOpen}
        onClose={() => setAddOpen(false)}
        title="Add New Subject"
      >
        <form onSubmit={handleAddSubject}>
          <FormInput
            id="new-code"
            label="Subject Code"
            placeholder="CS406"
            value={newSub.code}
            onChange={(e) => setNewSub({ ...newSub, code: e.target.value })}
            required
          />
          <FormInput
            id="new-subject"
            label="Subject Name"
            placeholder="Software Engineering"
            value={newSub.subject}
            onChange={(e) => setNewSub({ ...newSub, subject: e.target.value })}
            required
          />
          <FormInput
            id="new-faculty"
            label="Faculty Name"
            placeholder="Prof. M. Rao"
            value={newSub.faculty}
            onChange={(e) => setNewSub({ ...newSub, faculty: e.target.value })}
          />
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            <FormInput
              id="new-att"
              label="Attended"
              type="number"
              min="0"
              value={newSub.attended}
              onChange={(e) => setNewSub({ ...newSub, attended: e.target.value })}
            />
            <FormInput
              id="new-tot"
              label="Total Conducted"
              type="number"
              min="1"
              value={newSub.total}
              onChange={(e) => setNewSub({ ...newSub, total: e.target.value })}
            />
          </div>
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
            <button type="button" className="btn btn-secondary" onClick={() => setAddOpen(false)}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              Add Subject
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}

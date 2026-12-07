import { useState } from 'react';
import { Save, Camera } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { validateProfileForm } from '../utils/validators';
import FormInput from '../components/FormInput';

export default function ProfilePage() {
  useDocumentTitle('Student Profile');
  const { profile, updateProfile } = useAuth();
  const { showToast } = useToast();

  const [form, setForm] = useState(profile);
  const [errors, setErrors] = useState({});

  const initials = (form.name || 'U')
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  const handleImageUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      showToast('Please select a valid image file.', 'error');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      setForm((prev) => ({ ...prev, avatar: reader.result }));
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validateProfileForm(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      showToast('Please complete all required profile fields.', 'error');
      return;
    }
    updateProfile(form);
    showToast('Profile saved to LocalStorage!', 'success');
  };

  return (
    <div className="dashboard-grid-2">
      <section className="card animate-fade-up">
        <div style={{ display: 'flex', alignItems: 'center', gap: '18px', marginBottom: '24px' }}>
          <div
            className="avatar-circle"
            style={{ width: '76px', height: '76px', fontSize: '1.5rem' }}
          >
            {form.avatar ? <img src={form.avatar} alt={form.name} /> : initials}
          </div>
          <div>
            <h2 style={{ fontSize: '1.35rem', fontWeight: 800 }}>{form.name}</h2>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
              {form.rollNumber} · {form.section}
            </p>
            <label
              htmlFor="avatar-upload"
              className="btn btn-secondary"
              style={{ marginTop: '10px', padding: '6px 12px', fontSize: '0.8rem', cursor: 'pointer' }}
            >
              <Camera size={14} /> Change Photo
              <input
                id="avatar-upload"
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                style={{ display: 'none' }}
              />
            </label>
          </div>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          <FormInput
            id="prof-name"
            label="Full Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            error={errors.name}
            required
          />
          <FormInput
            id="prof-roll"
            label="Roll Number"
            value={form.rollNumber}
            onChange={(e) => setForm({ ...form, rollNumber: e.target.value })}
            error={errors.rollNumber}
            required
          />
          <FormInput
            id="prof-course"
            label="Course / Degree"
            value={form.course}
            onChange={(e) => setForm({ ...form, course: e.target.value })}
            error={errors.course}
            required
          />
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
            <FormInput
              id="prof-semester"
              label="Semester"
              value={form.semester}
              onChange={(e) => setForm({ ...form, semester: e.target.value })}
              error={errors.semester}
              required
            />
            <FormInput
              id="prof-section"
              label="Section"
              value={form.section}
              onChange={(e) => setForm({ ...form, section: e.target.value })}
              error={errors.section}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="prof-bio" className="form-label">
              Academic Bio
            </label>
            <textarea
              id="prof-bio"
              rows={3}
              className="form-control"
              value={form.bio || ''}
              onChange={(e) => setForm({ ...form, bio: e.target.value })}
            />
          </div>

          <button type="submit" className="btn btn-primary">
            <Save size={16} /> Save Profile Changes
          </button>
        </form>
      </section>

      <aside className="card animate-fade-up delay-200" style={{ alignSelf: 'start' }}>
        <h3 style={{ fontSize: '1.0625rem', fontWeight: 700, marginBottom: '14px' }}>
          Student ID Card Preview
        </h3>
        <div
          style={{
            padding: '20px',
            borderRadius: 'var(--radius-lg)',
            background: 'linear-gradient(135deg, var(--color-primary-soft), var(--color-blue-soft))',
            border: '1px solid var(--color-primary-border)',
          }}
        >
          <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--color-primary)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
            UniSmart Digital ID
          </div>
          <div style={{ fontSize: '1.2rem', fontWeight: 800, marginTop: '8px' }}>
            {form.name}
          </div>
          <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginTop: '4px' }}>
            {form.course}
          </div>
          <div style={{ display: 'flex', gap: '16px', marginTop: '16px', fontSize: '0.82rem' }}>
            <div>
              <div style={{ color: 'var(--text-muted)' }}>Roll No</div>
              <div style={{ fontWeight: 700 }}>{form.rollNumber}</div>
            </div>
            <div>
              <div style={{ color: 'var(--text-muted)' }}>Semester</div>
              <div style={{ fontWeight: 700 }}>{form.semester}</div>
            </div>
            <div>
              <div style={{ color: 'var(--text-muted)' }}>Section</div>
              <div style={{ fontWeight: 700 }}>{form.section}</div>
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
}

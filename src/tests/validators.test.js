import {
  validateLoginForm,
  validateRegisterForm,
  validateTaskForm,
  validateFileUpload,
} from '../utils/validators';

describe('Form & File Validation', () => {
  test('rejects invalid login inputs and accepts valid ones', () => {
    const invalid = validateLoginForm({ email: 'bad-email', password: '123' });
    expect(invalid.email).toBeTruthy();
    expect(invalid.password).toBeTruthy();

    const valid = validateLoginForm({
      email: 'student@unismart.edu',
      password: 'password123',
    });
    expect(valid).toEqual({});
  });

  test('validates matching passwords in registration form', () => {
    const mismatch = validateRegisterForm({
      name: 'Aarav',
      rollNumber: '22BCS1042',
      email: 'aarav@unismart.edu',
      password: 'secret12',
      confirmPassword: 'different',
    });
    expect(mismatch.confirmPassword).toBe('Passwords do not match.');
  });

  test('validates study planner task form', () => {
    const err = validateTaskForm({ title: 'Hi', subject: '', deadline: '' });
    expect(err.title).toBeTruthy();
    expect(err.subject).toBeTruthy();
    expect(err.deadline).toBeTruthy();
  });

  test('validates file type and size limits', () => {
    const badType = validateFileUpload({ type: 'application/x-msdownload', size: 100 });
    expect(badType).toMatch(/Unsupported file type/i);

    const tooLarge = validateFileUpload({ type: 'application/pdf', size: 6 * 1024 * 1024 });
    expect(tooLarge).toMatch(/5 MB/i);

    const ok = validateFileUpload({ type: 'application/pdf', size: 1024 * 500 });
    expect(ok).toBe('');
  });
});

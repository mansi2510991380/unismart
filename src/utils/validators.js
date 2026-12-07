/**
 * Form & file validation utilities for UniSmart.
 */

export function validateEmail(email) {
  if (!email || !email.trim()) return 'Email address is required.';
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email.trim())) return 'Enter a valid university email address.';
  return '';
}

export function validatePassword(password) {
  if (!password) return 'Password is required.';
  if (password.length < 6) return 'Password must be at least 6 characters.';
  return '';
}

export function validateLoginForm({ email, password }) {
  const errors = {};
  const emailErr = validateEmail(email);
  const passErr = validatePassword(password);
  if (emailErr) errors.email = emailErr;
  if (passErr) errors.password = passErr;
  return errors;
}

export function validateRegisterForm({ name, rollNumber, email, password, confirmPassword }) {
  const errors = {};
  if (!name || name.trim().length < 2) errors.name = 'Full name must be at least 2 characters.';
  if (!rollNumber || rollNumber.trim().length < 4) {
    errors.rollNumber = 'Valid university roll number is required.';
  }
  const emailErr = validateEmail(email);
  if (emailErr) errors.email = emailErr;
  const passErr = validatePassword(password);
  if (passErr) errors.password = passErr;
  if (password !== confirmPassword) {
    errors.confirmPassword = 'Passwords do not match.';
  }
  return errors;
}

export function validateProfileForm({ name, rollNumber, course, semester, section }) {
  const errors = {};
  if (!name || name.trim().length < 2) errors.name = 'Name must be at least 2 characters.';
  if (!rollNumber || !rollNumber.trim()) errors.rollNumber = 'Roll number is required.';
  if (!course || !course.trim()) errors.course = 'Course is required.';
  if (!semester || !String(semester).trim()) errors.semester = 'Semester is required.';
  if (!section || !section.trim()) errors.section = 'Section is required.';
  return errors;
}

export function validateTaskForm({ title, subject, deadline }) {
  const errors = {};
  if (!title || title.trim().length < 3) {
    errors.title = 'Task title must be at least 3 characters.';
  }
  if (!subject || !subject.trim()) {
    errors.subject = 'Please select or enter a subject.';
  }
  if (!deadline) {
    errors.deadline = 'Please select a deadline date.';
  }
  return errors;
}

const ALLOWED_MIME_TYPES = [
  'application/pdf',
  'text/plain',
  'image/png',
  'image/jpeg',
  'image/webp',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
];
const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB

export function validateFileUpload(file) {
  if (!file) return 'No file selected.';
  if (!ALLOWED_MIME_TYPES.includes(file.type)) {
    return 'Unsupported file type. Upload PDF, TXT, DOCX, PNG, or JPG.';
  }
  if (file.size > MAX_FILE_SIZE_BYTES) {
    return 'File exceeds the 5 MB size limit.';
  }
  return '';
}

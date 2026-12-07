import express from 'express';
import pool from '../config/db.js';
import { requireAuth } from '../middleware/authMiddleware.js';

const router = express.Router();

// --- Attendance ---
router.get('/attendance', requireAuth, async (req, res) => {
  const [rows] = await pool.query(
    'SELECT id, code, subject, faculty, attended, total FROM attendance_subjects WHERE student_id = ?',
    [req.student.id]
  );
  res.json({ subjects: rows });
});

router.post('/attendance', requireAuth, async (req, res) => {
  const { code, subject, faculty, attended = 0, total = 1 } = req.body;
  const [result] = await pool.query(
    'INSERT INTO attendance_subjects (student_id, code, subject, faculty, attended, total) VALUES (?, ?, ?, ?, ?, ?)',
    [req.student.id, code.toUpperCase(), subject, faculty || 'Department Faculty', attended, total]
  );
  res.status(201).json({ id: result.insertId, code, subject, faculty, attended, total });
});

router.put('/attendance/:id', requireAuth, async (req, res) => {
  const { attended, total } = req.body;
  await pool.query(
    'UPDATE attendance_subjects SET attended = ?, total = ? WHERE id = ? AND student_id = ?',
    [attended, total, req.params.id, req.student.id]
  );
  res.json({ ok: true });
});

// --- Timetable ---
router.get('/timetable', async (_req, res) => {
  const [rows] = await pool.query('SELECT * FROM timetable_slots ORDER BY id ASC');
  res.json({ slots: rows });
});

// --- Academics ---
router.get('/academics', requireAuth, async (req, res) => {
  const [subjects] = await pool.query(
    'SELECT id, code, name, credits, marks FROM academic_subjects WHERE student_id = ?',
    [req.student.id]
  );
  const [semesters] = await pool.query(
    'SELECT id, semester, sgpa FROM semester_history WHERE student_id = ?',
    [req.student.id]
  );
  res.json({ subjects, semesters });
});

router.put('/academics/:id', requireAuth, async (req, res) => {
  const { marks } = req.body;
  await pool.query(
    'UPDATE academic_subjects SET marks = ? WHERE id = ? AND student_id = ?',
    [marks, req.params.id, req.student.id]
  );
  res.json({ ok: true });
});

// --- Study Planner ---
router.get('/tasks', requireAuth, async (req, res) => {
  const [rows] = await pool.query(
    'SELECT id, title, subject, DATE_FORMAT(deadline, "%Y-%m-%d") AS deadline, priority, completed FROM study_tasks WHERE student_id = ? ORDER BY id DESC',
    [req.student.id]
  );
  res.json({ tasks: rows });
});

router.post('/tasks', requireAuth, async (req, res) => {
  const { title, subject, deadline, priority = 'Medium' } = req.body;
  const [result] = await pool.query(
    'INSERT INTO study_tasks (student_id, title, subject, deadline, priority) VALUES (?, ?, ?, ?, ?)',
    [req.student.id, title, subject, deadline, priority]
  );
  res.status(201).json({ id: result.insertId, title, subject, deadline, priority, completed: false });
});

router.put('/tasks/:id', requireAuth, async (req, res) => {
  const { title, subject, deadline, priority, completed } = req.body;
  await pool.query(
    `UPDATE study_tasks
     SET title = COALESCE(?, title),
         subject = COALESCE(?, subject),
         deadline = COALESCE(?, deadline),
         priority = COALESCE(?, priority),
         completed = COALESCE(?, completed)
     WHERE id = ? AND student_id = ?`,
    [title, subject, deadline, priority, completed, req.params.id, req.student.id]
  );
  res.json({ ok: true });
});

router.delete('/tasks/:id', requireAuth, async (req, res) => {
  await pool.query(
    'DELETE FROM study_tasks WHERE id = ? AND student_id = ?',
    [req.params.id, req.student.id]
  );
  res.json({ ok: true });
});

// --- Files ---
router.get('/files', requireAuth, async (req, res) => {
  const [rows] = await pool.query(
    'SELECT id, file_name AS name, size_kb AS sizeKB, mime_type AS type, DATE_FORMAT(uploaded_at, "%Y-%m-%d") AS uploadedAt FROM uploaded_files WHERE student_id = ? ORDER BY id DESC',
    [req.student.id]
  );
  res.json({ files: rows });
});

router.post('/files', requireAuth, async (req, res) => {
  const { name, sizeKB, type } = req.body;
  const [result] = await pool.query(
    'INSERT INTO uploaded_files (student_id, file_name, size_kb, mime_type) VALUES (?, ?, ?, ?)',
    [req.student.id, name, sizeKB, type]
  );
  res.status(201).json({ id: result.insertId, name, sizeKB, type });
});

router.delete('/files/:id', requireAuth, async (req, res) => {
  await pool.query(
    'DELETE FROM uploaded_files WHERE id = ? AND student_id = ?',
    [req.params.id, req.student.id]
  );
  res.json({ ok: true });
});

export default router;

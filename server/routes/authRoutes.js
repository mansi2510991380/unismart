import express from 'express';
import bcrypt from 'bcryptjs';
import pool from '../config/db.js';
import { signStudentToken, requireAuth } from '../middleware/authMiddleware.js';

const router = express.Router();

async function seedNewStudentData(conn, studentId) {
  await conn.query(
    `INSERT INTO attendance_subjects (student_id, code, subject, faculty, attended, total) VALUES
      (?, 'CS401', 'Data Structures & Algorithms', 'Dr. Neha Verma', 28, 32),
      (?, 'CS402', 'Front End Engineering II', 'Prof. R. Kulkarni', 26, 28),
      (?, 'CS403', 'Operating Systems', 'Dr. S. Iyer', 20, 29),
      (?, 'CS404', 'Database Management Systems', 'Prof. A. Nair', 23, 30),
      (?, 'CS405', 'Computer Networks', 'Dr. K. Malhotra', 18, 26)`,
    [studentId, studentId, studentId, studentId, studentId]
  );

  await conn.query(
    `INSERT INTO academic_subjects (student_id, code, name, credits, marks) VALUES
      (?, 'CS401', 'Data Structures & Algorithms', 4, 88),
      (?, 'CS402', 'Front End Engineering II', 4, 94),
      (?, 'CS403', 'Operating Systems', 4, 78),
      (?, 'CS404', 'Database Management Systems', 3, 85),
      (?, 'CS405', 'Computer Networks', 3, 81)`,
    [studentId, studentId, studentId, studentId, studentId]
  );

  await conn.query(
    `INSERT INTO semester_history (student_id, semester, sgpa) VALUES
      (?, 'Sem I', 8.40),
      (?, 'Sem II', 8.65),
      (?, 'Sem III', 8.82),
      (?, 'Sem IV (Est.)', 9.05)`,
    [studentId, studentId, studentId, studentId]
  );

  await conn.query(
    `INSERT INTO study_tasks (student_id, title, subject, deadline, priority, completed) VALUES
      (?, 'Complete React Router & Redux Lab Sheet', 'Front End Engineering II', '2026-12-10', 'High', FALSE),
      (?, 'Revise Dijkstra & Bellman-Ford Graphs', 'Data Structures & Algorithms', '2026-12-12', 'Medium', FALSE),
      (?, 'Submit Deadlock Avoidance Assignment', 'Operating Systems', '2026-12-09', 'High', TRUE)`,
    [studentId, studentId, studentId]
  );
}

router.post('/register', async (req, res) => {
  const { name, rollNumber, email, password } = req.body;
  if (!name || !rollNumber || !email || !password) {
    return res.status(400).json({ error: 'All registration fields are required.' });
  }

  const conn = await pool.getConnection();
  try {
    await conn.beginTransaction();
    const [existing] = await conn.query('SELECT id FROM students WHERE email = ?', [email]);
    if (existing.length > 0) {
      await conn.rollback();
      return res.status(409).json({ error: 'Email is already registered.' });
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const [result] = await conn.query(
      'INSERT INTO students (name, email, password_hash, roll_number) VALUES (?, ?, ?, ?)',
      [name.trim(), email.trim(), passwordHash, rollNumber.trim().toUpperCase()]
    );

    const studentId = result.insertId;
    await seedNewStudentData(conn, studentId);
    await conn.commit();

    const [rows] = await conn.query(
      'SELECT id, name, email, roll_number, course, semester, section, avatar, bio FROM students WHERE id = ?',
      [studentId]
    );
    const student = rows[0];
    const token = signStudentToken(student);
    return res.status(201).json({ token, student });
  } catch (err) {
    await conn.rollback();
    return res.status(500).json({ error: err.message });
  } finally {
    conn.release();
  }
});

router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required.' });
  }

  try {
    const [rows] = await pool.query('SELECT * FROM students WHERE email = ?', [email.trim()]);
    if (rows.length === 0) {
      return res.status(401).json({ error: 'Invalid email or password.' });
    }
    const student = rows[0];
    const match = await bcrypt.compare(password, student.password_hash);
    if (!match) {
      return res.status(401).json({ error: 'Invalid email or password.' });
    }

    const token = signStudentToken(student);
    const { password_hash: _, ...safeStudent } = student;
    return res.json({ token, student: safeStudent });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

router.get('/profile', requireAuth, async (req, res) => {
  try {
    const [rows] = await pool.query(
      'SELECT id, name, email, roll_number, course, semester, section, avatar, bio FROM students WHERE id = ?',
      [req.student.id]
    );
    if (rows.length === 0) return res.status(404).json({ error: 'Student not found.' });
    return res.json({ student: rows[0] });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

router.put('/profile', requireAuth, async (req, res) => {
  const { name, rollNumber, course, semester, section, avatar, bio } = req.body;
  try {
    await pool.query(
      `UPDATE students
       SET name = COALESCE(?, name),
           roll_number = COALESCE(?, roll_number),
           course = COALESCE(?, course),
           semester = COALESCE(?, semester),
           section = COALESCE(?, section),
           avatar = COALESCE(?, avatar),
           bio = COALESCE(?, bio)
       WHERE id = ?`,
      [name, rollNumber, course, semester, section, avatar, bio, req.student.id]
    );
    const [rows] = await pool.query(
      'SELECT id, name, email, roll_number, course, semester, section, avatar, bio FROM students WHERE id = ?',
      [req.student.id]
    );
    return res.json({ student: rows[0] });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

export default router;

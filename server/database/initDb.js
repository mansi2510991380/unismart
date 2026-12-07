import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import mysql from 'mysql2/promise';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';

dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));

async function initDatabase() {
  const connection = await mysql.createConnection({
    host: process.env.DB_HOST || 'localhost',
    port: Number(process.env.DB_PORT || 3306),
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    multipleStatements: true,
  });

  try {
    const schemaSql = fs.readFileSync(path.join(__dirname, 'schema.sql'), 'utf8');
    const seedSql = fs.readFileSync(path.join(__dirname, 'seed.sql'), 'utf8');

    await connection.query(schemaSql);
    await connection.query(seedSql);

    // Ensure default student account exists in MySQL
    const [existing] = await connection.query(
      'SELECT id FROM unismart_db.students WHERE email = ?',
      ['mansirattan8@gmail.com']
    );

    if (existing.length === 0) {
      const hash = await bcrypt.hash('unismart123', 10);
      const [res] = await connection.query(
        `INSERT INTO unismart_db.students
         (name, email, password_hash, roll_number, course, semester, section, bio)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          'MANSI RATTAN',
          'mansirattan8@gmail.com',
          hash,
          '22BCS1042',
          'B.Tech Computer Science & Engineering',
          'Semester IV',
          'CSE-B',
          'Frontend Engineering & Full-Stack Systems',
        ]
      );

      const sid = res.insertId;
      await connection.query(
        `INSERT INTO unismart_db.attendance_subjects (student_id, code, subject, faculty, attended, total) VALUES
          (?, 'CS401', 'Data Structures & Algorithms', 'Dr. Neha Verma', 28, 32),
          (?, 'CS402', 'Front End Engineering II', 'Prof. R. Kulkarni', 26, 28),
          (?, 'CS403', 'Operating Systems', 'Dr. S. Iyer', 20, 29),
          (?, 'CS404', 'Database Management Systems', 'Prof. A. Nair', 23, 30),
          (?, 'CS405', 'Computer Networks', 'Dr. K. Malhotra', 18, 26)`,
        [sid, sid, sid, sid, sid]
      );
      await connection.query(
        `INSERT INTO unismart_db.academic_subjects (student_id, code, name, credits, marks) VALUES
          (?, 'CS401', 'Data Structures & Algorithms', 4, 88),
          (?, 'CS402', 'Front End Engineering II', 4, 94),
          (?, 'CS403', 'Operating Systems', 4, 78),
          (?, 'CS404', 'Database Management Systems', 3, 85),
          (?, 'CS405', 'Computer Networks', 3, 81)`,
        [sid, sid, sid, sid, sid]
      );
      await connection.query(
        `INSERT INTO unismart_db.semester_history (student_id, semester, sgpa) VALUES
          (?, 'Sem I', 8.40),
          (?, 'Sem II', 8.65),
          (?, 'Sem III', 8.82),
          (?, 'Sem IV (Est.)', 9.05)`,
        [sid, sid, sid, sid]
      );
      await connection.query(
        `INSERT INTO unismart_db.study_tasks (student_id, title, subject, deadline, priority, completed) VALUES
          (?, 'Complete React Router & Redux Lab Sheet', 'Front End Engineering II', '2026-12-10', 'High', FALSE),
          (?, 'Revise Dijkstra & Bellman-Ford Graphs', 'Data Structures & Algorithms', '2026-12-12', 'Medium', FALSE),
          (?, 'Submit Deadlock Avoidance Assignment', 'Operating Systems', '2026-12-09', 'High', TRUE)`,
        [sid, sid, sid]
      );
    }

    console.log('MySQL database unismart_db initialized and seeded successfully.');
  } finally {
    await connection.end();
  }
}

initDatabase().catch((err) => {
  console.error('Failed to initialize MySQL database:', err.message);
  process.exit(1);
});

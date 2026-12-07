-- ============================================================================
-- UniSmart – Smart Campus Portal (MySQL 8.0 Database Schema)
-- ============================================================================

CREATE DATABASE IF NOT EXISTS unismart_db
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE unismart_db;

-- 1. Students & Authentication
CREATE TABLE IF NOT EXISTS students (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  email VARCHAR(160) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  roll_number VARCHAR(40) NOT NULL UNIQUE,
  course VARCHAR(160) NOT NULL DEFAULT 'B.Tech Computer Science & Engineering',
  semester VARCHAR(40) NOT NULL DEFAULT 'Semester IV',
  section VARCHAR(30) NOT NULL DEFAULT 'CSE-B',
  avatar LONGTEXT NULL,
  bio TEXT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- 2. Attendance Tracker
CREATE TABLE IF NOT EXISTS attendance_subjects (
  id INT AUTO_INCREMENT PRIMARY KEY,
  student_id INT NOT NULL,
  code VARCHAR(20) NOT NULL,
  subject VARCHAR(150) NOT NULL,
  faculty VARCHAR(120) NOT NULL DEFAULT 'Department Faculty',
  attended INT NOT NULL DEFAULT 0,
  total INT NOT NULL DEFAULT 0,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_att_student FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE
);

-- 3. Weekly Timetable
CREATE TABLE IF NOT EXISTS timetable_slots (
  id INT AUTO_INCREMENT PRIMARY KEY,
  day_of_week ENUM('Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday') NOT NULL,
  time_slot VARCHAR(40) NOT NULL,
  subject VARCHAR(150) NOT NULL,
  faculty VARCHAR(120) NOT NULL,
  room VARCHAR(40) NOT NULL,
  slot_type VARCHAR(40) NOT NULL DEFAULT 'Lecture'
);

-- 4. Academic Progress (Current Semester Subjects & Marks)
CREATE TABLE IF NOT EXISTS academic_subjects (
  id INT AUTO_INCREMENT PRIMARY KEY,
  student_id INT NOT NULL,
  code VARCHAR(20) NOT NULL,
  name VARCHAR(150) NOT NULL,
  credits INT NOT NULL DEFAULT 4,
  marks INT NOT NULL DEFAULT 0,
  CONSTRAINT fk_acad_student FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE
);

-- 5. Semester SGPA History
CREATE TABLE IF NOT EXISTS semester_history (
  id INT AUTO_INCREMENT PRIMARY KEY,
  student_id INT NOT NULL,
  semester VARCHAR(40) NOT NULL,
  sgpa DECIMAL(4, 2) NOT NULL,
  CONSTRAINT fk_sem_student FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE
);

-- 6. Study Planner Tasks
CREATE TABLE IF NOT EXISTS study_tasks (
  id INT AUTO_INCREMENT PRIMARY KEY,
  student_id INT NOT NULL,
  title VARCHAR(200) NOT NULL,
  subject VARCHAR(150) NOT NULL,
  deadline DATE NOT NULL,
  priority ENUM('High', 'Medium', 'Low') NOT NULL DEFAULT 'Medium',
  completed BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_task_student FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE
);

-- 7. Uploaded File Metadata
CREATE TABLE IF NOT EXISTS uploaded_files (
  id INT AUTO_INCREMENT PRIMARY KEY,
  student_id INT NOT NULL,
  file_name VARCHAR(255) NOT NULL,
  size_kb INT NOT NULL,
  mime_type VARCHAR(120) NOT NULL,
  uploaded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_file_student FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE
);

-- 8. AI Doubt Solver Conversation History
CREATE TABLE IF NOT EXISTS ai_messages (
  id INT AUTO_INCREMENT PRIMARY KEY,
  student_id INT NOT NULL,
  sender ENUM('user', 'ai') NOT NULL,
  message_text TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_ai_student FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE
);

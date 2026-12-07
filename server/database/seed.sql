-- ============================================================================
-- UniSmart Default Seed Data (Safe Idempotent Inserts)
-- ============================================================================

USE unismart_db;

INSERT IGNORE INTO timetable_slots (id, day_of_week, time_slot, subject, faculty, room, slot_type) VALUES
(1, 'Monday', '09:00 - 10:00', 'Data Structures & Algorithms', 'Dr. Neha Verma', 'LH-304', 'Lecture'),
(2, 'Monday', '10:15 - 11:15', 'Front End Engineering II', 'Prof. R. Kulkarni', 'Lab-201', 'Lab'),
(3, 'Monday', '11:30 - 12:30', 'Operating Systems', 'Dr. S. Iyer', 'LH-302', 'Lecture'),
(4, 'Monday', '14:00 - 15:00', 'DBMS', 'Prof. A. Nair', 'LH-205', 'Lecture'),
(5, 'Tuesday', '09:00 - 10:00', 'Computer Networks', 'Dr. K. Malhotra', 'LH-108', 'Lecture'),
(6, 'Tuesday', '10:15 - 12:15', 'DSA Problem Solving Lab', 'Dr. Neha Verma', 'Lab-104', 'Lab'),
(7, 'Wednesday', '09:00 - 10:00', 'Operating Systems', 'Dr. S. Iyer', 'LH-302', 'Lecture'),
(8, 'Wednesday', '10:15 - 11:15', 'DBMS', 'Prof. A. Nair', 'LH-205', 'Lecture'),
(9, 'Thursday', '09:00 - 10:00', 'Data Structures & Algorithms', 'Dr. Neha Verma', 'LH-304', 'Lecture'),
(10, 'Thursday', '10:15 - 11:15', 'Computer Networks', 'Dr. K. Malhotra', 'LH-108', 'Lecture'),
(11, 'Friday', '09:00 - 10:00', 'Front End Engineering II', 'Prof. R. Kulkarni', 'LH-304', 'Lecture'),
(12, 'Saturday', '10:00 - 12:00', 'Competitive Coding Club', 'Dept. Faculty', 'Auditorium', 'Workshop');

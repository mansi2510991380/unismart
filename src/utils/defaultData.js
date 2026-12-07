/**
 * Default seed data for UniSmart – Smart Campus Portal (B.Tech CSE Semester IV).
 */

export const DEFAULT_STUDENT = {
  name: 'Aarav Sharma',
  email: 'aarav.sharma@unismart.edu',
  rollNumber: '22BCS1042',
  course: 'B.Tech Computer Science & Engineering',
  semester: 'Semester IV',
  section: 'CSE-B',
  avatar: '',
  bio: 'Frontend Engineering & AI Systems enthusiast.',
};

export const DEFAULT_ATTENDANCE = [
  {
    id: 'att-1',
    code: 'CS401',
    subject: 'Data Structures & Algorithms',
    faculty: 'Dr. Neha Verma',
    attended: 28,
    total: 32,
  },
  {
    id: 'att-2',
    code: 'CS402',
    subject: 'Front End Engineering II',
    faculty: 'Prof. R. Kulkarni',
    attended: 26,
    total: 28,
  },
  {
    id: 'att-3',
    code: 'CS403',
    subject: 'Operating Systems',
    faculty: 'Dr. S. Iyer',
    attended: 20,
    total: 29,
  },
  {
    id: 'att-4',
    code: 'CS404',
    subject: 'Database Management Systems',
    faculty: 'Prof. A. Nair',
    attended: 23,
    total: 30,
  },
  {
    id: 'att-5',
    code: 'CS405',
    subject: 'Computer Networks',
    faculty: 'Dr. K. Malhotra',
    attended: 18,
    total: 26,
  },
];

export const DEFAULT_TIMETABLE = {
  Monday: [
    { id: 'm1', time: '09:00 - 10:00', subject: 'Data Structures & Algorithms', faculty: 'Dr. Neha Verma', room: 'LH-304', type: 'Lecture' },
    { id: 'm2', time: '10:15 - 11:15', subject: 'Front End Engineering II', faculty: 'Prof. R. Kulkarni', room: 'Lab-201', type: 'Lab' },
    { id: 'm3', time: '11:30 - 12:30', subject: 'Operating Systems', faculty: 'Dr. S. Iyer', room: 'LH-302', type: 'Lecture' },
    { id: 'm4', time: '14:00 - 15:00', subject: 'DBMS', faculty: 'Prof. A. Nair', room: 'LH-205', type: 'Lecture' },
  ],
  Tuesday: [
    { id: 't1', time: '09:00 - 10:00', subject: 'Computer Networks', faculty: 'Dr. K. Malhotra', room: 'LH-108', type: 'Lecture' },
    { id: 't2', time: '10:15 - 12:15', subject: 'DSA Problem Solving Lab', faculty: 'Dr. Neha Verma', room: 'Lab-104', type: 'Lab' },
    { id: 't3', time: '13:30 - 14:30', subject: 'Front End Engineering II', faculty: 'Prof. R. Kulkarni', room: 'LH-304', type: 'Lecture' },
  ],
  Wednesday: [
    { id: 'w1', time: '09:00 - 10:00', subject: 'Operating Systems', faculty: 'Dr. S. Iyer', room: 'LH-302', type: 'Lecture' },
    { id: 'w2', time: '10:15 - 11:15', subject: 'DBMS', faculty: 'Prof. A. Nair', room: 'LH-205', type: 'Lecture' },
    { id: 'w3', time: '11:30 - 13:30', subject: 'Web Architecture Studio', faculty: 'Prof. R. Kulkarni', room: 'Lab-201', type: 'Lab' },
  ],
  Thursday: [
    { id: 'th1', time: '09:00 - 10:00', subject: 'Data Structures & Algorithms', faculty: 'Dr. Neha Verma', room: 'LH-304', type: 'Lecture' },
    { id: 'th2', time: '10:15 - 11:15', subject: 'Computer Networks', faculty: 'Dr. K. Malhotra', room: 'LH-108', type: 'Lecture' },
    { id: 'th3', time: '14:00 - 16:00', subject: 'OS & Shell Lab', faculty: 'Dr. S. Iyer', room: 'Lab-102', type: 'Lab' },
  ],
  Friday: [
    { id: 'f1', time: '09:00 - 10:00', subject: 'Front End Engineering II', faculty: 'Prof. R. Kulkarni', room: 'LH-304', type: 'Lecture' },
    { id: 'f2', time: '10:15 - 11:15', subject: 'DBMS', faculty: 'Prof. A. Nair', room: 'LH-205', type: 'Lecture' },
    { id: 'f3', time: '11:30 - 12:30', subject: 'Mentoring & Seminar', faculty: 'Dr. Neha Verma', room: 'Seminar-1', type: 'Seminar' },
  ],
  Saturday: [
    { id: 's1', time: '10:00 - 12:00', subject: 'Competitive Coding Club', faculty: 'Dept. Faculty', room: 'Auditorium', type: 'Workshop' },
  ],
};

export const DEFAULT_CURRENT_SUBJECTS = [
  { id: 'sub-1', code: 'CS401', name: 'Data Structures & Algorithms', credits: 4, marks: 88 },
  { id: 'sub-2', code: 'CS402', name: 'Front End Engineering II', credits: 4, marks: 94 },
  { id: 'sub-3', code: 'CS403', name: 'Operating Systems', credits: 4, marks: 78 },
  { id: 'sub-4', code: 'CS404', name: 'Database Management Systems', credits: 3, marks: 85 },
  { id: 'sub-5', code: 'CS405', name: 'Computer Networks', credits: 3, marks: 81 },
];

export const DEFAULT_SEMESTER_HISTORY = [
  { semester: 'Sem I', sgpa: 8.4 },
  { semester: 'Sem II', sgpa: 8.65 },
  { semester: 'Sem III', sgpa: 8.82 },
  { semester: 'Sem IV (Est.)', sgpa: 9.05 },
];

export const DEFAULT_TASKS = [
  {
    id: 'task-1',
    title: 'Complete React Router & Redux Lab Sheet',
    subject: 'Front End Engineering II',
    deadline: '2026-12-10',
    priority: 'High',
    completed: false,
  },
  {
    id: 'task-2',
    title: 'Revise Dijkstra & Bellman-Ford Graphs',
    subject: 'Data Structures & Algorithms',
    deadline: '2026-12-12',
    priority: 'Medium',
    completed: false,
  },
  {
    id: 'task-3',
    title: 'Submit Deadlock Avoidance Assignment',
    subject: 'Operating Systems',
    deadline: '2026-12-09',
    priority: 'High',
    completed: true,
  },
  {
    id: 'task-4',
    title: 'Practice BCNF Normalization Queries',
    subject: 'Database Management Systems',
    deadline: '2026-12-14',
    priority: 'Low',
    completed: false,
  },
];

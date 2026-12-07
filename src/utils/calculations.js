/**
 * Academic calculation utilities: Attendance, 75% eligibility, Grades, SGPA & CGPA.
 */

export function calculateAttendancePercentage(attended, total) {
  if (!total || total <= 0) return 0;
  const clampedAttended = Math.max(0, Math.min(attended, total));
  return Number(((clampedAttended / total) * 100).toFixed(1));
}

export function isAttendanceSafe(attended, total, threshold = 75) {
  return calculateAttendancePercentage(attended, total) >= threshold;
}

/**
 * Exact additional consecutive classes needed to reach 75% attendance:
 * (attended + x) / (total + x) >= 0.75  =>  x >= 3*total - 4*attended
 */
export function calculateClassesNeededFor75(attended, total) {
  if (!total || total <= 0) return 0;
  if (attended / total >= 0.75) return 0;
  return Math.max(0, Math.ceil(3 * total - 4 * attended));
}

/**
 * How many upcoming classes a student can miss while staying >= 75%:
 * attended / (total + x) >= 0.75  =>  x <= (4*attended - 3*total) / 3
 */
export function calculateSafeMarginClasses(attended, total) {
  if (!total || total <= 0) return 0;
  if (attended / total < 0.75) return 0;
  return Math.max(0, Math.floor((4 * attended - 3 * total) / 3));
}

export function getGradeFromMarks(marks) {
  const score = Number(marks) || 0;
  if (score >= 90) return { grade: 'O', points: 10 };
  if (score >= 80) return { grade: 'A+', points: 9 };
  if (score >= 70) return { grade: 'A', points: 8 };
  if (score >= 60) return { grade: 'B+', points: 7 };
  if (score >= 50) return { grade: 'B', points: 6 };
  if (score >= 40) return { grade: 'C', points: 5 };
  return { grade: 'F', points: 0 };
}

export function calculateSGPA(subjects) {
  if (!Array.isArray(subjects) || subjects.length === 0) return 0;
  let totalCredits = 0;
  let weightedPoints = 0;

  for (const sub of subjects) {
    const credits = Number(sub.credits) || 0;
    const { points } = getGradeFromMarks(sub.marks);
    totalCredits += credits;
    weightedPoints += credits * points;
  }

  if (totalCredits === 0) return 0;
  return Number((weightedPoints / totalCredits).toFixed(2));
}

export function calculateCGPA(semesters) {
  if (!Array.isArray(semesters) || semesters.length === 0) return 0;
  let sum = 0;
  let count = 0;

  for (const sem of semesters) {
    const gpa = Number(sem.sgpa);
    if (!Number.isNaN(gpa) && gpa > 0) {
      sum += gpa;
      count += 1;
    }
  }

  if (count === 0) return 0;
  return Number((sum / count).toFixed(2));
}

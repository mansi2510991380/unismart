import {
  calculateAttendancePercentage,
  isAttendanceSafe,
  calculateClassesNeededFor75,
  calculateSafeMarginClasses,
  getGradeFromMarks,
  calculateSGPA,
  calculateCGPA,
} from '../utils/calculations';

describe('Attendance Calculations', () => {
  test('calculates attendance percentage accurately', () => {
    expect(calculateAttendancePercentage(15, 20)).toBe(75);
    expect(calculateAttendancePercentage(14, 20)).toBe(70);
    expect(calculateAttendancePercentage(0, 0)).toBe(0);
  });

  test('checks 75% eligibility threshold', () => {
    expect(isAttendanceSafe(15, 20)).toBe(true);
    expect(isAttendanceSafe(14, 20)).toBe(false);
  });

  test('calculates exact consecutive classes needed to reach 75%', () => {
    // 14/20 = 70%; need 4 more => 18/24 = 75%
    expect(calculateClassesNeededFor75(14, 20)).toBe(4);
    expect(calculateClassesNeededFor75(15, 20)).toBe(0);
  });

  test('calculates safe margin classes above 75%', () => {
    // 16/20 = 80%; can miss 1 => 16/21 = 76.2%
    expect(calculateSafeMarginClasses(16, 20)).toBe(1);
    expect(calculateSafeMarginClasses(14, 20)).toBe(0);
  });
});

describe('CGPA & Grade Calculations', () => {
  test('maps marks to 10-point B.Tech grades', () => {
    expect(getGradeFromMarks(95)).toEqual({ grade: 'O', points: 10 });
    expect(getGradeFromMarks(84)).toEqual({ grade: 'A+', points: 9 });
    expect(getGradeFromMarks(35)).toEqual({ grade: 'F', points: 0 });
  });

  test('calculates weighted SGPA', () => {
    const subjects = [
      { credits: 4, marks: 92 }, // 10 * 4 = 40
      { credits: 4, marks: 82 }, // 9 * 4 = 36
    ];
    expect(calculateSGPA(subjects)).toBe(9.5);
  });

  test('calculates CGPA across semesters', () => {
    const sems = [{ sgpa: 8.5 }, { sgpa: 9.0 }, { sgpa: 9.5 }];
    expect(calculateCGPA(sems)).toBe(9);
  });
});

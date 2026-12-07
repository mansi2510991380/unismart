import { createSlice } from '@reduxjs/toolkit';
import { DEFAULT_ATTENDANCE } from '../utils/defaultData';
import { loadFromStorage, saveToStorage } from '../utils/storage';

const STORAGE_KEY = 'unismart_attendance';

const attendanceSlice = createSlice({
  name: 'attendance',
  initialState: {
    subjects: loadFromStorage(STORAGE_KEY, DEFAULT_ATTENDANCE),
  },
  reducers: {
    markPresent(state, action) {
      const target = state.subjects.find((s) => s.id === action.payload);
      if (target) {
        target.attended += 1;
        target.total += 1;
        saveToStorage(STORAGE_KEY, state.subjects);
      }
    },
    markAbsent(state, action) {
      const target = state.subjects.find((s) => s.id === action.payload);
      if (target) {
        target.total += 1;
        saveToStorage(STORAGE_KEY, state.subjects);
      }
    },
    updateSubjectAttendance(state, action) {
      const { id, attended, total } = action.payload;
      const target = state.subjects.find((s) => s.id === id);
      if (target) {
        const cleanTotal = Math.max(0, Number(total) || 0);
        const cleanAttended = Math.max(0, Math.min(Number(attended) || 0, cleanTotal));
        target.attended = cleanAttended;
        target.total = cleanTotal;
        saveToStorage(STORAGE_KEY, state.subjects);
      }
    },
    addSubjectAttendance(state, action) {
      const { code, subject, faculty, attended, total } = action.payload;
      const cleanTotal = Math.max(1, Number(total) || 1);
      const cleanAttended = Math.max(0, Math.min(Number(attended) || 0, cleanTotal));
      state.subjects.push({
        id: `att-${Date.now()}`,
        code: code.trim().toUpperCase(),
        subject: subject.trim(),
        faculty: faculty.trim() || 'Department Faculty',
        attended: cleanAttended,
        total: cleanTotal,
      });
      saveToStorage(STORAGE_KEY, state.subjects);
    },
    resetAttendance(state) {
      state.subjects = DEFAULT_ATTENDANCE;
      saveToStorage(STORAGE_KEY, state.subjects);
    },
  },
});

export const {
  markPresent,
  markAbsent,
  updateSubjectAttendance,
  addSubjectAttendance,
  resetAttendance,
} = attendanceSlice.actions;

export default attendanceSlice.reducer;

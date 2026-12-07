import { createSlice } from '@reduxjs/toolkit';
import { DEFAULT_CURRENT_SUBJECTS, DEFAULT_SEMESTER_HISTORY } from '../utils/defaultData';
import { loadFromStorage, saveToStorage } from '../utils/storage';

const STORAGE_KEY = 'unismart_academics';

const saved = loadFromStorage(STORAGE_KEY, {
  subjects: DEFAULT_CURRENT_SUBJECTS,
  semesters: DEFAULT_SEMESTER_HISTORY,
});

const academicsSlice = createSlice({
  name: 'academics',
  initialState: saved,
  reducers: {
    updateSubjectMarks(state, action) {
      const { id, marks } = action.payload;
      const target = state.subjects.find((s) => s.id === id);
      if (target) {
        target.marks = Math.max(0, Math.min(100, Number(marks) || 0));
        saveToStorage(STORAGE_KEY, {
          subjects: state.subjects,
          semesters: state.semesters,
        });
      }
    },
    addAcademicSubject(state, action) {
      const { code, name, credits, marks } = action.payload;
      state.subjects.push({
        id: `sub-${Date.now()}`,
        code: code.trim().toUpperCase(),
        name: name.trim(),
        credits: Math.max(1, Math.min(6, Number(credits) || 3)),
        marks: Math.max(0, Math.min(100, Number(marks) || 0)),
      });
      saveToStorage(STORAGE_KEY, {
        subjects: state.subjects,
        semesters: state.semesters,
      });
    },
  },
});

export const { updateSubjectMarks, addAcademicSubject } = academicsSlice.actions;
export default academicsSlice.reducer;

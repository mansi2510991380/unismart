import { createSlice } from '@reduxjs/toolkit';
import { DEFAULT_TASKS } from '../utils/defaultData';
import { loadFromStorage, saveToStorage } from '../utils/storage';

const STORAGE_KEY = 'unismart_study_tasks';

const plannerSlice = createSlice({
  name: 'planner',
  initialState: {
    tasks: loadFromStorage(STORAGE_KEY, DEFAULT_TASKS),
  },
  reducers: {
    addTask(state, action) {
      const { title, subject, deadline, priority } = action.payload;
      state.tasks.unshift({
        id: `task-${Date.now()}`,
        title: title.trim(),
        subject: subject.trim(),
        deadline,
        priority: priority || 'Medium',
        completed: false,
      });
      saveToStorage(STORAGE_KEY, state.tasks);
    },
    editTask(state, action) {
      const { id, title, subject, deadline, priority } = action.payload;
      const target = state.tasks.find((t) => t.id === id);
      if (target) {
        target.title = title.trim();
        target.subject = subject.trim();
        target.deadline = deadline;
        target.priority = priority;
        saveToStorage(STORAGE_KEY, state.tasks);
      }
    },
    toggleTask(state, action) {
      const target = state.tasks.find((t) => t.id === action.payload);
      if (target) {
        target.completed = !target.completed;
        saveToStorage(STORAGE_KEY, state.tasks);
      }
    },
    deleteTask(state, action) {
      state.tasks = state.tasks.filter((t) => t.id !== action.payload);
      saveToStorage(STORAGE_KEY, state.tasks);
    },
  },
});

export const { addTask, editTask, toggleTask, deleteTask } = plannerSlice.actions;
export default plannerSlice.reducer;

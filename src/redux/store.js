import { configureStore } from '@reduxjs/toolkit';
import attendanceReducer from './attendanceSlice';
import plannerReducer from './plannerSlice';
import academicsReducer from './academicsSlice';

export const store = configureStore({
  reducer: {
    attendance: attendanceReducer,
    planner: plannerReducer,
    academics: academicsReducer,
  },
});

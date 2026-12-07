import { createSlice } from '@reduxjs/toolkit';
import { uid } from '../utils/time';
import { removeProject } from './projectsSlice';

const entriesSlice = createSlice({
  name: 'entries',
  initialState: [],
  reducers: {
    addEntry: {
      reducer: (state, { payload }) => {
        state.push(payload);
        state.sort((a, b) => b.start - a.start);
      },
      prepare: (e) => ({ payload: { id: uid(), description: '', projectId: null, billable: false, ...e } }),
    },
    updateEntry: (state, { payload }) => {
      const i = state.findIndex((e) => e.id === payload.id);
      if (i >= 0) state[i] = { ...state[i], ...payload };
      state.sort((a, b) => b.start - a.start);
    },
    removeEntry: (state, { payload: id }) => state.filter((e) => e.id !== id),
  },
  extraReducers: (b) => {
    // entries keep their time but lose the deleted project
    b.addCase(removeProject, (state, { payload: id }) => {
      state.forEach((e) => {
        if (e.projectId === id) e.projectId = null;
      });
    });
  },
});

export const { addEntry, updateEntry, removeEntry } = entriesSlice.actions;
export default entriesSlice.reducer;

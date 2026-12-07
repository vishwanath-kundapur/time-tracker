import { createSlice } from '@reduxjs/toolkit';
import { uid } from '../utils/time';

const projectsSlice = createSlice({
  name: 'projects',
  initialState: [],
  reducers: {
    addProject: {
      reducer: (state, { payload }) => {
        state.push(payload);
      },
      prepare: (p) => ({ payload: { id: uid(), client: '', billable: true, rate: 0, ...p } }),
    },
    updateProject: (state, { payload }) => {
      const i = state.findIndex((p) => p.id === payload.id);
      if (i >= 0) state[i] = { ...state[i], ...payload };
    },
    removeProject: (state, { payload: id }) => state.filter((p) => p.id !== id),
  },
});

export const { addProject, updateProject, removeProject } = projectsSlice.actions;
export default projectsSlice.reducer;

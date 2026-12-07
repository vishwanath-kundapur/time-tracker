import { createSlice } from '@reduxjs/toolkit';
import { addEntry } from './entriesSlice';

const initialState = { running: false, startedAt: null, description: '', projectId: null, billable: false };

const timerSlice = createSlice({
  name: 'timer',
  initialState,
  reducers: {
    setDraft: (state, { payload }) => ({ ...state, ...payload }),
    start: (state, { payload = {} }) => ({ ...state, ...payload, running: true, startedAt: Date.now() }),
    reset: () => initialState,
  },
});

export const { setDraft, start, reset } = timerSlice.actions;

/** Stops the timer and saves what it measured as an entry (ignores runs under a second). */
export const stopTimer = () => (dispatch, getState) => {
  const t = getState().timer;
  if (!t.running) return;
  const end = Date.now();
  if (end - t.startedAt >= 1000) {
    dispatch(addEntry({ description: t.description, projectId: t.projectId, billable: t.billable, start: t.startedAt, end }));
  }
  dispatch(reset());
};

/** Starts again with the same details as an earlier entry. */
export const continueEntry = (entry) => (dispatch, getState) => {
  if (getState().timer.running) dispatch(stopTimer());
  dispatch(start({ description: entry.description, projectId: entry.projectId, billable: entry.billable }));
};

export default timerSlice.reducer;

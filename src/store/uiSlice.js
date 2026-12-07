import { createSlice } from '@reduxjs/toolkit';

const uiSlice = createSlice({
  name: 'ui',
  initialState: { view: 'tracker' },
  reducers: {
    setView: (state, { payload }) => {
      state.view = payload;
    },
  },
});

export const { setView } = uiSlice.actions;
export default uiSlice.reducer;

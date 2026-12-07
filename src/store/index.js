import { configureStore } from '@reduxjs/toolkit';
import projects from './projectsSlice';
import entries from './entriesSlice';
import timer from './timerSlice';
import ui from './uiSlice';
import { seedProjects, makeSeedEntries } from './seed';

const KEY = 'tempo-time-tracker-v1';

const load = () => {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    /* storage unavailable: fall back to demo data */
  }
  return { projects: seedProjects, entries: makeSeedEntries() };
};

export const store = configureStore({
  reducer: { projects, entries, timer, ui },
  preloadedState: load(),
});

let saveTimer;
store.subscribe(() => {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => {
    const { projects, entries, timer } = store.getState();
    try {
      localStorage.setItem(KEY, JSON.stringify({ projects, entries, timer }));
    } catch {
      /* ignore quota / privacy-mode errors */
    }
  }, 200);
});

export const resetDemo = () => {
  try {
    localStorage.removeItem(KEY);
  } catch {
    /* ignore */
  }
  window.location.reload();
};

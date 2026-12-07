import { useEffect } from 'react';
import { useSelector } from 'react-redux';
import Layout from './components/Layout';
import TrackerView from './components/TrackerView';
import DashboardView from './components/DashboardView';
import ProjectsView from './components/ProjectsView';
import { useNow } from './hooks';
import { formatClock } from './utils/time';

const VIEWS = { tracker: TrackerView, dashboard: DashboardView, projects: ProjectsView };

export default function App() {
  const view = useSelector((s) => s.ui.view);
  const t = useSelector((s) => s.timer);
  const now = useNow(t.running);

  // show the running time in the browser tab
  useEffect(() => {
    document.title = t.running ? `${formatClock((now - t.startedAt) / 1000)} · Tempo` : 'Tempo · Time Tracker';
  }, [t.running, t.startedAt, now]);

  const View = VIEWS[view] || TrackerView;
  return (
    <Layout>
      <View />
    </Layout>
  );
}

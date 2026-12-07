import { startOfWeek, uid } from '../utils/time';

export const seedProjects = [
  { id: 'p1', name: 'Website redesign', client: 'Acme Corp', color: '#e8672c', billable: true, rate: 40 },
  { id: 'p2', name: 'HubSpot onboarding', client: 'Northwind', color: '#2c6be7', billable: true, rate: 45 },
  { id: 'p3', name: 'Mobile app', client: 'Globex', color: '#2fa57a', billable: true, rate: 40 },
  { id: 'p4', name: 'Internal', client: '', color: '#8b5cf6', billable: false, rate: 0 },
];

const tasks = {
  p1: ['Hero section build', 'Design review', 'Responsive fixes', 'Navbar animation'],
  p2: ['CRM property setup', 'Workflow testing', 'Data import', 'Client call'],
  p3: ['Login screen', 'API integration', 'Bug bash'],
  p4: ['Standup', 'Code review', 'Planning'],
};

/** Demo entries spread over the current week up to now, so the app never opens empty. */
export const makeSeedEntries = () => {
  const out = [];
  // last week plus this week up to now, so the dashboard has data even on a Monday
  const week = startOfWeek() - 7 * 864e5;
  const now = Date.now();
  let r = 7;
  const rand = () => ((r = (r * 9301 + 49297) % 233280) / 233280);
  for (let day = 0; day < 14; day++) {
    const base = week + day * 864e5;
    let t = base + 9.5 * 3600e3;
    const n = day % 7 >= 5 ? (day % 7 === 5 ? 1 : 0) : 3 + Math.floor(rand() * 2);
    for (let i = 0; i < n; i++) {
      const pid = seedProjects[Math.floor(rand() * seedProjects.length)].id;
      const len = (0.5 + rand() * 2.2) * 3600e3;
      const start = t;
      const end = t + len;
      if (end > now - 10 * 60e3) break;
      const list = tasks[pid];
      out.push({
        id: uid(),
        description: list[Math.floor(rand() * list.length)],
        projectId: pid,
        billable: seedProjects.find((p) => p.id === pid).billable,
        start,
        end,
      });
      t = end + (0.25 + rand() * 0.75) * 3600e3;
    }
  }
  return out.sort((a, b) => b.start - a.start);
};

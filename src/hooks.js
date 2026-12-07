import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';

/** Re-renders every `ms` while `active`; returns the current time. */
export const useNow = (active = true, ms = 1000) => {
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    if (!active) return undefined;
    const id = setInterval(() => setNow(Date.now()), ms);
    return () => clearInterval(id);
  }, [active, ms]);
  return now;
};

export const useProjectMap = () => {
  const projects = useSelector((s) => s.projects);
  const map = {};
  projects.forEach((p) => {
    map[p.id] = p;
  });
  return map;
};

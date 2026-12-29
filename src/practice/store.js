// A haladás csak a böngészőben van meg (localStorage). Ha az nem elérhető, a lap bezárásáig a memóriában.
const KEY = 'practice:v1';
let memory = {};
const read = () => { try { return JSON.parse(localStorage.getItem(KEY)) ?? {}; } catch { return memory; } };
export const all = read;
export const get = (id) => read()[id] ?? {};
export function set(id, change) {
  const data = read();
  data[id] = { ...data[id], ...change };
  memory = data;
  try { localStorage.setItem(KEY, JSON.stringify(data)); } catch { /* privát mód */ }
}
export function clear() {
  memory = {};
  try { localStorage.removeItem(KEY); } catch { /* privát mód */ }
}

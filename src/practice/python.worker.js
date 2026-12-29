// A Python-gyakorlók külön szálon futnak: végtelen ciklusnál a lap leállíthatja az egész szálat.
import harness from './harness.py';

let ready;
async function start() {
  const base = new URL('runtime/pyodide/', self.location.href).href;
  const { loadPyodide } = await import(/* @vite-ignore */ `${base}pyodide.mjs`);
  const python = await loadPyodide({ indexURL: base });
  python.runPython(harness);
  return python;
}
self.onmessage = async ({ data: { id, type, payload } }) => {
  try {
    const python = await (ready ??= start());
    if (type === 'load') return self.postMessage({ id, result: true });
    self.postMessage({ id, started: true });
    const action = python.globals.get(type === 'run' ? 'practice_run' : 'practice_check');
    self.postMessage({ id, result: JSON.parse(action(JSON.stringify(payload))) });
  } catch (error) {
    self.postMessage({ id, failure: String(error.message ?? error) });
  }
};

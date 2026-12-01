/* PL-1 worker: runs programs off the main thread so the knobs stay smooth */
importScripts('core.js', 'programs.js');
self.onmessage = (e) => {
  const job = e.data;
  try {
    const r = self.PL.generate(job);
    const paths = r.paths.map(p => ({ layer: p.layer, pts: Float32Array.from(p.pts) }));
    self.postMessage({ id: job.id, paths, stats: r.stats }, paths.map(p => p.pts.buffer));
  } catch (err) {
    self.postMessage({ id: job.id, error: String(err && err.message || err) });
  }
};

// Based on clock times, not ticks, so it survives refreshes and background tabs.
export const elapsedMs = (timer, now = Date.now()) =>
  timer.accumulatedMs + (timer.startedAt ? Math.max(0, now - timer.startedAt) : 0);

export const pauseTimer = (timer, now = Date.now()) => ({
  ...timer,
  accumulatedMs: elapsedMs(timer, now),
  startedAt: null,
});

export const resumeTimer = (timer, now = Date.now()) =>
  timer.startedAt ? timer : { ...timer, startedAt: now };

export const formatElapsed = (ms) => {
  const total = Math.floor(ms / 1000);
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = String(total % 60).padStart(2, '0');
  return h ? `${h}:${String(m).padStart(2, '0')}:${s}` : `${m}:${s}`;
};

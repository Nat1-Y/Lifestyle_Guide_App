import { useEffect, useRef, useState } from 'react';
import { Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { playChime, primeAudio, startNoise, stopNoise } from '../utils/audio';
import { elapsedMs, formatElapsed } from '../utils/timer';
import { useNow } from '../hooks/useAppData';
import Dialog from './Dialog';

const RADIUS = 88;
const LENGTH = 2 * Math.PI * RADIUS;

// Keeps the screen on while the timer runs, where the browser supports it.
const useWakeLock = (active) => {
  useEffect(() => {
    if (!active || !navigator.wakeLock) return undefined;
    let lock = null;
    let done = false;
    const request = async () => {
      if (document.visibilityState !== 'visible') return;
      try {
        const next = await navigator.wakeLock.request('screen');
        if (done) next.release();
        else lock = next;
      } catch { /* refused, for example on low battery */ }
    };
    request();
    document.addEventListener('visibilitychange', request);
    return () => {
      done = true;
      document.removeEventListener('visibilitychange', request);
      lock?.release();
    };
  }, [active]);
};

// Stays mounted while minimised so the sound and the goal chime carry on.
const ReadingTimer = ({ timer, book, open, onOpen, onMinimise, onToggle, onFinish, onDiscard }) => {
  const running = Boolean(timer.startedAt);
  const now = useNow(running);
  const [sound, setSound] = useState(false);
  const [confirming, setConfirming] = useState(false);

  const elapsed = elapsedMs(timer, now);
  const goalMs = timer.goalMinutes * 60000;
  const reached = elapsed >= goalMs;
  const wasReached = useRef(reached);

  useEffect(() => {
    if (reached && !wasReached.current) playChime();
    wasReached.current = reached;
  }, [reached]);

  useEffect(() => {
    if (sound && running) startNoise();
    else stopNoise();
  }, [sound, running]);
  useEffect(() => stopNoise, []);

  useWakeLock(running);

  if (!open) {
    return (
      <button
        type="button"
        onClick={onOpen}
        className="flex min-h-[48px] w-full items-center justify-between gap-4 bg-amber px-4 py-2 text-left font-medium text-[#2C2C2C]"
      >
        <span className="truncate">{running ? 'Reading' : 'Paused'}: {book.title}</span>
        <span className="tabular-nums">{formatElapsed(elapsed)}</span>
      </button>
    );
  }

  return (
    <Dialog title={book.title} onClose={onMinimise}>
      <div className="relative mx-auto mb-6 w-48">
        <svg viewBox="0 0 192 192" className="-rotate-90" aria-hidden="true">
          <circle cx="96" cy="96" r={RADIUS} strokeWidth="8" fill="none" className="stroke-line" />
          <circle
            cx="96" cy="96" r={RADIUS} strokeWidth="8" fill="none" strokeLinecap="round"
            className="stroke-chart"
            strokeDasharray={LENGTH}
            strokeDashoffset={LENGTH * (1 - Math.min(1, elapsed / goalMs))}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span role="timer" className="text-4xl font-semibold tabular-nums">{formatElapsed(elapsed)}</span>
          <span className="mt-1 text-sm text-muted">
            {reached ? 'Goal reached' : `Goal: ${timer.goalMinutes} min`}
          </span>
        </div>
      </div>

      <div className="mb-3 grid grid-cols-2 gap-3">
        <button type="button" className="btn" onClick={() => { primeAudio(); onToggle(); }}>
          {running ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
          {running ? 'Pause' : 'Resume'}
        </button>
        <button type="button" className="btn" aria-pressed={sound} onClick={() => { primeAudio(); setSound(!sound); }}>
          {sound ? <Volume2 className="h-5 w-5" /> : <VolumeX className="h-5 w-5" />}
          {sound ? 'Sound on' : 'Sound off'}
        </button>
      </div>
      <button type="button" className="btn btn-main w-full" onClick={onFinish}>Finish session</button>

      <div className="mt-3 text-center">
        {confirming ? (
          <p className="text-sm">
            Discard this session?{' '}
            <button type="button" className="link ml-2 text-danger" onClick={onDiscard}>Discard</button>
            <button type="button" className="link ml-4" onClick={() => setConfirming(false)}>Keep</button>
          </p>
        ) : (
          <button type="button" className="link text-muted" onClick={() => setConfirming(true)}>Discard session</button>
        )}
      </div>
    </Dialog>
  );
};

export default ReadingTimer;

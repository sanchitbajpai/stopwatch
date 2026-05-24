import { useEffect, useMemo, useState } from 'react';
import Controls from './Controls.jsx';
import { formatTime } from './TimeDisplay.jsx';

function createLapLabel(ms, index) {
  const hours = String(Math.floor(ms / 3600000)).padStart(2, '0');
  const minutes = String(Math.floor((ms % 3600000) / 60000)).padStart(2, '0');
  const seconds = String(Math.floor((ms % 60000) / 1000)).padStart(2, '0');
  const milliseconds = String(ms % 1000).padStart(3, '0');
  return `Lap ${index + 1} - ${hours}:${minutes}:${seconds}:${milliseconds}`;
}

function Stopwatch({ darkMode }) {
  const [elapsed, setElapsed] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [laps, setLaps] = useState([]);
  const [startTime, setStartTime] = useState(null);

  useEffect(() => {
    if (!isRunning) {
      return undefined;
    }

    const interval = setInterval(() => {
      setElapsed(prev => prev + 10);
    }, 10);

    return () => clearInterval(interval);
  }, [isRunning]);

  const handleStart = () => {
    if (elapsed === 0 && !isRunning) {
      setStartTime(Date.now());
    }
    setIsRunning(true);
  };

  const handlePause = () => setIsRunning(false);

  const handleReset = () => {
    setIsRunning(false);
    setElapsed(0);
    setLaps([]);
    setStartTime(null);
  };

  const handleLap = () => {
    if (!isRunning) return;
    setLaps(prev => [createLapLabel(elapsed, prev.length), ...prev]);
  };

  const subtitle = useMemo(() => (isRunning ? 'Running' : elapsed ? 'Paused' : 'Ready'), [elapsed, isRunning]);

  return (
    <section className={`rounded-3xl border border-slate-200 bg-white p-6 shadow-soft transition dark:border-slate-700 dark:bg-slate-900 ${darkMode ? 'shadow-slate-800/40' : ''}`}>
      <div className="mb-6 flex items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-semibold">Stopwatch</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">{subtitle} • {laps.length} laps</p>
        </div>
        <button
          onClick={handleLap}
          disabled={!isRunning}
          className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
        >
          Lap
        </button>
      </div>

      <div className="rounded-[2rem] bg-slate-950 p-8 text-center text-white shadow-xl">
        <div className="text-5xl font-semibold tracking-tight sm:text-6xl">{formatTime(elapsed)}</div>
        <p className="mt-3 text-sm text-slate-300">Hours : Minutes : Seconds : Milliseconds</p>
      </div>

      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <Controls
          onStart={handleStart}
          onPause={handlePause}
          onReset={handleReset}
          isRunning={isRunning}
          canStart={true}
        />
        <p className="text-sm text-slate-500 dark:text-slate-400">Use the lap button while running to capture split times.</p>
      </div>

      {laps.length > 0 && (
        <div className="mt-6 rounded-3xl bg-slate-50 p-4 dark:bg-slate-950">
          <h3 className="mb-3 text-lg font-semibold">Lap History</h3>
          <ul className="flex max-h-48 flex-col gap-3 overflow-y-auto pr-2 text-sm text-slate-700 dark:text-slate-300">
            {laps.map((lap, index) => (
              <li key={index} className="rounded-2xl bg-white/90 p-3 shadow-sm dark:bg-slate-900/90">
                {lap}
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}

export default Stopwatch;

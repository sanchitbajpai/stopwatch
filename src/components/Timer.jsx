import { useEffect, useMemo, useState } from 'react';
import Controls from './Controls.jsx';

const formatTwo = value => String(value).padStart(2, '0');
const formatThree = value => String(value).padStart(3, '0');

function computeMilliseconds(hours, minutes, seconds) {
  return hours * 3600000 + minutes * 60000 + seconds * 1000;
}

function playCompletionTone() {
  const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  const oscillator = audioCtx.createOscillator();
  const gain = audioCtx.createGain();

  oscillator.type = 'triangle';
  oscillator.frequency.value = 880;
  gain.gain.value = 0.18;

  oscillator.connect(gain);
  gain.connect(audioCtx.destination);
  oscillator.start();
  oscillator.stop(audioCtx.currentTime + 0.5);
}

function formatDuration(ms) {
  const hours = Math.floor(ms / 3600000);
  const minutes = Math.floor((ms % 3600000) / 60000);
  const seconds = Math.floor((ms % 60000) / 1000);
  const milliseconds = ms % 1000;

  return `${formatTwo(hours)}:${formatTwo(minutes)}:${formatTwo(seconds)}:${formatThree(milliseconds)}`;
}

function Timer({ darkMode }) {
  const [inputHours, setInputHours] = useState(0);
  const [inputMinutes, setInputMinutes] = useState(1);
  const [inputSeconds, setInputSeconds] = useState(0);
  const [remaining, setRemaining] = useState(60000);
  const [isRunning, setIsRunning] = useState(false);
  const [completed, setCompleted] = useState(false);

  const targetMilliseconds = useMemo(
    () => computeMilliseconds(Number(inputHours), Number(inputMinutes), Number(inputSeconds)),
    [inputHours, inputMinutes, inputSeconds]
  );

  useEffect(() => {
    if (!isRunning) {
      return undefined;
    }

    const interval = setInterval(() => {
      setRemaining(prev => {
        if (prev <= 10) {
          clearInterval(interval);
          setIsRunning(false);
          setCompleted(true);
          playCompletionTone();
          setTimeout(() => alert("Time's Up!"), 50);
          return 0;
        }
        return prev - 10;
      });
    }, 10);

    return () => clearInterval(interval);
  }, [isRunning]);

  const handleStart = () => {
    if (remaining === 0) {
      setRemaining(targetMilliseconds);
      setCompleted(false);
    }
    if (targetMilliseconds > 0) {
      setIsRunning(true);
    }
  };

  const handlePause = () => {
    setIsRunning(false);
  };

  const handleReset = () => {
    setIsRunning(false);
    setCompleted(false);
    setRemaining(targetMilliseconds);
  };

  const handleClear = () => {
    setIsRunning(false);
    setCompleted(false);
    setRemaining(0);
    setInputHours(0);
    setInputMinutes(0);
    setInputSeconds(0);
  };

  useEffect(() => {
    setRemaining(targetMilliseconds);
  }, [targetMilliseconds]);

  const progress = targetMilliseconds > 0 ? 1 - remaining / targetMilliseconds : 0;
  const radius = 86;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - progress);

  return (
    <section className={`rounded-3xl border border-slate-200 bg-white p-6 shadow-soft transition dark:border-slate-700 dark:bg-slate-900 ${darkMode ? 'shadow-slate-800/40' : ''}`}>
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-semibold">Timer</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">Countdown to zero with custom hours, minutes, and seconds.</p>
        </div>
        <button
          onClick={handleClear}
          className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
        >
          Clear time
        </button>
      </div>

      <div className="grid gap-4 rounded-[2rem] bg-slate-950 p-6 text-white shadow-xl sm:grid-cols-2 sm:items-center">
        <div className="space-y-4">
          <div className="grid grid-cols-3 gap-3">
            {[
              { label: 'Hours', value: inputHours, setter: setInputHours, max: 23 },
              { label: 'Minutes', value: inputMinutes, setter: setInputMinutes, max: 59 },
              { label: 'Seconds', value: inputSeconds, setter: setInputSeconds, max: 59 },
            ].map(({ label, value, setter, max }) => (
              <label key={label} className="block">
                <span className="mb-2 block text-sm text-slate-300">{label}</span>
                <input
                  type="number"
                  min="0"
                  max={max}
                  value={value}
                  onChange={e => {
                    let next = Number(e.target.value);
                    if (next < 0) next = 0;
                    if (next > max) next = max;
                    setter(next);
                  }}
                  className="w-full rounded-3xl border border-slate-700 bg-slate-900 px-4 py-3 text-lg text-white outline-none transition focus:border-sky-400"
                />
              </label>
            ))}
          </div>
          <div className="rounded-3xl bg-slate-800 p-6 text-center">
            <p className="text-sm uppercase tracking-[0.25em] text-slate-400">Current Countdown</p>
            <p className="mt-4 text-5xl font-semibold tracking-tight">{formatDuration(remaining)}</p>
          </div>
        </div>

        <div className="flex flex-col items-center justify-center gap-6">
          <div className="relative flex h-32 w-32 items-center justify-center rounded-full border-8 border-sky-500 bg-white shadow-lg sm:h-56 sm:w-56">
            <svg className="absolute inset-0 h-full w-full rotate-[-90deg]" viewBox="0 0 200 200">
              <circle cx="100" cy="100" r={radius} className="stroke-slate-200 fill-none stroke-[16]" />
              <circle
                cx="100"
                cy="100"
                r={radius}
                className="stroke-sky-500 fill-none stroke-[16] transition-all duration-300"
                strokeDasharray={circumference}
                strokeDashoffset={dashOffset}
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center rounded-full bg-slate-950/90">
              <span className="text-xl font-semibold text-white sm:text-2xl">{Math.round(progress * 100)}%</span>
            </div>
          </div>
          <p className="max-w-xs text-center text-sm text-slate-300">Progress ring updates while the timer is active and shows your countdown progress visually.</p>
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <Controls
          onStart={handleStart}
          onPause={handlePause}
          onReset={handleReset}
          isRunning={isRunning}
          canStart={remaining > 0}
        />
        <p className="text-sm text-slate-500 dark:text-slate-400">{completed ? 'Completed! Time is up.' : isRunning ? 'Timer is active.' : 'Ready to start.'}</p>
      </div>
    </section>
  );
}

export default Timer;

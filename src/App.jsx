import { useState } from 'react';
import Stopwatch from './components/Stopwatch.jsx';
import Timer from './components/Timer.jsx';

function App() {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className={darkMode ? 'min-h-screen bg-slate-950 text-slate-100' : 'min-h-screen bg-slate-100 text-slate-900'}>
      <div className="mx-auto flex min-h-screen max-w-6xl flex-col gap-8 px-6 py-10 lg:px-12">
        <header className="flex flex-col gap-4 rounded-3xl bg-white/80 p-6 shadow-soft backdrop-blur-xl dark:bg-slate-900/90">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-indigo-500 font-semibold uppercase tracking-[0.25em]">React Stopwatch & Timer</p>
              <h1 className="mt-3 text-3xl font-semibold sm:text-4xl">Build a fast, polished time management mini app</h1>
            </div>
            <button
              onClick={() => setDarkMode(prev => !prev)}
              className="inline-flex items-center justify-center rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-medium text-slate-900 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
            >
              {darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            </button>
          </div>
          <p className="max-w-3xl leading-7 text-slate-600 dark:text-slate-300">
            Use the timer to count down custom durations, and the stopwatch to measure elapsed time. Includes responsive styling, controls for start/pause/reset, lap tracking, and smooth state handling.
          </p>
        </header>

        <main className="grid gap-8 lg:grid-cols-2">
          <Stopwatch darkMode={darkMode} />
          <Timer darkMode={darkMode} />
        </main>
      </div>
    </div>
  );
}

export default App;

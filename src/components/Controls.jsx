function Controls({ onStart, onPause, onReset, isRunning, canStart = true, className = '' }) {
  return (
    <div className={`flex flex-wrap gap-3 ${className}`}>
      <button
        onClick={isRunning ? onPause : onStart}
        className="rounded-2xl bg-gradient-to-r from-indigo-500 to-sky-500 px-5 py-3 text-sm font-semibold text-white transition hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-50"
        disabled={!canStart && !isRunning}
      >
        {isRunning ? 'Pause' : 'Start'}
      </button>
      <button
        onClick={onReset}
        className="rounded-2xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-slate-300 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
      >
        Reset
      </button>
    </div>
  );
}

export default Controls;

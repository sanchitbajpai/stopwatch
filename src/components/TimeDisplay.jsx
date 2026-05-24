function pad(number, digits = 2) {
  return String(number).padStart(digits, '0');
}

function formatTime(milliseconds) {
  const hours = Math.floor(milliseconds / 3600000);
  const minutes = Math.floor((milliseconds % 3600000) / 60000);
  const seconds = Math.floor((milliseconds % 60000) / 1000);
  const ms = milliseconds % 1000;

  return `${pad(hours)}:${pad(minutes)}:${pad(seconds)}:${pad(ms, 3)}`;
}

export { pad, formatTime };

export default function TimeDisplay({ label, value }) {
  return (
    <div className="rounded-3xl bg-slate-100 p-6 text-center shadow-sm dark:bg-slate-800">
      <p className="mb-4 text-sm uppercase tracking-[0.35em] text-slate-500 dark:text-slate-300">{label}</p>
      <div className="text-4xl font-semibold tracking-wide text-slate-950 dark:text-slate-100 sm:text-5xl">{formatTime(value)}</div>
    </div>
  );
}

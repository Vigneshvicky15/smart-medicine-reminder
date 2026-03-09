import React from "react";

function Tracker({ dateKey, medicines, dayStatuses, onToggle }) {
  if (!medicines.length) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-200 bg-slate-50/60 px-4 py-6 text-center text-sm text-slate-500">
        Add medicines to start tracking your daily doses.
      </div>
    );
  }

  return (
    <section className="space-y-3 rounded-2xl bg-white/80 p-4 shadow-sm ring-1 ring-slate-200">
      <div className="flex items-center justify-between gap-2">
        <div>
          <h2 className="text-sm font-semibold tracking-tight text-slate-900">
            Today&apos;s tracker
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            Tap to mark each dose as taken or missed for <span className="font-medium">{dateKey}</span>.
          </p>
        </div>
      </div>
      <ul className="space-y-2">
        {medicines.map((med) => {
          const status = dayStatuses?.[med.id] || "pending";
          const isTaken = status === "taken";
          const isMissed = status === "missed";
          return (
            <li
              key={med.id}
              className="flex items-center justify-between gap-3 rounded-2xl bg-slate-50/80 px-3 py-2 text-sm shadow-sm ring-1 ring-slate-200 transition-all duration-200 ease-out hover:-translate-y-0.5 hover:bg-slate-50 hover:shadow-md"
            >
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-slate-900">
                  {med.name}
                </p>
                <p className="text-xs text-slate-500">
                  {med.dose} &middot; <span className="font-medium">{med.time}</span>
                </p>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() =>
                    onToggle(dateKey, med.id, isTaken ? "pending" : "taken")
                  }
                  className={`inline-flex items-center rounded-full border px-2.5 py-1 text-[11px] font-semibold shadow-sm transition-transform duration-150 ease-out focus:outline-none focus:ring-2 focus:ring-success-500 focus:ring-offset-1 ${
                    isTaken
                      ? "border-success-500 bg-success-500 text-white hover:bg-success-500/90 hover:scale-105"
                      : "border-slate-200 bg-white text-slate-700 hover:border-success-200 hover:bg-success-50 hover:scale-105"
                  }`}
                >
                  Taken
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onToggle(dateKey, med.id, isMissed ? "pending" : "missed")
                  }
                  className={`inline-flex items-center rounded-full border px-2.5 py-1 text-[11px] font-semibold shadow-sm transition-transform duration-150 ease-out focus:outline-none focus:ring-2 focus:ring-danger-500 focus:ring-offset-1 ${
                    isMissed
                      ? "border-danger-500 bg-danger-500 text-white hover:bg-danger-500/90 hover:scale-105"
                      : "border-slate-200 bg-white text-slate-700 hover:border-danger-200 hover:bg-danger-50 hover:scale-105"
                  }`}
                >
                  Missed
                </button>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

export default Tracker;


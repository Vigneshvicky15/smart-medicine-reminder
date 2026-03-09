import React from "react";

function statusChip(status) {
  if (status === "taken") {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-success-500/10 px-2 py-0.5 text-[11px] font-medium text-success-500">
        <span className="h-1.5 w-1.5 rounded-full bg-success-500" />
        Taken
      </span>
    );
  }
  if (status === "missed") {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-danger-500/10 px-2 py-0.5 text-[11px] font-medium text-danger-500">
        <span className="h-1.5 w-1.5 rounded-full bg-danger-500" />
        Missed
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600">
      <span className="h-1.5 w-1.5 rounded-full bg-slate-400" />
      Pending
    </span>
  );
}

function formatRepeatDays(repeatDays) {
  if (!repeatDays || repeatDays.length === 0) return "No days selected";
  if (repeatDays.length === 7) return "Every day";
  return repeatDays.join(" · ");
}

function MedicineList({ medicines, todayStatuses, onEdit, onDelete }) {
  if (!medicines.length) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-200 bg-slate-50/60 px-4 py-6 text-center text-sm text-slate-500">
        No medicines added yet. Create your first schedule to get started.
      </div>
    );
  }

  return (
    <ul className="space-y-3">
      {medicines.map((med, index) => {
        const status = todayStatuses?.[med.id] || "pending";
        return (
          <li
            key={med.id}
            className="group flex items-start gap-3 rounded-2xl bg-white/80 p-3 shadow-sm ring-1 ring-slate-200/80 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-white hover:shadow-md hover:ring-primary-100 motion-safe:animate-[fadeInUp_0.35s_ease-out_forwards]"
            style={{ animationDelay: `${index * 40}ms` }}
          >
            <div className="mt-1.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-2xl bg-primary-50 text-xs font-semibold text-primary-600 ring-1 ring-primary-100">
              {med.name.charAt(0).toUpperCase()}
            </div>
            <div className="flex min-w-0 flex-1 flex-col gap-1">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-slate-900">
                    {med.name}
                  </p>
                  <p className="text-xs text-slate-500">
                    {med.dose} &middot;{" "}
                    <span className="font-medium text-slate-700">
                      {med.time || "—"}
                    </span>
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  {statusChip(status)}
                </div>
              </div>
              <p className="text-xs text-slate-500">
                {formatRepeatDays(med.repeatDays)}
              </p>
              {med.notes && (
                <p className="text-xs text-slate-500">{med.notes}</p>
              )}
              <div className="mt-1 flex items-center justify-end gap-1.5">
                <button
                  type="button"
                  onClick={() => onEdit(med)}
                  className="inline-flex items-center rounded-full border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-medium text-slate-700 shadow-sm transition-transform duration-150 ease-out hover:scale-105 hover:border-primary-200 hover:bg-primary-50/80 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-1"
                >
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => onDelete(med)}
                  className="inline-flex items-center rounded-full border border-danger-200 bg-danger-50/60 px-2.5 py-1 text-[11px] font-medium text-danger-600 shadow-sm transition-transform duration-150 ease-out hover:scale-105 hover:border-danger-300 hover:bg-danger-50 focus:outline-none focus:ring-2 focus:ring-danger-500 focus:ring-offset-1"
                >
                  Delete
                </button>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

export default MedicineList;


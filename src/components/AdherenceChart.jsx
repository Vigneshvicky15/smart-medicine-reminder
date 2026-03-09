import React, { useMemo } from "react";
import { getLastDaysKeys } from "../utils/dateUtils";

function AdherenceChart({ medicines, tracker }) {
  const last7 = useMemo(() => getLastDaysKeys(7), []);

  const data = useMemo(() => {
    if (!medicines.length) return [];
    return medicines.map((med) => {
      let taken = 0;
      let total = 0;
      last7.forEach((dayKey) => {
        const status = tracker[dayKey]?.[med.id];
        if (status) {
          total += 1;
          if (status === "taken") taken += 1;
        }
      });
      const pct = total === 0 ? 0 : Math.round((taken / total) * 100);
      return {
        id: med.id,
        name: med.name,
        percentage: pct,
      };
    });
  }, [medicines, tracker, last7]);

  if (!data.length) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-200 bg-slate-50/60 px-4 py-6 text-center text-sm text-slate-500">
        Track your doses to see weekly adherence here.
      </div>
    );
  }

  return (
    <section className="space-y-3 rounded-2xl bg-white/80 p-4 shadow-sm ring-1 ring-slate-200">
      <div className="flex items-center justify-between gap-2">
        <div>
          <h2 className="text-sm font-semibold tracking-tight text-slate-900">
            Weekly adherence
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            Percentage of taken doses for each medicine over the last 7 tracked days.
          </p>
        </div>
      </div>
      <div className="space-y-2">
        {data.map((item) => (
          <div key={item.id} className="space-y-1">
            <div className="flex items-center justify-between text-xs text-slate-600">
              <span className="truncate font-medium text-slate-800">
                {item.name}
              </span>
              <span className="tabular-nums">{item.percentage}%</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-slate-100">
              <div
                className={`h-full rounded-full ${
                  item.percentage >= 80
                    ? "bg-success-500"
                    : item.percentage >= 50
                    ? "bg-primary-500"
                    : "bg-danger-500"
                } transition-all duration-300 ease-out`}
                style={{ width: `${item.percentage}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default AdherenceChart;


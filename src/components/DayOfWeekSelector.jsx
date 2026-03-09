import React from "react";

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

function DayOfWeekSelector({ value, onChange }) {
  const toggleDay = (day) => {
    if (value.includes(day)) {
      onChange(value.filter((d) => d !== day));
    } else {
      onChange([...value, day]);
    }
  };

  return (
    <div className="flex flex-wrap gap-1.5">
      {DAYS.map((day) => {
        const isActive = value.includes(day);
        return (
          <button
            key={day}
            type="button"
            onClick={() => toggleDay(day)}
            className={`inline-flex h-8 min-w-[2.2rem] items-center justify-center rounded-full border text-xs font-medium transition-all duration-150 ease-out focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-1 ${
              isActive
                ? "border-primary-500 bg-primary-500 text-white shadow-sm hover:bg-primary-500/90"
                : "border-slate-200 bg-white text-slate-700 hover:border-primary-200 hover:bg-primary-50"
            }`}
            aria-pressed={isActive}
          >
            {day.charAt(0)}
            <span className="hidden sm:inline-block sm:ml-0.5">{day.slice(1)}</span>
          </button>
        );
      })}
    </div>
  );
}

export default DayOfWeekSelector;


import React, { useEffect, useState } from "react";
import DayOfWeekSelector from "./DayOfWeekSelector";

/**
 * Form used for both creating and editing medicines.
 */
function MedicineForm({ initialValue, onSubmit, onCancel }) {
  const [name, setName] = useState("");
  const [dose, setDose] = useState("");
  const [time, setTime] = useState("");
  const [hour12, setHour12] = useState("8");
  const [minute, setMinute] = useState("00");
  const [ampm, setAmpm] = useState("AM");
  const [repeatDays, setRepeatDays] = useState([]);
  const [notes, setNotes] = useState("");
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialValue) {
      setName(initialValue.name || "");
      setDose(initialValue.dose || "");
      const t = initialValue.time || "";
      setTime(t);
      if (t && t.includes(":")) {
        const [hStr, mStr] = t.split(":");
        const h = parseInt(hStr, 10);
        if (!Number.isNaN(h)) {
          const nextAmpm = h >= 12 ? "PM" : "AM";
          const h12 = h % 12 || 12;
          setHour12(String(h12));
          setAmpm(nextAmpm);
          setMinute(mStr);
        }
      }
      setRepeatDays(initialValue.repeatDays || []);
      setNotes(initialValue.notes || "");
    }
  }, [initialValue]);

  useEffect(() => {
    const hNum = parseInt(hour12, 10);
    if (Number.isNaN(hNum)) return;
    let h24 = hNum % 12;
    if (ampm === "PM") h24 += 12;
    const hh = String(h24).padStart(2, "0");
    const mm = String(minute).padStart(2, "0");
    setTime(`${hh}:${mm}`);
  }, [hour12, minute, ampm]);

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = {};
    if (!name.trim()) nextErrors.name = "Medicine name is required.";
    if (!dose.trim()) nextErrors.dose = "Dose is required.";
    if (!time) nextErrors.time = "Time is required.";
    if (repeatDays.length === 0) nextErrors.repeatDays = "Select at least one day.";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    onSubmit({
      ...(initialValue || {}),
      name: name.trim(),
      dose: dose.trim(),
      time,
      repeatDays,
      notes: notes.trim(),
    });
  };

  const isEditing = Boolean(initialValue?.id);

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-2xl bg-white/80 p-4 shadow-sm ring-1 ring-slate-200"
    >
      <div className="flex items-baseline justify-between gap-2">
        <div>
          <h2 className="text-sm font-semibold tracking-tight text-slate-900">
            {isEditing ? "Edit medicine schedule" : "Add medicine schedule"}
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            Set up when and how often you should take this medicine.
          </p>
        </div>
        {onCancel && isEditing && (
          <button
            type="button"
            onClick={onCancel}
            className="text-xs font-medium text-slate-500 transition-colors hover:text-slate-700"
          >
            Cancel edit
          </button>
        )}
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label className="text-xs font-medium text-slate-700">
            Medicine name
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Vitamin D"
            className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm transition focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-1"
          />
          {errors.name && (
            <p className="text-xs text-danger-500">{errors.name}</p>
          )}
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-medium text-slate-700">Dose</label>
          <input
            type="text"
            value={dose}
            onChange={(e) => setDose(e.target.value)}
            placeholder="e.g. 1 tablet"
            className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm transition focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-1"
          />
          {errors.dose && (
            <p className="text-xs text-danger-500">{errors.dose}</p>
          )}
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_auto]">
        <div className="space-y-1.5">
          <label className="text-xs font-medium text-slate-700">
            Time of day
          </label>
          <div className="flex items-center gap-2">
            <select
              value={hour12}
              onChange={(e) => setHour12(e.target.value)}
              className="w-16 rounded-xl border border-slate-200 bg-white px-2 py-1.5 text-sm text-slate-900 shadow-sm focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-1"
            >
              {Array.from({ length: 12 }, (_, i) => String(i + 1)).map((h) => (
                <option key={h} value={h}>
                  {h}
                </option>
              ))}
            </select>
            <span className="text-slate-400">:</span>
            <select
              value={minute}
              onChange={(e) => setMinute(e.target.value)}
              className="w-16 rounded-xl border border-slate-200 bg-white px-2 py-1.5 text-sm text-slate-900 shadow-sm focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-1"
            >
              {["00", "15", "30", "45"].map((m) => (
                <option key={m} value={m}>
                  {m}
                </option>
              ))}
            </select>
            <select
              value={ampm}
              onChange={(e) => setAmpm(e.target.value)}
              className="w-18 rounded-xl border border-slate-200 bg-white px-2 py-1.5 text-xs font-semibold text-slate-900 shadow-sm focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-1"
            >
              <option value="AM">AM</option>
              <option value="PM">PM</option>
            </select>
          </div>
          {errors.time && (
            <p className="text-xs text-danger-500">{errors.time}</p>
          )}
        </div>
        <div className="space-y-1.5">
          <label className="text-xs font-medium text-slate-700">
            Repeat days
          </label>
          <DayOfWeekSelector value={repeatDays} onChange={setRepeatDays} />
          {errors.repeatDays && (
            <p className="text-xs text-danger-500">{errors.repeatDays}</p>
          )}
        </div>
      </div>

      <div className="space-y-1.5">
        <label className="text-xs font-medium text-slate-700">
          Notes <span className="font-normal text-slate-400">(optional)</span>
        </label>
        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          rows={2}
          placeholder="e.g. Take with food, avoid after 9pm."
          className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm transition focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-1"
        />
      </div>

      <div className="flex items-center justify-end gap-2 pt-1">
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="inline-flex items-center rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 shadow-sm transition-transform duration-150 ease-out hover:scale-105 hover:border-slate-300 hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-slate-300 focus:ring-offset-1"
          >
            Cancel
          </button>
        )}
        <button
          type="submit"
          className="inline-flex items-center rounded-full bg-primary-600 px-4 py-1.5 text-xs font-semibold text-white shadow-sm shadow-primary-600/40 transition-transform duration-150 ease-out hover:scale-105 hover:bg-primary-600/90 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-1"
        >
          {isEditing ? "Save changes" : "Add medicine"}
        </button>
      </div>
    </form>
  );
}

export default MedicineForm;


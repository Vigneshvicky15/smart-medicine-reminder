import React, { useEffect, useMemo, useState } from "react";
import { readJson, writeJson } from "./utils/storage";
import { getTodayKey } from "./utils/dateUtils";
import Header from "./components/Header";
import Footer from "./components/Footer";
import MedicineForm from "./components/MedicineForm";
import MedicineList from "./components/MedicineList";
import Tracker from "./components/Tracker";
import NotificationBanner from "./components/NotificationBanner";
import BrowserNotificationManager from "./components/BrowserNotificationManager";
import AdherenceChart from "./components/AdherenceChart";
import Modal from "./components/Modal";

const SCHEDULES_KEY = "smart-meds:schedules";
const TRACKER_KEY = "smart-meds:tracker";
const EMERGENCY_KEY = "smart-meds:emergency-contact";

function App() {
  const [medicines, setMedicines] = useState([]);
  const [tracker, setTracker] = useState({});
  const [storageWarning, setStorageWarning] = useState(false);
  const [editingMedicine, setEditingMedicine] = useState(null);
  const [pendingDelete, setPendingDelete] = useState(null);
  const [emergencyOpen, setEmergencyOpen] = useState(false);
  const [emergencyContact, setEmergencyContact] = useState({
    label: "Emergency services",
    number: "112",
  });

  useEffect(() => {
    try {
      const storedSchedules = readJson(SCHEDULES_KEY, []);
      const storedTracker = readJson(TRACKER_KEY, {});
      const storedEmergency = readJson(EMERGENCY_KEY, null);
      setMedicines(storedSchedules);
      setTracker(storedTracker);
      if (storedEmergency && storedEmergency.number) {
        setEmergencyContact(storedEmergency);
      }
    } catch {
      setStorageWarning(true);
    }
  }, []);

  useEffect(() => {
    try {
      writeJson(SCHEDULES_KEY, medicines);
    } catch {
      setStorageWarning(true);
    }
  }, [medicines]);

  useEffect(() => {
    try {
      writeJson(TRACKER_KEY, tracker);
    } catch {
      setStorageWarning(true);
    }
  }, [tracker]);

  useEffect(() => {
    try {
      writeJson(EMERGENCY_KEY, emergencyContact);
    } catch {
      setStorageWarning(true);
    }
  }, [emergencyContact]);

  const todayKey = useMemo(() => getTodayKey(), []);

  const todayStatuses = tracker[todayKey] || {};

  const upcomingSummary = useMemo(() => {
    if (!medicines.length) return { count: 0, nextTime: null };
    const now = new Date();
    const current = now.toTimeString().slice(0, 5);
    const upcoming = medicines
      .filter((m) => m.time && m.time >= current)
      .sort((a, b) => (a.time > b.time ? 1 : -1));
    if (!upcoming.length) return { count: 0, nextTime: null };
    return { count: upcoming.length, nextTime: upcoming[0].time };
  }, [medicines]);

  const handleUpsertMedicine = (medicine) => {
    if (medicine.id) {
      setMedicines((current) =>
        current.map((m) => (m.id === medicine.id ? { ...m, ...medicine } : m))
      );
      setEditingMedicine(null);
      return;
    }
    const id = window.crypto?.randomUUID
      ? window.crypto.randomUUID()
      : `${Date.now()}`;
    const next = { ...medicine, id };
    setMedicines((current) => [...current, next]);
  };

  const handleEmergencySave = (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const label = formData.get("label")?.toString().trim() || "Emergency contact";
    const number = formData.get("number")?.toString().trim() || emergencyContact.number;
    setEmergencyContact({ label, number });
    setEmergencyOpen(false);
  };

  const handleRequestDelete = (medicine) => {
    setPendingDelete(medicine);
  };

  const handleConfirmDelete = () => {
    if (!pendingDelete) return;
    const id = pendingDelete.id;
    setMedicines((current) => current.filter((m) => m.id !== id));
    setTracker((current) => {
      const next = { ...current };
      Object.keys(next).forEach((dateKey) => {
        if (next[dateKey]?.[id]) {
          const dayCopy = { ...next[dateKey] };
          delete dayCopy[id];
          next[dateKey] = dayCopy;
        }
      });
      return next;
    });
    setPendingDelete(null);
  };

  const handleCancelDelete = () => {
    setPendingDelete(null);
  };

  const handleToggleStatus = (dateKey, medicineId, status) => {
    setTracker((current) => {
      const day = current[dateKey] || {};
      const nextDay = { ...day, [medicineId]: status };
      return { ...current, [dateKey]: nextDay };
    });
  };

  return (
    <div className="flex min-h-screen flex-col bg-gradient-to-b from-slate-900 via-slate-950 to-slate-900">
      <Header
        onEmergencyClick={() => setEmergencyOpen(true)}
        emergencyLabel={emergencyContact.label}
      />
      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-4 px-4 py-4 sm:py-6">
        {storageWarning && (
          <div className="rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-xs text-amber-900">
            Changes might not be saved because local storage is restricted in
            this environment.
          </div>
        )}
        <NotificationBanner
          upcomingCount={upcomingSummary.count}
          nextTime={upcomingSummary.nextTime}
        />
        <section className="grid gap-4 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1.1fr)]">
          <MedicineForm
            initialValue={editingMedicine}
            onSubmit={handleUpsertMedicine}
            onCancel={() => setEditingMedicine(null)}
          />
          <div className="space-y-2">
            <div className="rounded-2xl bg-white/80 p-4 shadow-sm ring-1 ring-slate-200">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h2 className="text-sm font-semibold tracking-tight text-slate-900">
                    Your medicines
                  </h2>
                  <p className="mt-1 text-xs text-slate-500">
                    Tap a medicine to edit or delete. Status reflects today (
                    {todayKey}).
                  </p>
                </div>
                <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600">
                  {medicines.length} total
                </span>
              </div>
              <MedicineList
                medicines={medicines}
                todayStatuses={todayStatuses}
                onEdit={setEditingMedicine}
                onDelete={handleRequestDelete}
              />
            </div>
            <Tracker
              dateKey={todayKey}
              medicines={medicines}
              dayStatuses={todayStatuses}
              onToggle={handleToggleStatus}
            />
          </div>
        </section>
        <section className="grid gap-4 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
          <AdherenceChart medicines={medicines} tracker={tracker} />
          <BrowserNotificationManager medicines={medicines} />
        </section>
      </main>
      <Footer />

      <Modal
        title="Delete medicine?"
        isOpen={Boolean(pendingDelete)}
        onClose={handleCancelDelete}
        primaryAction={{
          label: "Delete",
          onClick: handleConfirmDelete,
        }}
        secondaryAction={{
          label: "Cancel",
          onClick: handleCancelDelete,
        }}
      >
        <p className="mb-1">
          Are you sure you want to delete{" "}
          <span className="font-semibold text-slate-900">
            {pendingDelete?.name}
          </span>
          ?
        </p>
        <p className="text-xs text-slate-500">
          This will also remove its tracking history from your daily tracker.
        </p>
      </Modal>

      <Modal
        title="Emergency contact"
        isOpen={emergencyOpen}
        onClose={() => setEmergencyOpen(false)}
        primaryAction={{
          label: "Close",
          onClick: () => setEmergencyOpen(false),
        }}
      >
        <p className="text-sm text-slate-700">
          If you are experiencing a medical emergency, contact your local
          emergency number immediately.
        </p>
        <form
          onSubmit={handleEmergencySave}
          className="mt-3 space-y-3 text-sm text-slate-700"
        >
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-slate-700">
              Contact label
            </label>
            <input
              name="label"
              defaultValue={emergencyContact.label}
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-1"
              placeholder="e.g. Mom, Doctor, Emergency services"
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-slate-700">
              Phone number
            </label>
            <input
              name="number"
              defaultValue={emergencyContact.number}
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-1"
              placeholder="e.g. +91 99999 99999"
            />
          </div>
          <div className="flex items-center justify-between gap-2 pt-1">
            <a
              href={`tel:${emergencyContact.number}`}
              className="inline-flex items-center gap-2 rounded-full bg-danger-500 px-3 py-1.5 text-xs font-semibold text-white shadow-sm shadow-danger-500/40 transition-transform duration-150 ease-out hover:scale-105 hover:bg-danger-500/90 focus:outline-none focus:ring-2 focus:ring-danger-500 focus:ring-offset-1"
            >
              <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-white/20 text-[10px] font-bold">
                ☎
              </span>
              <span>Call {emergencyContact.label}</span>
            </a>
            <button
              type="submit"
              className="inline-flex items-center rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-800 shadow-sm transition-transform duration-150 ease-out hover:scale-105 hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-1"
            >
              Save contact
            </button>
          </div>
          <p className="text-[11px] text-slate-500">
            Calling from desktop may open your default calling app; on mobile
            it will open your phone dialer.
          </p>
        </form>
      </Modal>
    </div>
  );
}

export default App;


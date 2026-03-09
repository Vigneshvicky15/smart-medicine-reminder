import React, { useEffect, useState } from "react";
import logo from "../assets/logo.svg";

/**
 * Manages browser notification permission and emits notifications
 * when medicines are due while the app is open.
 */
function BrowserNotificationManager({ medicines }) {
  const [supported, setSupported] = useState(false);
  const [permission, setPermission] = useState(
    typeof Notification !== "undefined" ? Notification.permission : "default"
  );

  useEffect(() => {
    if (typeof window === "undefined" || typeof window.Notification === "undefined") {
      setSupported(false);
    } else {
      setSupported(true);
    }
  }, []);

  useEffect(() => {
    if (!supported || permission !== "granted" || !medicines.length) return;

    const interval = window.setInterval(() => {
      const now = new Date();
      const current = now.toTimeString().slice(0, 5);

      medicines.forEach((med) => {
        if (med.time === current) {
          window.Notification?.requestPermission().then((result) => {
            if (result === "granted") {
              new window.Notification("Medicine reminder", {
                body: `${med.name} – ${med.dose}`,
                icon: logo,
              });
            }
          });
        }
      });
    }, 60 * 1000);

    return () => window.clearInterval(interval);
  }, [supported, permission, medicines]);

  const requestPermission = async () => {
    if (!supported || permission === "granted") return;
    try {
      const result = await window.Notification.requestPermission();
      setPermission(result);
    } catch {
      // ignore
    }
  };

  const sendTestNotification = () => {
    if (!supported || permission !== "granted") return;
    try {
      new window.Notification("Test reminder", {
        body: "This is how your medicine reminders will look.",
        icon: logo,
      });
    } catch {
      // ignore
    }
  };

  if (!supported) {
    return (
      <div className="mt-2 rounded-2xl bg-slate-900 px-3 py-2 text-[11px] text-slate-200 shadow-sm shadow-slate-900/40">
        Your browser does not support notifications, but in-app reminders will
        still work.
      </div>
    );
  }

  return (
    <div className="mt-2 flex flex-col gap-1.5 rounded-2xl bg-slate-900 text-xs text-slate-100 shadow-sm shadow-slate-900/40">
      <div className="flex items-center gap-2 px-3 pt-2">
        <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-primary-500 text-[11px]">
          🔔
        </span>
        <span className="text-[11px]">
          Enable browser notifications so the browser can alert you around your
          medicine times while this tab is open.
        </span>
      </div>
      <div className="flex items-center justify-between gap-2 px-3 pb-2 pt-1">
        <div className="flex items-center gap-1.5">
          {permission === "granted" ? (
            <span className="rounded-full bg-emerald-500/20 px-2 py-1 text-[10px] font-semibold text-emerald-300">
              Notifications enabled
            </span>
          ) : (
            <button
              type="button"
              onClick={requestPermission}
              className="inline-flex items-center rounded-full bg-primary-500 px-3 py-1 text-[11px] font-semibold text-white shadow-sm shadow-primary-500/40 transition-transform duration-150 ease-out hover:scale-105 hover:bg-primary-500/90 focus:outline-none focus:ring-2 focus:ring-primary-400 focus:ring-offset-1 focus:ring-offset-slate-900"
            >
              Turn on
            </button>
          )}
        </div>
        <button
          type="button"
          onClick={sendTestNotification}
          disabled={permission !== "granted"}
          className="inline-flex items-center rounded-full border border-slate-600 bg-slate-800 px-3 py-1 text-[10px] font-semibold text-slate-100 shadow-sm transition-transform duration-150 ease-out hover:scale-105 hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-primary-400 focus:ring-offset-1 focus:ring-offset-slate-900 disabled:cursor-not-allowed disabled:border-slate-700 disabled:bg-slate-800/60 disabled:text-slate-500"
        >
          Send test
        </button>
      </div>
    </div>
  );
}

export default BrowserNotificationManager;


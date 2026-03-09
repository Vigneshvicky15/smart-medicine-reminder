import React from "react";

function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-slate-100 bg-white/70">
      <div className="mx-auto flex max-w-5xl flex-col gap-2 px-4 py-4 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
        <p className="leading-snug">
          &copy; {year} Smart Medicine Reminder.{" "}
          <span className="font-medium text-slate-600">
            Not a substitute for professional medical advice.
          </span>
        </p>
        <p className="text-[11px] uppercase tracking-[0.18em] text-slate-400">
          Built with React &amp; Tailwind CSS
        </p>
      </div>
    </footer>
  );
}

export default Footer;


import React from "react";
import logo from "../assets/logo.svg";

function Header({ onEmergencyClick, emergencyLabel }) {
  return (
    <header className="sticky top-0 z-20 border-b border-slate-100 bg-white/80 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3 sm:py-4">
        <div className="flex items-center gap-3">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-2xl bg-primary-50 ring-1 ring-primary-100">
            <img src={logo} alt="Smart Medicine Reminder" className="h-6 w-6" />
          </span>
          <div className="flex flex-col">
            <span className="text-sm font-semibold tracking-tight text-slate-900 sm:text-base">
              Smart Medicine Reminder
            </span>
            <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-primary-600">
              Stay on schedule, stay well
            </span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {emergencyLabel && (
            <span className="hidden text-[11px] font-medium text-slate-500 sm:inline">
              {emergencyLabel}
            </span>
          )}
          <button
            type="button"
            onClick={onEmergencyClick}
            className="group inline-flex items-center gap-1.5 rounded-full bg-danger-500 px-3 py-1.5 text-xs font-semibold text-white shadow-sm shadow-danger-500/40 transition-transform duration-150 ease-out hover:scale-105 hover:bg-danger-500/90 focus:outline-none focus:ring-2 focus:ring-danger-500 focus:ring-offset-1"
          >
            <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-white/20 text-[10px] font-bold group-hover:bg-white/30">
              !
            </span>
            <span>Emergency</span>
          </button>
        </div>
      </div>
    </header>
  );
}

export default Header;


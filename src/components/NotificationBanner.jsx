import React from "react";

function NotificationBanner({ upcomingCount, nextTime }) {
  if (!upcomingCount) return null;

  return (
    <div className="mb-3 overflow-hidden rounded-2xl border border-primary-200 bg-primary-50/80 px-4 py-3 text-xs text-primary-900 shadow-sm">
      <div className="flex items-center gap-2">
        <div className="inline-flex h-7 w-7 shrink-0 animate-pulse items-center justify-center rounded-2xl bg-primary-600 text-[11px] font-semibold text-white shadow-sm shadow-primary-600/40">
          ⏰
        </div>
        <div className="flex-1">
          <p className="font-semibold">
            {upcomingCount === 1
              ? "You have 1 upcoming dose"
              : `You have ${upcomingCount} upcoming doses`}
          </p>
          {nextTime && (
            <p className="mt-0.5 text-[11px] text-primary-900/80">
              Next reminder around <span className="font-semibold">{nextTime}</span>.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export default NotificationBanner;


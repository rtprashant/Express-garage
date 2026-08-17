"use client";

import React, { useMemo } from "react";
import { Calendar as CalendarIcon, ChevronRight } from "lucide-react";

export default function DatePicker({ selectedDate, onSelectDate }) {
  // Generate the next 14 selectable dates
  const nextDays = useMemo(() => {
    const days = [];
    const today = new Date();

    for (let i = 0; i < 14; i++) {
      const d = new Date(today);
      d.setDate(today.getDate() + i);

      const year = d.getFullYear();
      const month = String(d.getMonth() + 1).padStart(2, "0");
      const day = String(d.getDate()).padStart(2, "0");
      const isoStr = `${year}-${month}-${day}`;

      const weekday = d.toLocaleDateString("en-US", { weekday: "short" });
      const dayNum = d.getDate();
      const monthName = d.toLocaleDateString("en-US", { month: "short" });

      days.push({
        isoStr,
        weekday,
        dayNum,
        monthName,
        isToday: i === 0,
        isTomorrow: i === 1
      });
    }
    return days;
  }, []);

  const todayIso = nextDays[0]?.isoStr || "";

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <label className="text-sm font-bold uppercase tracking-wider text-slate-300 flex items-center gap-2">
          <span className="flex items-center justify-center w-5 h-5 rounded-full bg-red-600 text-white text-[11px]">
            2
          </span>
          Select Preferred Date
        </label>
        
        {/* Native date picker input for quick jump */}
        <div className="relative flex items-center">
          <input
            type="date"
            min={todayIso}
            value={selectedDate}
            onChange={(e) => {
              if (e.target.value) onSelectDate(e.target.value);
            }}
            className="bg-slate-900 border border-slate-700 text-xs text-slate-200 rounded-lg px-2.5 py-1.5 focus:outline-none focus:border-red-500 cursor-pointer"
          />
        </div>
      </div>

      {/* Quick Select Scrollable Dates */}
      <div className="flex gap-2.5 overflow-x-auto pb-2 pt-1 scrollbar-thin scrollbar-thumb-slate-700 focus:outline-none">
        {nextDays.map((item) => {
          const isSelected = selectedDate === item.isoStr;
          return (
            <button
              key={item.isoStr}
              type="button"
              onClick={() => onSelectDate(item.isoStr)}
              className={`flex-shrink-0 w-20 py-2.5 px-2 rounded-xl border text-center transition-all flex flex-col items-center justify-between gap-1 ${
                isSelected
                  ? "bg-red-600 border-red-500 text-white font-bold shadow-lg shadow-red-950/60 scale-105"
                  : "bg-slate-900/80 border-slate-800 text-slate-300 hover:border-slate-700 hover:bg-slate-800/80"
              }`}
            >
              <span className={`text-[10px] font-semibold uppercase tracking-wider ${isSelected ? "text-red-100" : "text-slate-400"}`}>
                {item.isToday ? "Today" : item.isTomorrow ? "Tmrw" : item.weekday}
              </span>
              <span className="text-lg font-black leading-none">
                {item.dayNum}
              </span>
              <span className={`text-[10px] ${isSelected ? "text-red-100" : "text-slate-500"}`}>
                {item.monthName}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import properties from "@/data/properties.json";
import { useEnquiry } from "@/components/EnquiryContext";

type Props = {
  className?: string;
};

const stayOptions = properties.filter((p) => p.id !== "ocean-cafe");
const WEEKDAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

function formatDateLabel(value: string) {
  if (!value) return "Select Date";
  try {
    const d = new Date(`${value}T12:00:00`);
    return d.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  } catch {
    return value;
  }
}

function toISODate(d: Date) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function startOfMonth(d: Date) {
  return new Date(d.getFullYear(), d.getMonth(), 1);
}

function addMonths(d: Date, n: number) {
  return new Date(d.getFullYear(), d.getMonth() + n, 1);
}

function monthLabel(d: Date) {
  return d.toLocaleDateString("en-IN", { month: "long", year: "numeric" });
}

const menuListClass =
  "absolute left-0 bottom-[calc(100%+10px)] z-[200] w-full min-w-[220px] max-h-72 overflow-y-auto overscroll-contain rounded-xl border border-[#C9A84C]/55 bg-[#0c0b0b] shadow-[0_20px_50px_rgba(0,0,0,0.85)] py-1";

const calendarPanelClass =
  "absolute left-1/2 -translate-x-1/2 bottom-[calc(100%+10px)] z-[200] w-[280px] rounded-xl border border-[#C9A84C]/55 bg-[#0c0b0b] shadow-[0_20px_50px_rgba(0,0,0,0.85)] p-3";

const optionBtn = (active: boolean) =>
  `w-full text-left px-4 py-2.5 font-futura text-sm hover:bg-[#C9A84C]/15 ${
    active ? "text-[#C9A84C]" : "text-white"
  }`;

const summaryClass =
  "flex items-center gap-3 w-full px-4 py-3 text-left list-none cursor-pointer hover:bg-white/[0.04] transition-colors rounded-full [&::-webkit-details-marker]:hidden";

function DatePickerPanel({
  value,
  min,
  onSelect,
}: {
  value: string;
  min?: string;
  onSelect: (iso: string) => void;
}) {
  const today = useMemo(() => {
    const t = new Date();
    t.setHours(0, 0, 0, 0);
    return t;
  }, []);
  const minDate = min ? new Date(`${min}T12:00:00`) : today;
  const initial = value ? new Date(`${value}T12:00:00`) : minDate;
  const [view, setView] = useState(() => startOfMonth(initial));

  const days = useMemo(() => {
    const first = startOfMonth(view);
    const startPad = first.getDay();
    const daysInMonth = new Date(view.getFullYear(), view.getMonth() + 1, 0).getDate();
    const cells: ({ iso: string; day: number; disabled: boolean } | null)[] = [];
    for (let i = 0; i < startPad; i++) cells.push(null);
    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(view.getFullYear(), view.getMonth(), day);
      const iso = toISODate(date);
      const disabled = date < minDate;
      cells.push({ iso, day, disabled });
    }
    return cells;
  }, [view, minDate]);

  return (
    <div className={calendarPanelClass} onClick={(e) => e.stopPropagation()}>
      <div className="flex items-center justify-between mb-2 px-1">
        <button
          type="button"
          className="w-8 h-8 flex items-center justify-center text-[#C9A84C] hover:bg-[#C9A84C]/15 rounded-full"
          aria-label="Previous month"
          onClick={() => setView((v) => addMonths(v, -1))}
        >
          ‹
        </button>
        <span className="font-futura text-xs tracking-[0.12em] uppercase text-white">
          {monthLabel(view)}
        </span>
        <button
          type="button"
          className="w-8 h-8 flex items-center justify-center text-[#C9A84C] hover:bg-[#C9A84C]/15 rounded-full"
          aria-label="Next month"
          onClick={() => setView((v) => addMonths(v, 1))}
        >
          ›
        </button>
      </div>
      <div className="grid grid-cols-7 gap-0.5 mb-1">
        {WEEKDAYS.map((d) => (
          <span
            key={d}
            className="text-center font-futura text-[9px] tracking-wider uppercase text-white/40 py-1"
          >
            {d}
          </span>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-0.5">
        {days.map((cell, i) =>
          cell ? (
            <button
              key={cell.iso}
              type="button"
              disabled={cell.disabled}
              onClick={() => onSelect(cell.iso)}
              className={`h-8 rounded-md font-futura text-xs transition-colors ${
                cell.disabled
                  ? "text-white/20 cursor-not-allowed"
                  : value === cell.iso
                    ? "bg-[#C9A84C] text-[#1a1410] font-semibold"
                    : "text-white hover:bg-[#C9A84C]/20"
              }`}
            >
              {cell.day}
            </button>
          ) : (
            <span key={`e-${i}`} className="h-8" />
          )
        )}
      </div>
    </div>
  );
}

export default function HeroBookingBar({ className = "" }: Props) {
  const { open: openEnquiry } = useEnquiry();
  const [locationId, setLocationId] = useState("all");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState("");

  const locationDetailsRef = useRef<HTMLDetailsElement>(null);
  const checkInDetailsRef = useRef<HTMLDetailsElement>(null);
  const checkOutDetailsRef = useRef<HTMLDetailsElement>(null);
  const guestsDetailsRef = useRef<HTMLDetailsElement>(null);

  const allDetails = [
    locationDetailsRef,
    checkInDetailsRef,
    checkOutDetailsRef,
    guestsDetailsRef,
  ];

  const closeMenus = () => {
    allDetails.forEach((r) => {
      if (r.current) r.current.open = false;
    });
  };

  const exclusiveOpen = (opened: HTMLDetailsElement) => {
    allDetails.forEach((r) => {
      if (r.current && r.current !== opened) r.current.open = false;
    });
  };

  useEffect(() => {
    const onPointerDown = (e: PointerEvent) => {
      const t = e.target as Node;
      if (allDetails.some((r) => r.current?.contains(t))) return;
      closeMenus();
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, []);

  const locationLabel =
    locationId === "all"
      ? "All Properties"
      : stayOptions.find((p) => p.id === locationId)?.name ?? "All Properties";

  const handleCheck = () => {
    closeMenus();
    const preference =
      locationId === "all"
        ? ""
        : stayOptions.find((p) => p.id === locationId)?.name ?? "";
    const hasAnySelection = Boolean(preference || checkIn || checkOut || guests);
    openEnquiry(
      hasAnySelection ? { preference, checkIn, checkOut, guests } : {}
    );
  };

  return (
    <div
      className={`hidden md:block w-full max-w-6xl mx-auto relative z-50 overflow-visible ${className}`}
    >
      <div
        className="relative z-50 flex flex-row items-stretch gap-0 rounded-full border border-[#C9A84C]/55 bg-black/85 backdrop-blur-xl shadow-[0_12px_40px_rgba(0,0,0,0.45)] overflow-visible"
        role="search"
        aria-label="Check property availability"
      >
        <details
          ref={locationDetailsRef}
          className="relative flex-1 min-w-[180px] overflow-visible open:z-[60]"
          onToggle={(e) => {
            const el = e.target as HTMLDetailsElement;
            if (el.open) exclusiveOpen(el);
          }}
        >
          <summary className={summaryClass}>
            <span className="shrink-0 text-white/90" aria-hidden>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                <path d="M12 21s7-4.5 7-11a7 7 0 10-14 0c0 6.5 7 11 7 11z" />
                <circle cx="12" cy="10" r="2.5" />
              </svg>
            </span>
            <span className="min-w-0 flex-1">
              <span className="block font-futura text-[10px] tracking-[0.18em] uppercase text-white/55">
                Location
              </span>
              <span className="flex items-center gap-1.5 font-futura text-sm text-white truncate">
                {locationLabel}
                <svg className="w-3 h-3 text-white/50 shrink-0 rotate-180" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </span>
            </span>
          </summary>
          <ul className={menuListClass} role="listbox">
            <li>
              <button
                type="button"
                role="option"
                aria-selected={locationId === "all"}
                className={optionBtn(locationId === "all")}
                onClick={() => {
                  setLocationId("all");
                  closeMenus();
                }}
              >
                All Properties
              </button>
            </li>
            {stayOptions.map((p) => (
              <li key={p.id}>
                <button
                  type="button"
                  role="option"
                  aria-selected={locationId === p.id}
                  className={`${optionBtn(locationId === p.id)} truncate`}
                  onClick={() => {
                    setLocationId(p.id);
                    closeMenus();
                  }}
                >
                  {p.name}
                </button>
              </li>
            ))}
          </ul>
        </details>

        <div className="w-px self-stretch bg-[#C9A84C]/35 my-3 shrink-0" aria-hidden />

        {/* Check-in — calendar opens above */}
        <details
          ref={checkInDetailsRef}
          className="relative flex-1 min-w-0 overflow-visible open:z-[60]"
          onToggle={(e) => {
            const el = e.target as HTMLDetailsElement;
            if (el.open) exclusiveOpen(el);
          }}
        >
          <summary className={summaryClass}>
            <span className="shrink-0 text-white/90" aria-hidden>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                <rect x="3" y="5" width="18" height="16" rx="2" />
                <path d="M3 10h18M8 3v4M16 3v4" />
              </svg>
            </span>
            <span className="min-w-0 flex-1">
              <span className="block font-futura text-[10px] tracking-[0.18em] uppercase text-white/55">
                Check-in
              </span>
              <span className={`flex items-center gap-1.5 font-futura text-sm truncate ${checkIn ? "text-white" : "text-white/50"}`}>
                {formatDateLabel(checkIn)}
                <svg className="w-3 h-3 text-white/50 shrink-0 rotate-180" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </span>
            </span>
          </summary>
          <DatePickerPanel
            value={checkIn}
            onSelect={(iso) => {
              setCheckIn(iso);
              if (checkOut && checkOut < iso) setCheckOut("");
              closeMenus();
            }}
          />
        </details>

        <div className="w-px self-stretch bg-[#C9A84C]/35 my-3 shrink-0" aria-hidden />

        {/* Check-out — calendar opens above */}
        <details
          ref={checkOutDetailsRef}
          className="relative flex-1 min-w-0 overflow-visible open:z-[60]"
          onToggle={(e) => {
            const el = e.target as HTMLDetailsElement;
            if (el.open) exclusiveOpen(el);
          }}
        >
          <summary className={summaryClass}>
            <span className="shrink-0 text-white/90" aria-hidden>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                <rect x="3" y="5" width="18" height="16" rx="2" />
                <path d="M3 10h18M8 3v4M16 3v4" />
              </svg>
            </span>
            <span className="min-w-0 flex-1">
              <span className="block font-futura text-[10px] tracking-[0.18em] uppercase text-white/55">
                Check-out
              </span>
              <span className={`flex items-center gap-1.5 font-futura text-sm truncate ${checkOut ? "text-white" : "text-white/50"}`}>
                {formatDateLabel(checkOut)}
                <svg className="w-3 h-3 text-white/50 shrink-0 rotate-180" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </span>
            </span>
          </summary>
          <DatePickerPanel
            value={checkOut}
            min={checkIn || undefined}
            onSelect={(iso) => {
              setCheckOut(iso);
              closeMenus();
            }}
          />
        </details>

        <div className="w-px self-stretch bg-[#C9A84C]/35 my-3 shrink-0" aria-hidden />

        <details
          ref={guestsDetailsRef}
          className="relative max-w-[160px] flex-none overflow-visible open:z-[60]"
          onToggle={(e) => {
            const el = e.target as HTMLDetailsElement;
            if (el.open) exclusiveOpen(el);
          }}
        >
          <summary className={summaryClass}>
            <span className="shrink-0 text-white/90" aria-hidden>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                <path d="M17 21v-2a4 4 0 00-4-4H7a4 4 0 00-4 4v2" />
                <circle cx="10" cy="7" r="3.5" />
                <path d="M21 21v-2a3.5 3.5 0 00-2.5-3.35M16.5 3.7a3.5 3.5 0 010 6.6" />
              </svg>
            </span>
            <span className="min-w-0 flex-1">
              <span className="block font-futura text-[10px] tracking-[0.18em] uppercase text-white/55">
                Guests
              </span>
              <span className={`flex items-center gap-1.5 font-futura text-sm ${guests ? "text-white" : "text-white/50"}`}>
                {guests ? `${guests} Guests` : "Select"}
                <svg className="w-3 h-3 text-white/50 shrink-0 rotate-180" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </span>
            </span>
          </summary>
          <ul className={`${menuListClass} min-w-[150px]`} role="listbox">
            {Array.from({ length: 16 }, (_, i) => i + 1).map((n) => (
              <li key={n}>
                <button
                  type="button"
                  role="option"
                  aria-selected={guests === String(n)}
                  className={optionBtn(guests === String(n))}
                  onClick={() => {
                    setGuests(String(n));
                    closeMenus();
                  }}
                >
                  {n} Guests
                </button>
              </li>
            ))}
          </ul>
        </details>

        <div className="p-2 pl-1 pr-2 shrink-0 flex items-center">
          <button
            type="button"
            onClick={handleCheck}
            className="inline-flex items-center justify-center gap-2 rounded-full px-5 py-3.5 font-futura text-[11px] tracking-[0.12em] uppercase font-semibold text-[#1a1410] bg-gradient-to-r from-[#C9A84C] via-[#e0c06a] to-[#C9A84C] hover:brightness-110 active:scale-[0.98] transition-all shadow-[0_4px_20px_rgba(201,168,76,0.35)] whitespace-nowrap cursor-pointer"
          >
            Check Availability
            <span aria-hidden>→</span>
          </button>
        </div>
      </div>
    </div>
  );
}

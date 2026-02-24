"use client";

import { useState, useCallback, useEffect } from "react";
import { useRouter } from "next/navigation";
import YearRingsView from "@/src/components/YearRingsView";
import MonthRingsView from "@/src/components/MonthRingsView";
import DayRingsView from "@/src/components/DayRingsView";
import { NavbarComp, type ViewMode } from "@/src/components/Navbar";
import { useAuth } from "@/src/hooks/useLogin";

function getToday() {
  const d = new Date();
  return {
    year: d.getFullYear(),
    month: d.getMonth() + 1,
    day: d.getDate(),
  };
}

export default function HomePage() {
  const router = useRouter();
  const { isLoggedIn, isLoading } = useAuth();

  useEffect(() => {
    if (!isLoading && !isLoggedIn) {
      router.replace("/login");
    }
  }, [isLoading, isLoggedIn, router]);

  const today = getToday();
  const [view, setView] = useState<ViewMode>("year");
  const [year, setYear] = useState(today.year);
  const [month, setMonth] = useState(today.month);
  const [day, setDay] = useState(today.day);

  const handleViewChange = useCallback((newView: ViewMode) => {
    const now = getToday();
    setView(newView);
    setYear(now.year);
    setMonth(now.month);
    setDay(now.day);
  }, []);

  if (isLoading || !isLoggedIn) {
    return (
      <main className="min-h-screen bg-black text-white flex items-center justify-center">
        <span className="text-gray-500">Loading...</span>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-black text-white p-6">
      <div className="flex justify-between items-center mb-6">
        <NavbarComp
          view={view}
          year={year}
          month={month}
          day={day}
          onViewChange={handleViewChange}
        />
      </div>
      {view === "year" && <YearRingsView year={year} />}
      {view === "month" && <MonthRingsView year={year} month={month} />}
      {view === "day" && <DayRingsView year={year} month={month} day={day} />}
    </main>
  );
}

"use client";

import { useState, useCallback } from "react";
import YearRingsView from "@/src/components/YearRingsView";
import MonthRingsView from "@/src/components/MonthRingsView";
import DayRingsView from "@/src/components/DayRingsView";
import { NavbarComp, type ViewMode } from "@/src/components/Navbar";

function getToday() {
  const d = new Date();
  return {
    year: d.getFullYear(),
    month: d.getMonth() + 1,
    day: d.getDate(),
  };
}

export default function HomePage() {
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



// export default function Home() {
//   const testBackend = async () => {
//     const res = await api.get("/health");
//     console.log(res.data);
//   };

//   return (
//     <main className="p-6">
//       <button
//         className="px-4 py-2 bg-black text-white"
//         onClick={testBackend}
//       >
//         Test Backend
//       </button>
//     </main>
//   );
// }


// export default function Home() {
//   return (
//     <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
//       <h1 className="text-4xl font-bold text-center text-white">Embodying Your future Self</h1>
//     </div>
//   );
// }

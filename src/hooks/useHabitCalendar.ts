import { useQuery } from "@tanstack/react-query";
import { fetchHabitCalendar } from "@/src/api/calendar";

export function useHabitCalendar(year: number, month: number) {
  return useQuery({
    queryKey: ["habit-calendar", year, month],
    queryFn: () => fetchHabitCalendar(year, month),
    staleTime: 60 * 1000, // 1 min
  });
}

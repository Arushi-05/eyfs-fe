import { api } from "@/src/lib/axios";

export type CalendarHabit = { habitId: number; completed: boolean };
export type CalendarDay = { date: string; habits: CalendarHabit[] };

function isCompleted(entry: Record<string, unknown>): boolean {
  if (typeof entry.completed === "boolean") return entry.completed;
  if (typeof (entry as { isCompleted?: boolean }).isCompleted === "boolean")
    return (entry as { isCompleted: boolean }).isCompleted;
  if ((entry as { completedAt?: unknown }).completedAt != null) return true;
  return false;
}

function habitIdOf(entry: Record<string, unknown>): number {
  const id = entry.habitId ?? (entry as { habit_id?: number }).habit_id ?? entry.id;
  return typeof id === "number" ? id : Number(id) || 0;
}

function normalizeDay(day: Record<string, unknown>): CalendarDay {
  const date =
    typeof day.date === "string"
      ? day.date
      : String(day.day ?? day.date ?? "");
  const rawHabits =
    (day.habits as Record<string, unknown>[] | undefined) ??
    (day.entries as Record<string, unknown>[] | undefined) ??
    (day.completions as Record<string, unknown>[] | undefined) ??
    [];
  if (Array.isArray(rawHabits) && rawHabits.length > 0) {
    const habits: CalendarHabit[] = rawHabits.map((h) => ({
      habitId: habitIdOf(typeof h === "object" && h != null ? (h as Record<string, unknown>) : {}),
      completed: isCompleted(typeof h === "object" && h != null ? (h as Record<string, unknown>) : {}),
    }));
    return { date, habits };
  }
  const completedIds = (day.completedHabitIds ?? day.completed_habit_ids ?? day.completedIds) as number[] | undefined;
  const allIds = (day.habitIds ?? (day as { habit_ids?: number[] }).habit_ids) as number[] | undefined;
  if (Array.isArray(completedIds) && Array.isArray(allIds) && allIds.length > 0) {
    const set = new Set(completedIds);
    const habits: CalendarHabit[] = allIds.map((habitId) => ({
      habitId,
      completed: set.has(habitId),
    }));
    return { date, habits };
  }
  if (Array.isArray(completedIds) && completedIds.length > 0) {
    const habits: CalendarHabit[] = completedIds.map((habitId) => ({
      habitId,
      completed: true,
    }));
    return { date, habits };
  }
  return { date, habits: [] };
}

function normalizeCalendarResponse(raw: unknown): CalendarDay[] {
  if (Array.isArray(raw)) return raw.map((d) => normalizeDay(d as Record<string, unknown>));
  if (raw != null && typeof raw === "object") {
    const obj = raw as Record<string, unknown>;
    const arr = (obj.days ?? obj.data ?? obj.dates) as unknown[] | undefined;
    if (Array.isArray(arr)) return arr.map((d) => normalizeDay(d as Record<string, unknown>));
  }
  return [];
}

export async function fetchHabitCalendar(year: number, month: number): Promise<CalendarDay[]> {
  const res = await api.get(
    `/analytics/habits/calendar?year=${year}&month=${month}`
  );
  return normalizeCalendarResponse(res.data);
}

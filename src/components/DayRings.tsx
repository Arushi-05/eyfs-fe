type Habit = {
  habitId: number;
  completed: boolean;
};

const INCOMPLETE_COLOR = "#4b5563";

function getRingColor(habitId: number, index: number, completed: boolean): string {
  if (!completed) return INCOMPLETE_COLOR;
  const seed = habitId ?? index;
  const hue = (seed * 137.508) % 360;
  return `hsl(${hue}, 65%, 52%)`;
}

export default function DayRings({ habits: rawHabits }: { habits: Habit[] }) {
  const size = 40;
  const stroke = 3;
  const habits = Array.isArray(rawHabits) ? rawHabits : [];
  const n = habits.length;
  const center = size / 2;
  // Distribute radii so each habit gets a distinct ring (outer to inner)
  const maxR = center - stroke / 2;
  const minR = stroke + stroke / 2;
  const getRadius = (i: number) =>
    n <= 1 ? maxR : maxR - ((maxR - minR) * i) / (n - 1);

  return (
    <svg width={size} height={size} className="rotate-[-90deg]" viewBox={`0 0 ${size} ${size}`}>
      {n === 0 ? (
        <circle
          cx={center}
          cy={center}
          r={maxR}
          fill="none"
          stroke={INCOMPLETE_COLOR}
          strokeWidth={stroke}
          strokeDasharray={2 * Math.PI * maxR}
          strokeDashoffset={2 * Math.PI * maxR}
          strokeLinecap="round"
        />
      ) : (
        habits.map((h, i) => {
          const radius = getRadius(i);
          const circumference = 2 * Math.PI * radius;
          const completed = Boolean(h?.completed);

          return (
            <circle
              key={`ring-${i}`}
              cx={center}
              cy={center}
              r={radius}
              fill="none"
              stroke={getRingColor(h.habitId, i, completed)}
              strokeWidth={stroke}
              strokeDasharray={circumference}
              strokeDashoffset={completed ? 0 : circumference}
              strokeLinecap="round"
            />
          );
        })
      )}
    </svg>
  );
}
  
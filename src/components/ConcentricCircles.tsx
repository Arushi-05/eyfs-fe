
"use client";

export default function ConcentricCircles({
  habits,
}: {
  habits: { habitId: number; completed: boolean }[];
}) {
  const sizeStep = 6; // spacing between circles

  return (
    <div className="relative w-14 h-14">
      {habits.map((habit, index) => {
        const size = 56 - index * sizeStep;

        return (
          <div
            key={habit.habitId}
            className={`absolute rounded-full border
              ${habit.completed ? "bg-green-500" : "bg-transparent"}
              border-green-500`}
            style={{
              width: size,
              height: size,
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              opacity: habit.completed ? 1 : 0.4,
            }}
          />
        );
      })}
    </div>
  );
}

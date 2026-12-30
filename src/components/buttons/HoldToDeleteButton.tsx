import { useRef, useState } from "react";

interface HoldToDeleteButtonProps {
  onDelete: () => void;
  holdDuration?: number;
  text?: string;
}

export default function HoldToDeleteButton({
  onDelete,
  holdDuration = 1000,
  text,
}: HoldToDeleteButtonProps) {
  const [progress, setProgress] = useState<number>(0);

  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const startRef = useRef<number | null>(null);
  const completedRef = useRef<boolean>(false);

  const startHold = () => {
    if (intervalRef.current !== null) return;

    completedRef.current = false;
    startRef.current = Date.now();

    intervalRef.current = setInterval(() => {
      if (startRef.current === null) return;

      const elapsed = Date.now() - startRef.current;
      const newProgress = Math.min((elapsed / holdDuration) * 100, 100);

      setProgress(newProgress);

      if (elapsed >= holdDuration) {
        clearInterval(intervalRef.current!);
        intervalRef.current = null;
        startRef.current = null;
        completedRef.current = true;
        setProgress(100);
        onDelete();
      }
    }, 16);
  };

  const cancelHold = () => {
    if (intervalRef.current !== null) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }

    startRef.current = null;

    if (!completedRef.current) {
      setProgress(0);
    }
  };

  return (
    <button
      type="button"
      onPointerDown={startHold}
      onPointerUp={cancelHold}
      onPointerLeave={cancelHold}
      onPointerCancel={cancelHold}
      onContextMenu={(e) => e.preventDefault()}
      title="Gedrückt halten zum Löschen"
      aria-label={text || "Gedrückt halten zum Löschen"}
      className="relative inline-flex shrink-0 items-center gap-2 overflow-hidden rounded bg-[#e74c3c] hover:bg-red-600 text-white border-none py-1.5 px-3 cursor-pointer font-bold text-[0.85em] transition-colors select-none touch-none"
    >
      <span
        className="absolute inset-0 origin-left bg-red-900/40 pointer-events-none"
        style={{
          transform: `scaleX(${progress / 100})`,
        }}
      />

      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        className="relative z-10 h-5 w-5"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M3 6h18m-2 0-1 14H6L5 6m4 0V4h6v2m-5 4v6m4-6v6"
        />
      </svg>

      {text && <span className="relative z-10">{text}</span>}
    </button>
  );
}

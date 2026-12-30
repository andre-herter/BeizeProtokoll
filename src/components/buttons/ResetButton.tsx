import { useCallback, useEffect, useRef, useState } from "react";

export interface ResetButtonProps {
  storageKeys?: string[];
  onReset?: () => void;
  label?: string;
  holdDuration?: number;
}

export default function ResetButton({
  storageKeys = [],
  onReset,
  label = "Daten zurücksetzen",
  holdDuration = 1500,
}: ResetButtonProps) {
  const [progress, setProgress] = useState(0);
  const [confirmed, setConfirmed] = useState(false);

  const frame = useRef<number | null>(null);
  const startTime = useRef<number | null>(null);
  const completed = useRef(false);

  const stop = useCallback(() => {
    startTime.current = null;

    if (frame.current !== null) {
      cancelAnimationFrame(frame.current);
      frame.current = null;
    }

    if (!completed.current) {
      setProgress(0);
    }
  }, []);

  const resetData = useCallback(() => {
    storageKeys.forEach((key) => {
      localStorage.removeItem(key);
    });

    if (onReset) {
      onReset();
    } else {
      window.location.reload();
    }
  }, [storageKeys, onReset]);

  const start = useCallback(() => {
    if (confirmed || completed.current) return;

    stop();
    startTime.current = performance.now();

    const animate = (timestamp: number) => {
      if (startTime.current === null) return;

      const elapsed = timestamp - startTime.current;
      const percentage = Math.min((elapsed / holdDuration) * 100, 100);

      setProgress(percentage);

      if (percentage >= 100) {
        completed.current = true;
        startTime.current = null;
        frame.current = null;

        setConfirmed(true);
        resetData();
        return;
      }

      frame.current = requestAnimationFrame(animate);
    };

    frame.current = requestAnimationFrame(animate);
  }, [confirmed, holdDuration, resetData, stop]);

  useEffect(() => {
    return () => {
      if (frame.current !== null) {
        cancelAnimationFrame(frame.current);
      }
    };
  }, []);

  return (
    <button
      type="button"
      onPointerDown={(e) => {
        if (e.button !== 0) return;
        e.currentTarget.setPointerCapture(e.pointerId);
        start();
      }}
      onPointerUp={stop}
      onPointerCancel={stop}
      onLostPointerCapture={stop}
      onKeyDown={(e) => {
        if ((e.key === " " || e.key === "Enter") && !e.repeat) {
          e.preventDefault();
          start();
        }
      }}
      onKeyUp={(e) => {
        if (e.key === " " || e.key === "Enter") stop();
      }}
      onBlur={stop}
      className={`
    relative isolate overflow-hidden
    w-full px-4 py-2
    text-sm font-medium
    border rounded-lg shadow-sm
    transition-colors select-none touch-none
    focus:outline-none
    focus:ring-2 focus:ring-offset-2
    ${
      confirmed
        ? "bg-green-100 border-green-300 text-green-700 focus:ring-green-500"
        : "bg-red-50 border-red-200 text-red-600 hover:bg-red-100 focus:ring-red-500"
    }
  `}
    >
      <span
        className={`absolute inset-y-0 left-0 -z-10 ${
          confirmed ? "bg-green-500" : "bg-red-500"
        }`}
        style={{ width: `${progress}%` }}
      />

      <span
        className={`relative flex items-center justify-center gap-2 ${
          progress > 50 || confirmed
            ? "text-white"
            : confirmed
              ? "text-green-700"
              : "text-red-600"
        }`}
      >
        {confirmed ? (
          <>✓ Daten zurückgesetzt</>
        ) : progress > 0 ? (
          <>◉ Bitte halten...</>
        ) : (
          <>↻ {label}</>
        )}
      </span>

      <span className="absolute bottom-0 left-0 h-1 w-full bg-black/10">
        <span
          className={`block h-full ${
            confirmed ? "bg-green-700" : "bg-red-700"
          }`}
          style={{ width: `${progress}%` }}
        />
      </span>
    </button>
  );
}

import type { ChangeEvent } from "react";

export interface WaterMetricsData {
  time: string;
  veWater: string;
  koValue: string;
}

interface WaterMetricsProps {
  readOnly?: boolean;
  time?: string;
  data?: WaterMetricsData;
  onTimeChange?: (newTime: string) => void;
  onChange?: (field: keyof WaterMetricsData, value: string) => void;
}

export default function WaterMetrics({
  readOnly = false,
  time,
  data,
  onTimeChange,
  onChange,
}: WaterMetricsProps) {
  const currentTime = time !== undefined ? time : "";

  const currentData: WaterMetricsData = data ?? {
    time: "",
    veWater: "",
    koValue: "",
  };

  return (
    <section className="w-full mb-6 overflow-hidden bg-white text-slate-800 rounded-2xl border border-slate-200 shadow-sm">
      <div className="relative bg-linear-to-r from-[#2563a6] to-[#3b82c4] px-4 py-4 sm:px-5">
        <div className="flex flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="flex items-center justify-center w-10 h-10 shrink-0 rounded-xl bg-white/15 border border-white/20">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
                className="text-white"
                aria-hidden="true"
              >
                <path d="M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05" />
                <path d="M12.56 6.6A11 11 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97" />
              </svg>
            </div>

            <div className="min-w-0">
              <h3 className="text-sm sm:text-base font-bold text-white tracking-wide">
                Wasserwerte Hüttenflur
              </h3>
            </div>
          </div>

          {readOnly ? (
            <div className="shrink-0 px-3 py-2 rounded-lg bg-white/15 border border-white/20 text-xs font-semibold text-white">
              {currentTime ? `${currentTime} Uhr` : "-"}
            </div>
          ) : (
            <input
              type="time"
              id="time_wasser"
              name="time_wasser"
              value={currentTime}
              onChange={(e) => onTimeChange?.(e.target.value)}
              className="shrink-0 w-auto min-w-0 h-10 px-2.5 bg-white text-slate-800 border border-white/30 rounded-lg text-xs font-medium outline-none focus:ring-2 focus:ring-white/40"
            />
          )}
        </div>
      </div>

      <div className="p-4 sm:p-5">
        <div className="flex flex-col">
          <label
            htmlFor="ve_h2o"
            className="text-sm font-medium text-sky-800 mb-2"
          >
            VE-Wasser / Kondensat
          </label>

          {readOnly ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5 p-3.5 bg-slate-50/60 border border-sky-100 rounded-xl">
                <span className="text-xs font-semibold text-sky-800 uppercase tracking-wider">
                  VE-Wasser
                </span>
                <div className="text-base sm:text-lg font-medium text-slate-800">
                  {currentData.veWater || "-"}{" "}
                  <span className="text-xs font-normal text-slate-500">
                    µS/cm
                  </span>
                </div>
              </div>

              <div className="flex flex-col gap-1.5 p-3.5 bg-slate-50/60 border border-sky-100 rounded-xl">
                <span className="text-xs font-semibold text-sky-800 uppercase tracking-wider">
                  KO-Wert
                </span>
                <div className="text-base sm:text-lg font-medium text-slate-800">
                  {currentData.koValue || "-"}{" "}
                  <span className="text-xs font-normal text-slate-500">
                    µS/cm
                  </span>
                </div>
              </div>
            </div>
          ) : (
            <div className="flex flex-col gap-3">
              <div className="relative">
                <input
                  type="number"
                  step="0.01"
                  id="ve_h2o"
                  name="ve_h2o"
                  placeholder="VE"
                  value={currentData.veWater}
                  onChange={(e: ChangeEvent<HTMLInputElement>) =>
                    onChange?.("veWater", e.target.value)
                  }
                  className="w-full rounded-xl border border-sky-200 px-4 py-3 bg-slate-50 text-slate-800 placeholder-slate-400 focus:bg-white focus:border-sky-500 focus:ring-2 focus:ring-sky-200 outline-none transition-all"
                />
              </div>

              <div className="relative">
                <input
                  type="number"
                  step="0.01"
                  id="ko_val"
                  name="ko_val"
                  placeholder="KO"
                  value={currentData.koValue}
                  onChange={(e: ChangeEvent<HTMLInputElement>) =>
                    onChange?.("koValue", e.target.value)
                  }
                  className="w-full rounded-xl border border-sky-200 px-4 py-3 bg-slate-50 text-slate-800 placeholder-slate-400 focus:bg-white focus:border-sky-500 focus:ring-2 focus:ring-sky-200 outline-none transition-all"
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

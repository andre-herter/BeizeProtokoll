import type { ChangeEvent } from "react";
import type {
  DmWaterFormData,
  DmWaterStreetOption,
  DmWaterSystemProps,
} from "./DmWaterSystem.types";

interface ExtendedDmWaterSystemProps extends DmWaterSystemProps {
  readOnly?: boolean;
  data?: DmWaterFormData;
  onChange?: (field: keyof DmWaterFormData, value: string) => void;
}

const INITIAL_DM_WATER_FORM_STATE: DmWaterFormData = {
  street: "",
  time: "",
  displayEc: "",
  sampleEc: "",
};

const VALID_STREETS: readonly DmWaterStreetOption[] = ["Straße 1", "Straße 2"];

const inputClassName =
  "w-full min-w-0 h-11 px-3 bg-white border border-slate-200 rounded-lg text-sm text-slate-800 shadow-sm outline-none transition-all duration-200 placeholder:text-slate-400 hover:border-slate-300 focus:border-violet-500 focus:ring-4 focus:ring-violet-500/10";

const labelClassName = "text-xs font-semibold text-slate-600 tracking-wide";

export default function DmWaterSystem({
  readOnly = false,
  data,
  onChange,
}: ExtendedDmWaterSystemProps) {
  const currentData: DmWaterFormData = data ?? INITIAL_DM_WATER_FORM_STATE;

  const handleStreetChange = (event: ChangeEvent<HTMLSelectElement>) => {
    const value = event.target.value;

    if (VALID_STREETS.includes(value as DmWaterStreetOption)) {
      onChange?.("street", value);
    }
  };

  const handleTimeChange = (event: ChangeEvent<HTMLInputElement>) => {
    onChange?.("time", event.target.value);
  };

  const handleEcChange = (
    field: "displayEc" | "sampleEc",
    event: ChangeEvent<HTMLInputElement>,
  ) => {
    const value = event.target.value;

    if (value === "") {
      onChange?.(field, value);
      return;
    }

    const numericValue = Number(value);

    if (Number.isFinite(numericValue) && numericValue >= 0) {
      onChange?.(field, value);
    }
  };

  return (
    <section className="w-full mb-6 overflow-hidden bg-white text-slate-800 rounded-2xl border border-slate-200 shadow-sm">
      <div className="relative bg-linear-to-r from-[#71368c] to-[#9555ae] px-4 py-4 sm:px-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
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
                VE-Anlage
              </h3>
              <p className="text-[11px] text-white/70 mt-0.5">
                Vollentsalzungsanlage · Messprotokoll
              </p>
            </div>
          </div>

          {readOnly ? (
            <div className="flex flex-wrap items-center gap-2">
              {currentData.street && (
                <span className="px-3 py-2 rounded-lg bg-white/15 border border-white/20 text-xs font-medium text-white">
                  {currentData.street}
                </span>
              )}

              <div className="px-3 py-2 rounded-lg bg-white/15 border border-white/20 text-xs font-semibold text-white">
                {currentData.time ? `${currentData.time} Uhr` : "-"}
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-2 w-full sm:w-auto">
              <div>
                <label
                  htmlFor="select_ve_strasse"
                  className="block mb-1 text-[10px] font-semibold uppercase tracking-wider text-white/80"
                >
                  Straße
                </label>

                <select
                  id="select_ve_strasse"
                  name="street"
                  value={currentData.street}
                  onChange={handleStreetChange}
                  required
                  className="w-full sm:min-w-32.5 h-10 px-2.5 bg-white text-slate-800 border border-white/30 rounded-lg text-xs font-medium outline-none focus:ring-2 focus:ring-white/40"
                >
                  <option value="" disabled>
                    Bitte wählen
                  </option>

                  {VALID_STREETS.map((street) => (
                    <option key={street} value={street}>
                      {street}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="time_ve"
                  className="block mb-1 text-[10px] font-semibold uppercase tracking-wider text-white/80"
                >
                  Uhrzeit
                </label>

                <input
                  type="time"
                  id="time_ve"
                  name="time"
                  value={currentData.time}
                  onChange={handleTimeChange}
                  required
                  className="w-full sm:min-w-31.25 h-10 px-2.5 bg-white text-slate-800 border border-white/30 rounded-lg text-xs font-medium outline-none focus:ring-2 focus:ring-white/40"
                />
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="p-4 sm:p-5">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h4 className="text-sm font-bold text-slate-800">
              Leitfähigkeitsmessung
            </h4>
            <p className="text-xs text-slate-400 mt-0.5">
              Elektrische Leitfähigkeit des Wassers
            </p>
          </div>

          <span className="px-2.5 py-1 rounded-md bg-violet-50 text-violet-700 text-[10px] font-bold tracking-wide">
            µS/cm
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
          <div className="group p-3.5 sm:p-4 rounded-xl border border-slate-200 bg-slate-50/70 transition-colors hover:border-violet-200 hover:bg-violet-50/30">
            <div className="flex items-center justify-between mb-3">
              <label htmlFor="ve_rlw" className={labelClassName}>
                LEITWERT ANZEIGE
              </label>

              <span className="w-2 h-2 rounded-full bg-violet-400" />
            </div>

            {readOnly ? (
              <div className="flex items-baseline gap-2 min-h-11">
                <span className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 tabular-nums">
                  {currentData.displayEc || "-"}
                </span>
                <span className="text-xs text-slate-400 font-medium">
                  µS/cm
                </span>
              </div>
            ) : (
              <div className="relative">
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  inputMode="decimal"
                  id="ve_rlw"
                  name="displayEc"
                  placeholder="Wert eingeben"
                  value={currentData.displayEc}
                  onChange={(event) => handleEcChange("displayEc", event)}
                  className={`${inputClassName} pr-16 text-base font-semibold tabular-nums`}
                />

                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] font-medium text-slate-400 pointer-events-none">
                  µS/cm
                </span>
              </div>
            )}

            <p className="text-[10px] text-slate-400 mt-2">
              Wert laut Geräteanzeige
            </p>
          </div>

          <div className="group p-3.5 sm:p-4 rounded-xl border border-slate-200 bg-slate-50/70 transition-colors hover:border-emerald-200 hover:bg-emerald-50/30">
            <div className="flex items-center justify-between mb-3">
              <label htmlFor="ve_mlw" className={labelClassName}>
                LEITWERT GEMESSEN
              </label>

              <span className="w-2 h-2 rounded-full bg-emerald-500" />
            </div>

            {readOnly ? (
              <div className="flex items-baseline gap-2 min-h-11">
                <span className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 tabular-nums">
                  {currentData.sampleEc || "-"}
                </span>
                <span className="text-xs text-slate-400 font-medium">
                  µS/cm
                </span>
              </div>
            ) : (
              <div className="relative">
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  inputMode="decimal"
                  id="ve_mlw"
                  name="sampleEc"
                  placeholder="Wert eingeben"
                  value={currentData.sampleEc}
                  onChange={(event) => handleEcChange("sampleEc", event)}
                  className={`${inputClassName} pr-16 text-base font-semibold tabular-nums`}
                />

                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] font-medium text-slate-400 pointer-events-none">
                  µS/cm
                </span>
              </div>
            )}

            <p className="text-[10px] text-slate-400 mt-2">
              Wert der manuellen Messung
            </p>
          </div>
        </div>

        <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
          <span className="text-[10px] text-slate-400">
            VE-Anlage · Messdaten
          </span>

          <span className="flex items-center gap-1.5 text-[10px] font-medium text-slate-500">
            <span
              className={`w-1.5 h-1.5 rounded-full ${
                readOnly ? "bg-slate-400" : "bg-emerald-500"
              }`}
            />
            {readOnly ? "Ansicht" : "Eingabemodus"}
          </span>
        </div>
      </div>
    </section>
  );
}

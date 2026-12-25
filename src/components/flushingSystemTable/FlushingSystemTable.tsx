import React, { type ChangeEvent } from "react";
import type {
  FlushingSystemFormData,
  FlushingSystemRowConfig,
  FlushingSystemRowData,
  FlushingSystemTableProps,
  FlushingSystemInputProps,
} from "./FlushingSystemTable.types";

interface ExtendedFlushingSystemTableProps extends FlushingSystemTableProps {
  readOnly?: boolean;
  time?: string;
  data?: FlushingSystemFormData;
  initialTime?: string;
  initialData?: FlushingSystemFormData;
  onTimeChange?: (newTime: string) => void;
  onInputChange?: (
    systemId: string,
    field: keyof FlushingSystemRowData,
    value: string,
    index?: number,
  ) => void;
}

const FLUSHING_SYSTEM_ROWS: FlushingSystemRowConfig[] = [
  {
    id: "sp1",
    label: "1",
    placeholderEc: "mS/cm",
    inputCountDisplayEc: 2,
    disabledFields: ["display_ph"],
    toleranceEc: 1.5,
  },
  {
    id: "sp2",
    label: "2",
    disabledFields: ["display_ec", "display_ph"],
  },
  {
    id: "sp3",
    label: "3",
    disabledFields: ["display_ec", "display_ph"],
  },
  {
    id: "sp4",
    label: "4",
    inputCountDisplayPh: 2,
    disabledFields: ["display_ec"],
    tolerancePh: 0.5,
  },
  {
    id: "sp5",
    label: "5",
    placeholderEc: "µS/cm",
    inputCountDisplayEc: 2,
    disabledFields: ["display_ph"],
    toleranceEc: 2.0,
  },
];

const calculateTolerance = (
  displayValue: string | string[],
  sampleValue: string,
  tolerance?: number,
): { status: "ok" | "error" | "neutral"; title: string } => {
  if (tolerance === undefined) return { status: "neutral", title: "" };

  const prVal = parseFloat(sampleValue);
  if (isNaN(prVal)) return { status: "neutral", title: "" };

  let anzSum = 0;
  let anzCount = 0;

  if (Array.isArray(displayValue)) {
    displayValue.forEach((val) => {
      const v = parseFloat(val);
      if (!isNaN(v)) {
        anzSum += v;
        anzCount++;
      }
    });
  } else {
    const v = parseFloat(displayValue);
    if (!isNaN(v)) {
      anzSum = v;
      anzCount = 1;
    }
  }

  if (anzCount === 0) return { status: "neutral", title: "" };

  const anzAvg = anzSum / anzCount;
  const diff = Math.abs(anzAvg - prVal);

  if (diff <= tolerance) {
    return {
      status: "ok",
      title: `OK (Abweichung: ${diff.toFixed(2)} | Max: ±${tolerance})`,
    };
  } else {
    return {
      status: "error",
      title: `Toleranz verletzt! (Abweichung: ${diff.toFixed(2)} | Max: ±${tolerance})`,
    };
  }
};

const FlushingSystemInput: React.FC<FlushingSystemInputProps> = ({
  id,
  value,
  onChange,
  isDisabled = false,
  isLastColumn = false,
  placeholder = "-",
  validationStatus = "neutral",
  validationTitle = "",
}) => {
  let statusClasses =
    "bg-white border-slate-300 focus:border-blue-500 focus:ring-blue-500";
  if (validationStatus === "ok") {
    statusClasses =
      "bg-green-100 border-green-500 text-green-900 focus:border-green-600 focus:ring-green-500";
  } else if (validationStatus === "error") {
    statusClasses =
      "bg-red-100 border-red-500 text-red-900 focus:border-red-600 focus:ring-red-500";
  }

  return (
    <td
      className={`p-1 sm:p-1.5 border-slate-200 ${!isLastColumn ? "border-r" : ""}`}
    >
      {isDisabled ? (
        <input
          type="text"
          id={`${id}_disabled`}
          name={`${id}_disabled`}
          value="X"
          disabled
          className="w-full py-1 bg-slate-100 border border-slate-200 rounded text-center text-slate-400 font-medium cursor-not-allowed select-none text-xs sm:text-sm"
        />
      ) : (
        <input
          type="number"
          step="any"
          placeholder={placeholder}
          id={id}
          name={id}
          value={value}
          onChange={onChange}
          title={validationTitle}
          className={`w-full px-1 py-1 rounded text-center font-semibold focus:outline-none focus:ring-1 transition-all [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none text-xs sm:text-sm shadow-inner placeholder-slate-400 ${statusClasses}`}
        />
      )}
    </td>
  );
};

export default function FlushingSystemTable({
  time,
  initialTime = "",
  data,
  initialData = {},
  onTimeChange,
  onInputChange,
  readOnly = false,
}: ExtendedFlushingSystemTableProps) {
  const currentTime = time !== undefined ? time : initialTime;
  const currentData = data !== undefined ? data : initialData;

  const handleTimeChange = (e: ChangeEvent<HTMLInputElement>) => {
    onTimeChange?.(e.target.value);
  };

  const renderReadOnlyValue = (val: string | string[], isX = false) => {
    if (isX) return "X";
    if (Array.isArray(val)) {
      const filtered = val.filter((v) => v !== "");
      return filtered.length > 0 ? filtered.join(" / ") : "-";
    }
    return val || "-";
  };

  const getReadOnlyStatusClasses = (
    status: "ok" | "error" | "neutral",
    isX = false,
  ) => {
    if (isX)
      return "font-bold text-slate-700 bg-slate-100 px-2 py-0.5 rounded block text-center";
    if (status === "ok") {
      return "font-semibold text-green-900 bg-green-100 border border-green-400 px-2 py-0.5 rounded block text-center";
    }
    if (status === "error") {
      return "font-semibold text-red-900 bg-red-100 border border-red-400 px-2 py-0.5 rounded block text-center";
    }
    return "text-slate-700 text-center block";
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
                <path d="M7.001 15.085A1.5 1.5 0 0 1 9 16.5" />
                <circle cx="18.5" cy="8.5" r="3.5" />
                <circle cx="7.5" cy="16.5" r="5.5" />
                <circle cx="7.5" cy="4.5" r="2.5" />
              </svg>
            </div>

            <div className="min-w-0">
              <h3 className="text-sm sm:text-base font-bold text-white tracking-wide">
                Spülteil: Leitwerte, pH-Werte
              </h3>
              <p className="text-[11px] text-white/70 mt-0.5">
                Spülanlage · Messprotokoll
              </p>
            </div>
          </div>

          {readOnly ? (
            <div className="shrink-0 px-3 py-2 rounded-lg bg-white/15 border border-white/20 text-xs sm:text-sm font-semibold text-white">
              {currentTime ? `${currentTime} Uhr` : "-"}
            </div>
          ) : (
            <input
              type="time"
              id="time_flushing"
              name="time_flushing"
              value={currentTime}
              onChange={handleTimeChange}
              className="flex ml-auto w-28 sm:w-auto sm:min-w-31.25 h-10 px-2.5 bg-white text-slate-800 border border-white/30 rounded-lg text-xs font-medium outline-none focus:ring-2 focus:ring-white/40"
            />
          )}
        </div>
      </div>

      <div className="w-full rounded-lg border border-slate-200 shadow-sm overflow-x-auto">
        <table className="w-full table-fixed border-collapse text-left text-xs sm:text-sm">
          <thead>
            <tr className="bg-slate-100 border-b border-slate-200 text-slate-700">
              <th className="p-2 text-center font-semibold border-r border-slate-200 w-[16%]">
                Spüle
              </th>
              <th className="p-2 text-center font-semibold border-r border-slate-200 w-[21%]">
                Anzeige LW
              </th>
              <th className="p-2 text-center font-semibold border-r border-slate-200 w-[21%]">
                Probe LW
              </th>
              <th className="p-2 text-center font-semibold border-r border-slate-200 w-[21%]">
                Anzeige pH
              </th>
              <th className="p-2 text-center font-semibold w-[21%]">
                Probe pH
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-200 bg-white">
            {FLUSHING_SYSTEM_ROWS.map((row) => {
              const rowState = currentData[row.id];

              const ecValidation = calculateTolerance(
                rowState?.display_ec,
                rowState?.sample_ec,
                row.toleranceEc,
              );

              const phValidation = calculateTolerance(
                rowState?.display_ph,
                rowState?.sample_ph,
                row.tolerancePh,
              );

              const isEcDisabled = row.disabledFields?.includes("display_ec");
              const isSampleEcDisabled =
                row.disabledFields?.includes("sample_ec");
              const isPhDisabled = row.disabledFields?.includes("display_ph");
              const isSamplePhDisabled =
                row.disabledFields?.includes("sample_ph");

              return (
                <tr
                  key={row.id}
                  className="hover:bg-slate-50/80 transition-colors"
                >
                  <td className="text-center p-2 font-semibold text-slate-800 border-r border-slate-200 bg-slate-50/50 whitespace-nowrap">
                    {row.label}
                  </td>

                  <td className="p-1 sm:p-1.5 border-r border-slate-200 text-center text-slate-700">
                    {readOnly ? (
                      <span
                        className={getReadOnlyStatusClasses(
                          "neutral",
                          isEcDisabled,
                        )}
                      >
                        {renderReadOnlyValue(
                          rowState?.display_ec,
                          isEcDisabled,
                        )}
                      </span>
                    ) : isEcDisabled ? (
                      <input
                        type="text"
                        id={`${row.id}_display_ec_disabled`}
                        name={`${row.id}_display_ec_disabled`}
                        value="X"
                        disabled
                        className="w-full py-1 bg-slate-100 border border-slate-200 rounded text-center text-slate-400 font-medium cursor-not-allowed select-none text-xs sm:text-sm"
                      />
                    ) : row.inputCountDisplayEc &&
                      row.inputCountDisplayEc > 1 ? (
                      <div className="flex gap-1">
                        {Array.from({ length: row.inputCountDisplayEc }).map(
                          (_, idx) => {
                            const inputId = `${row.id}_display_ec_${idx}`;
                            return (
                              <input
                                key={idx}
                                type="number"
                                step="any"
                                id={inputId}
                                name={inputId}
                                placeholder={row.placeholderEc ?? "-"}
                                value={
                                  Array.isArray(rowState?.display_ec)
                                    ? rowState.display_ec[idx] || ""
                                    : ""
                                }
                                onChange={(e) =>
                                  onInputChange?.(
                                    row.id,
                                    "display_ec",
                                    e.target.value,
                                    idx,
                                  )
                                }
                                className="w-1/2 min-w-0 px-0.5 py-1 bg-white border border-slate-300 rounded text-center text-slate-900 font-bold focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none text-xs sm:text-sm shadow-inner placeholder-slate-400"
                              />
                            );
                          },
                        )}
                      </div>
                    ) : (
                      <input
                        type="number"
                        step="any"
                        id={`${row.id}_display_ec`}
                        name={`${row.id}_display_ec`}
                        placeholder={row.placeholderEc ?? "-"}
                        value={(rowState?.display_ec as string) || ""}
                        onChange={(e) =>
                          onInputChange?.(row.id, "display_ec", e.target.value)
                        }
                        className="w-full px-1 py-1 bg-white border border-slate-300 rounded text-center text-slate-900 font-medium focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none text-xs sm:text-sm shadow-inner placeholder-slate-400"
                      />
                    )}
                  </td>

                  {readOnly ? (
                    <td className="p-1 sm:p-1.5 border-r border-slate-200 text-center text-slate-700">
                      <span
                        className={getReadOnlyStatusClasses(
                          ecValidation.status,
                          isSampleEcDisabled,
                        )}
                        title={ecValidation.title}
                      >
                        {renderReadOnlyValue(
                          rowState?.sample_ec,
                          isSampleEcDisabled,
                        )}
                      </span>
                    </td>
                  ) : (
                    <FlushingSystemInput
                      id={`${row.id}_pr_lw`}
                      value={(rowState?.sample_ec as string) || ""}
                      isDisabled={isSampleEcDisabled}
                      validationStatus={ecValidation.status}
                      validationTitle={ecValidation.title}
                      onChange={(e) =>
                        onInputChange?.(row.id, "sample_ec", e.target.value)
                      }
                    />
                  )}

                  <td className="p-1 sm:p-1.5 border-r border-slate-200 text-center text-slate-700">
                    {readOnly ? (
                      <span
                        className={getReadOnlyStatusClasses(
                          "neutral",
                          isPhDisabled,
                        )}
                      >
                        {renderReadOnlyValue(
                          rowState?.display_ph,
                          isPhDisabled,
                        )}
                      </span>
                    ) : isPhDisabled ? (
                      <input
                        type="text"
                        id={`${row.id}_display_ph_disabled`}
                        name={`${row.id}_display_ph_disabled`}
                        value="X"
                        disabled
                        className="w-full py-1 bg-slate-100 border border-slate-200 rounded text-center text-slate-400 font-medium cursor-not-allowed select-none text-xs sm:text-sm"
                      />
                    ) : row.inputCountDisplayPh &&
                      row.inputCountDisplayPh > 1 ? (
                      <div className="flex gap-1">
                        {Array.from({ length: row.inputCountDisplayPh }).map(
                          (_, idx) => {
                            const inputId = `${row.id}_display_ph_${idx}`;
                            return (
                              <input
                                key={idx}
                                type="number"
                                step="any"
                                id={inputId}
                                name={inputId}
                                placeholder="-"
                                value={
                                  Array.isArray(rowState?.display_ph)
                                    ? rowState.display_ph[idx] || ""
                                    : ""
                                }
                                onChange={(e) =>
                                  onInputChange?.(
                                    row.id,
                                    "display_ph",
                                    e.target.value,
                                    idx,
                                  )
                                }
                                className="w-1/2 min-w-0 px-0.5 py-1 bg-white border border-slate-300 rounded text-center text-slate-900 font-bold focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none text-xs sm:text-sm shadow-inner placeholder-slate-400"
                              />
                            );
                          },
                        )}
                      </div>
                    ) : (
                      <input
                        type="number"
                        step="any"
                        id={`${row.id}_display_ph`}
                        name={`${row.id}_display_ph`}
                        placeholder="-"
                        value={(rowState?.display_ph as string) || ""}
                        onChange={(e) =>
                          onInputChange?.(row.id, "display_ph", e.target.value)
                        }
                        className="w-full px-1 py-1 bg-white border border-slate-300 rounded text-center text-slate-900 font-medium focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none text-xs sm:text-sm shadow-inner placeholder-slate-400"
                      />
                    )}
                  </td>

                  {readOnly ? (
                    <td className="p-1 sm:p-1.5 text-center text-slate-700">
                      <span
                        className={getReadOnlyStatusClasses(
                          phValidation.status,
                          isSamplePhDisabled,
                        )}
                        title={phValidation.title}
                      >
                        {renderReadOnlyValue(
                          rowState?.sample_ph,
                          isSamplePhDisabled,
                        )}
                      </span>
                    </td>
                  ) : (
                    <FlushingSystemInput
                      id={`${row.id}_pr_ph`}
                      value={(rowState?.sample_ph as string) || ""}
                      isDisabled={isSamplePhDisabled}
                      validationStatus={phValidation.status}
                      validationTitle={phValidation.title}
                      isLastColumn
                      onChange={(e) =>
                        onInputChange?.(row.id, "sample_ph", e.target.value)
                      }
                    />
                  )}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}

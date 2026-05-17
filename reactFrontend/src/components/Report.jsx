import React, { useState } from "react";
import axiosInstance from "../utils/axiosInstance";
import { Download, Check } from "lucide-react";
import Header from "./common/Header";
import { toast } from "sonner";

const FIELDS = [
  { key: "alumni",        label: "Alumni"           },
  { key: "alumniCompany", label: "Company"           },
  { key: "alumniPost",    label: "Post"              },
  { key: "alumniBatch",   label: "Batch"             },
  { key: "title",         label: "Talk Title"        },
  { key: "description",   label: "Talk Description"  },
  { key: "time",          label: "Talk Date"         },
  { key: "location",      label: "Venue"             },
  { key: "organizedBy",   label: "Organizer"         },
  { key: "status",        label: "Status"            },
  { key: "classJoined",   label: "Classes Joined"    },
];

function Report() {
  const [selectedArray, setSelectedArray] = useState([]);
  const [loading, setLoading] = useState(false);

  const toggle = (key) =>
    setSelectedArray((prev) =>
      prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]
    );

  const selectAll = () =>
    setSelectedArray(
      selectedArray.length === FIELDS.length ? [] : FIELDS.map((f) => f.key)
    );

  const submit = async () => {
    if (selectedArray.length === 0) {
      toast.error("Please select at least one field to include in the report.");
      return;
    }
    try {
      setLoading(true);
      const res = await axiosInstance.post(
        "/report",
        { selectedFields: selectedArray },
        { responseType: "blob" }
      );
      const url = window.URL.createObjectURL(
        new Blob([res.data], {
          type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        })
      );
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", "report.xlsx");
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    } catch (err) {
      console.error("Error downloading report:", err);
      toast.error("Something went wrong while generating the report.");
    } finally {
      setLoading(false);
    }
  };

  const allSelected = selectedArray.length === FIELDS.length;
  const noneSelected = selectedArray.length === 0;

  return (
    <div className="flex flex-col h-full w-full p-5 md:p-6 gap-5 bg-gray-50/50">

      {/* ── Outer card ── */}
      <div className="flex flex-col flex-1 min-h-0 bg-white border border-red-100/70 rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.07)] overflow-hidden">

        {/* ── Card header ── */}
        <div className="px-5 pt-5 pb-4 border-b border-red-50 shrink-0">
          <Header
            value={{
              title1: "Generate Report",
              description1:
                "Customise the data you want to include in your downloadable Excel report. Pick only the fields relevant to your analysis.",
              section: "report",
            }}
            setters={{}}
          />
        </div>

        {/* ── Card body ── */}
        <div className="flex flex-col flex-1 min-h-0 p-5 gap-5">

          {/* Section label + select-all toggle */}
          <div className="flex items-center gap-2 shrink-0">
            <span className="w-1 h-1 rounded-full bg-red-400" />
            <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">
              Select Fields
            </p>
            <div className="flex-1 h-px bg-red-50" />
            <button
              onClick={selectAll}
              className="text-[10.5px] font-semibold text-red-500 hover:text-red-700 transition-colors"
            >
              {allSelected ? "Deselect All" : "Select All"}
            </button>
          </div>

          {/* Field grid */}
          <div className="flex-1 overflow-y-auto no-scrollbar">
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
              {FIELDS.map(({ key, label }) => {
                const isSelected = selectedArray.includes(key);
                return (
                  <button
                    key={key}
                    onClick={() => toggle(key)}
                    className={`group flex items-center justify-between w-full rounded-xl px-3.5 py-2.5
                      border transition-all duration-150 text-left
                      ${isSelected
                        ? "bg-red-50 border-red-200 shadow-sm"
                        : "bg-gray-50/80 border-gray-100 hover:bg-red-50/40 hover:border-red-100"
                      }`}
                  >
                    {/* Label */}
                    <span
                      className={`text-[11.5px] font-semibold truncate transition-colors
                        ${isSelected ? "text-red-600" : "text-gray-700 group-hover:text-gray-900"}`}
                    >
                      {label}
                    </span>

                    {/* Checkbox */}
                    <span
                      className={`ml-2 shrink-0 w-4.5 h-4.5 flex items-center justify-center rounded-md border transition-all
                        ${isSelected
                          ? "bg-red-600 border-red-600"
                          : "border-gray-300 group-hover:border-red-300 bg-white"
                        }`}
                    >
                      <Check
                        className={`w-2.5 h-2.5 transition-opacity ${isSelected ? "text-white opacity-100" : "opacity-0"}`}
                      />
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* ── Footer bar ── */}
          <div className="shrink-0 flex flex-col sm:flex-row items-center justify-between gap-3 pt-4 border-t border-red-50">

            {/* Selection count */}
            <div className="flex items-center gap-2">
              {noneSelected ? (
                <p className="text-[11.5px] text-gray-400">No fields selected yet.</p>
              ) : (
                <>
                  <span className="inline-flex items-center px-2.5 py-0.5 text-[10.5px] font-bold rounded-full bg-red-50 text-red-600 border border-red-100">
                    <span className="w-1 h-1 rounded-full bg-current mr-1.5 opacity-70" />
                    {selectedArray.length} / {FIELDS.length} selected
                  </span>
                  <button
                    onClick={() => setSelectedArray([])}
                    className="text-[10.5px] text-gray-400 hover:text-red-500 transition-colors font-medium"
                  >
                    Clear
                  </button>
                </>
              )}
            </div>

            {/* Download button */}
            <button
              onClick={submit}
              disabled={loading || noneSelected}
              className={`flex items-center gap-2 px-5 py-2 rounded-full text-[12px] font-semibold
                shadow-md transition-all duration-200 text-white
                ${loading || noneSelected
                  ? "bg-red-200 cursor-not-allowed shadow-none"
                  : "bg-gradient-to-r from-red-600 to-red-400 hover:from-red-700 hover:to-red-500 hover:shadow-red-200"
                }`}
            >
              <Download className="w-3.5 h-3.5" />
              {loading ? "Generating…" : "Download Report"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Report;
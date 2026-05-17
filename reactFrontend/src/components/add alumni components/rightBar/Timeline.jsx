import React, { useRef, useEffect, useState } from "react";

function Timeline({ careerTimeline }) {
  const containerRef = useRef(null);
  const lastItemRef = useRef(null);
  const [lineHeight, setLineHeight] = useState(0);

  useEffect(() => {
    if (containerRef.current && lastItemRef.current) {
      const containerTop = containerRef.current.getBoundingClientRect().top;
      const lastItemTop = lastItemRef.current.getBoundingClientRect().top;
      setLineHeight(lastItemTop - containerTop);
    }
  }, [careerTimeline]);

  const reversed = [...careerTimeline].reverse();

  return (
    <div className="flex flex-col h-full w-full">

      {/* Vertical scroll area */}
      <div
        ref={containerRef}
        className="relative flex-1 overflow-y-auto no-scrollbar pl-7 py-1 space-y-3"
      >
        {/* Gradient timeline spine */}
        <div
          className="absolute left-[11px] top-0 w-[2px] rounded-full bg-gradient-to-b from-red-400 via-red-300 to-red-100"
          style={{ height: `${lineHeight}px` }}
        />

        {reversed.map((timeline, idx) => {
          const isCurrent = idx === 0;

          return (
            <div
              key={idx}
              ref={idx === careerTimeline.length - 1 ? lastItemRef : null}
              className="relative"
            >
              {/* Node dot */}
              {isCurrent && (
                <span className="absolute -left-[19px] top-3.5 w-3 h-3 rounded-full bg-green-400 border-2 border-white shadow-sm animate-ping [animation-duration:2s]" />
              )}
              <span
                className={`absolute -left-[19px] top-3.5 w-3 h-3 rounded-full border-2 border-white shadow-sm
                  ${isCurrent ? "bg-green-500" : "bg-red-300"}`}
              />

              {/* Card */}
              <div
                className={`group bg-white border rounded-xl p-3 shadow-sm transition-all duration-200
                  ${isCurrent
                    ? "border-green-100 hover:border-green-300 hover:shadow-md"
                    : "border-gray-100 hover:border-red-200 hover:shadow-md"
                  }`}
              >
                {/* Company + Year/Current badge */}
                <div className="flex items-center justify-between gap-2">
                  <h3
                    className={`text-[12px] font-bold text-gray-800 truncate transition-colors
                      ${isCurrent
                        ? "group-hover:text-green-600"
                        : "group-hover:text-red-600"
                      }`}
                  >
                    {timeline.company}
                  </h3>

                  <span
                    className={`shrink-0 text-[9.5px] font-bold px-2 py-0.5 rounded-full border transition-all
                      ${isCurrent
                        ? "bg-green-50 text-green-700 border-green-200 group-hover:bg-green-100"
                        : "bg-gray-50 text-gray-500 border-gray-200 group-hover:bg-red-50 group-hover:text-red-600 group-hover:border-red-200"
                      }`}
                  >
                    {isCurrent ? "Current" : timeline.year}
                  </span>
                </div>

                {/* Role */}
                <p className="mt-1 text-[11.5px] font-medium text-gray-500 leading-snug">
                  {timeline.role}
                </p>

                {/* Location — subtle, if present */}
                {timeline.location && (
                  <p className="mt-0.5 text-[10.5px] text-gray-400 leading-none">
                    {timeline.location}
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Timeline;
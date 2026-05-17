import React from "react";

const InfoItem = ({ icon, label, value }) => (
  <div className="flex items-center gap-2.5 py-2.5 px-1 group">
    {/* Icon wrapper */}
    <div className="w-6 h-6 rounded-md bg-gray-50 border border-gray-100 flex items-center justify-center shrink-0 group-hover:bg-red-50 group-hover:border-red-100 transition-all duration-200">
      {icon}
    </div>

    {/* Label + Value */}
    <div className="flex flex-col min-w-0 flex-1">
      <span className="text-[9.5px] font-bold uppercase tracking-widest text-gray-400 leading-none mb-0.5">
        {label}
      </span>
      <span className="text-[12px] font-semibold text-gray-800 truncate leading-snug">
        {value}
      </span>
    </div>
  </div>
);

export default InfoItem;
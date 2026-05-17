import React from 'react'
import { useSelector } from 'react-redux'
import { FiSearch } from "react-icons/fi";
import { RiResetLeftFill } from "react-icons/ri";
import { IoClose } from "react-icons/io5";

function Header({ value, setters, handleReset }) {
  const {
    isEditing, errorMessage, title1, section,
    description1, title2, description2, triggerReset,
  } = value;
  const { setErrorMessage, setIsAdding, setTriggerReset, setIsSeaching } = setters;
  const { isDesktop, isTablet } = useSelector((state) => state.ui);

  return (
    <>
      <div className="flex w-full justify-between items-start gap-3">
        {/* Title block */}
        <div>
          <h1 className="font-bold text-xl text-red-700 tracking-tight leading-tight">
            {isEditing ? title2 : title1}
          </h1>
          <p className="text-xs text-gray-400 mt-1 leading-relaxed">
            {isEditing ? description2 : description1}
          </p>
        </div>

        {/* Actions */}
        {section !== 'report' && (
          <div className="flex items-center gap-2 shrink-0">
            {/* Reset Button */}
            <button
              onClick={() => setTriggerReset(!triggerReset)}
              type="button"
              className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl border border-gray-200 text-gray-500 bg-white hover:bg-gray-50 hover:text-gray-700 transition-all shadow-sm text-sm"
            >
              <RiResetLeftFill size={14} />
              {(isDesktop || isTablet) && (
                <span className="text-xs font-medium">Reset</span>
              )}
            </button>

            {/* Search / Back Button */}
            <button
              onClick={() => {
                if (section === 'planMeet') setIsSeaching(false);
                setIsAdding(false);
              }}
              className="
                group relative w-9 h-9 md:w-10 md:h-10 flex items-center justify-center
                rounded-full bg-gradient-to-br from-red-600 to-red-400
                shadow-md hover:shadow-red-200 hover:shadow-lg
                transition-all duration-200 cursor-pointer focus:outline-none
              "
            >
              <FiSearch className="text-white text-base transition-transform duration-200 group-hover:scale-110" />
            </button>
          </div>
        )}
      </div>

      {/* Divider */}
      <hr className="border-red-100 mt-3" />

      {/* Error Message */}
      {errorMessage && (
        <div className="mt-2 text-xs text-red-600 bg-red-50 border border-red-200 px-3 py-2 rounded-xl flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-3.5 w-3.5 text-red-500 shrink-0"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01M21 12A9 9 0 113 12a9 9 0 0118 0z" />
            </svg>
            <span>{errorMessage}</span>
          </div>
          <button
            onClick={() => setErrorMessage("")}
            className="text-red-400 hover:text-red-600 transition-colors shrink-0"
          >
            <IoClose size={14} />
          </button>
        </div>
      )}
    </>
  );
}

export default Header;
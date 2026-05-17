import React, { useState } from "react";
import { IoAddOutline } from "react-icons/io5";
import { FiSearch } from "react-icons/fi";
import RightBar from "../add alumni components/rightBar/RightBar";
import Timeline from "../add alumni components/rightBar/Timeline";
import { useSelector } from "react-redux";
import GalleryModel from "../plan meet components/gallery-components/GalleryModel";
import DesktopList from "../common/List/Desktop";
import MobileList from "../common/List/Mobile";

function Search({ handleDelete, values, setters }) {
  const {
    section, Step, search, list, clickedItem, isAction, isAdding,
    isGalleryOpen, mediaInputFields, imageIds, mobileViewImages,
    mobileViewVideo, isVideoSelected, isImagesSelected,
    isMediaUploadModelOpen, meetId, allMeets,
  } = values;

  const {
    setShowDeleteConfirm, setDeletingAlumniId, setDeletingMeetId,
    setSearch, setClickedItem, setIsAction, setIsAdding, setIsGalleryOpen,
    setStep, handleMediaUpdate, setImageIds, handleMobileMediaChange,
    setIsMediaUploadModelOpen, setMobileViewImages, setMobileViewVideo,
    setIsVideoSelected, setIsImagesSelected, handleMobileViewMediaSubmit,
  } = setters;

  const { isTablet, screenWidth, isDesktop } = useSelector((state) => state.ui);

  const [RpProfile, setRpProfile] = useState("");
  const [RpName, setRpName] = useState("");
  const [Rpquote, setRpQuote] = useState("");
  const [Rpbatch, setRpBatch] = useState("");
  const [RpcurrentRole, setRpCurrentRole] = useState("");
  const [RpcurrentCompany, setRpCurrentCompany] = useState("");
  const [RpEmail, setRpEmail] = useState("");
  const [RplinkedIn, setRpLinkedIn] = useState("");
  const [Rpachievement, setRpAchievement] = useState([]);
  const [RpcareerTimeline, setRpCareerTimeline] = useState([{}]);
  const [selectedMeetArray, setSelectedMeetArray] = useState([]);
  const [isRightPanelOpen, setIsRightPanelOpen] = useState(false);

  const handleAddNew = () => {
    if (section === "addAlumni") {
      setters.setname("");
      setters.setProfilePic(null);
      setters.setBatch("");
      setters.setLinkedIn("");
      setters.setEmail("");
      setters.setCurrentCompany("");
      setters.setCurrentRole("");
      setters.setCareerTimeline([{ year: "", role: "", company: "", location: "" }]);
      setters.setAchievement([]);
      setters.setQuote("");
      setters.setErrorMessage("");
      setters.setNewAch("");
    } else {
      setImageIds([]);
      setters.setSearch("");
      setters.setAlumniId("");
      setters.setTitle("");
      setters.setClassJoined([]);
      setters.setOrganizedBy("");
      setters.setLocation("");
      setters.setDate("");
      setters.setAlumni("");
      setters.setUpdatingMeetId("");
      setters.setDescription("");
      setters.setImages([]);
      setters.setPreviewURL("");
      setters.setClickedItem(-1);
      setters.setIsAction(false);
      setters.setIsEditing(false);
      setters.setDeletingMeetId("");
      setters.setAlumniName("");
      setters.setMeetId("");
      setters.setIsVideoUploaded(false);
      setters.setIsImagesUploaded(false);
      setters.setImageIds([]);
      setters.setMobileViewImages([]);
      setters.setMobileViewVideo(null);
      setters.setIsVideoSelected(false);
      setters.setIsImagesSelected(false);
      setters.setVideo(null);
    }
    setIsAdding(!isAdding);
    setters.setIsEditing(false);
    setters.setStep(1);
    setters.setPreviewURL(null);
  };

  const sharedListProps = {
    selectedMeetArray, section, list, setClickedItem, handleDelete,
    clickedItem, isAction, setIsAction, setters, setSelectedMeetArray,
    setRpProfile, setRpAchievement, setRpBatch, setRpCareerTimeline,
    setRpCurrentCompany, setRpCurrentRole, setRpEmail, setIsAdding,
    setIsRightPanelOpen, setRpLinkedIn, setRpName, setRpQuote,
    setSearch, isAdding, search, setShowDeleteConfirm, setDeletingAlumniId,
    setDeletingMeetId, setStep, Step, setImageIds,
  };

  return (
    <div className="absolute w-full h-full overflow-hidden backdrop-blur-md md:p-4 py-3 top-0 left-0 flex flex-col z-10 bg-white/80">

      {/* Right Panel */}
      <div
        className={`z-10 absolute md:-top-4 -top-16 w-72 h-screen right-0 transform ${
          isRightPanelOpen ? "md:translate-x-0" : "md:translate-x-[30vw] translate-x-full"
        } transition-transform duration-300 rounded-l-2xl shadow-xl`}
      >
        <RightBar
          values={{
            isGalleryOpen, setIsGalleryOpen, section,
            RpProfile, RpName, Rpquote, Rpbatch, RpcurrentRole,
            RpcurrentCompany, RpEmail, RplinkedIn, Rpachievement,
            RpcareerTimeline, setIsRightPanelOpen, selectedMeetArray,
            meetId, allMeets,
          }}
        />
      </div>

      {/* Gallery Modal */}
      {section === "planMeet" && (
        <div className={`
          fixed top-0 right-0 h-screen z-50 bg-white shadow-2xl
          transition-all duration-400
          ${isGalleryOpen ? "translate-x-0 opacity-100" : "translate-x-full opacity-0"}
          w-full sm:w-[calc(100vw-15rem)]
        `}>
          <GalleryModel
            values={{
              selectedMeetArray, mediaInputFields, imageIds, isGalleryOpen,
              mobileViewImages, mobileViewVideo, isVideoSelected, isImagesSelected,
              isMediaUploadModelOpen, meetId, allMeets,
            }}
            setters={{
              setIsGalleryOpen, handleMediaUpdate, setImageIds,
              handleMobileMediaChange, setIsMediaUploadModelOpen,
              setMobileViewImages, setMobileViewVideo, setIsVideoSelected,
              setIsImagesSelected, handleMobileViewMediaSubmit,
            }}
          />
        </div>
      )}

      {/* Top Bar */}
      <div className="w-full px-4 md:px-6 py-3 flex flex-col gap-3">

        {/* Search input */}
        <div className="w-full md:w-[45%] h-10 bg-white rounded-full flex items-center px-3.5 shadow-sm border border-red-100 transition-all duration-200 hover:shadow-md hover:border-red-200 focus-within:ring-2 focus-within:ring-red-200 focus-within:border-red-300">
          <FiSearch className="text-red-400 text-sm shrink-0" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1 h-full bg-transparent outline-none px-2.5 text-sm text-gray-700 placeholder-gray-400"
            placeholder={section === "addAlumni" ? "Search alumni…" : "Search talks…"}
          />
        </div>

        {/* Title + Add button row */}
        <div className="w-full flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2">
          <div>
            <h1 className="text-lg sm:text-xl font-bold tracking-tight bg-gradient-to-r from-red-600 to-red-400 bg-clip-text text-transparent">
              {section === "addAlumni" ? "Alumni Profiles" : "Alumni Talks"}
            </h1>
            <p className="text-[11px] text-gray-400 mt-0.5">
              {section === "addAlumni"
                ? "Browse and manage all alumni records"
                : "View and schedule alumni talk sessions"}
            </p>
          </div>

          <button
            onClick={handleAddNew}
            className="
              flex justify-center items-center gap-1.5
              bg-gradient-to-r from-red-600 to-red-500
              hover:from-red-700 hover:to-red-600
              text-white px-4 py-2 rounded-xl
              shadow-md shadow-red-100
              transition-all duration-200
              text-sm font-semibold
              w-full sm:w-auto
            "
          >
            <IoAddOutline size={16} />
            <span>{section === "addAlumni" ? "Add Alumni" : "Schedule Talk"}</span>
          </button>
        </div>

        {/* Thin divider */}
        <hr className="border-red-100" />
      </div>

      {/* List */}
      {isTablet || isDesktop ? (
        <DesktopList props={sharedListProps} />
      ) : (
        <MobileList props={sharedListProps} />
      )}
    </div>
  );
}

export default Search;
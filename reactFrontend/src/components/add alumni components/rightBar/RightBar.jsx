import React, { useState } from "react";
import Alumni from "./Alumni";
import Meet from "./Meet";

function RightBar({ values }) {
  const {
    section,
    RpProfile, RpName, Rpquote, Rpbatch,
    RpcurrentRole, RpcurrentCompany, RpEmail,
    RplinkedIn, Rpachievement, RpcareerTimeline,
    setIsRightPanelOpen, setIsGalleryOpen,
    meetId, allMeets, isGalleryOpen,
  } = values;

  const selectedMeetArray =
    allMeets?.find((meet) => String(meet._id) === String(meetId)) || [];

  const [isTimelineOpen, setIsTimelineOpen] = useState(false);

  return (
    <div
      className="
        w-full h-full absolute flex flex-col overflow-hidden
        bg-white/95 backdrop-blur-xl
        border border-red-100/60
        rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.09)]
        pt-16 md:pt-0 px-5 pb-5 md:p-6
      "
    >
      {section === "addAlumni" ? (
        <Alumni
          values={{
            isTimelineOpen, RpEmail, RpName, RpProfile,
            Rpachievement, Rpbatch, RpcareerTimeline,
            RpcurrentCompany, RpcurrentRole, RplinkedIn, Rpquote,
          }}
          setters={{ setIsTimelineOpen, setIsRightPanelOpen }}
        />
      ) : (
        <Meet
          values={{ isTimelineOpen, selectedMeetArray, isGalleryOpen }}
          setters={{ setIsGalleryOpen, setIsRightPanelOpen, setIsTimelineOpen }}
        />
      )}
    </div>
  );
}

export default RightBar;
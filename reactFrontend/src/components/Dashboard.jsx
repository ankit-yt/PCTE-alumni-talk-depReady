import React from "react";
import { useSelector } from "react-redux";
import { feedbackPagination } from "../api/feedback.api";
import { useInfiniteQuery } from "@tanstack/react-query";
import { LiaGraduationCapSolid } from "react-icons/lia";
import { CalendarDaysIcon } from "@heroicons/react/24/outline";
import { Link } from "react-router-dom";
import { Calendar, MapPin, Clock } from "lucide-react";
import { FaTimeline } from "react-icons/fa6";

function Dashboard() {
  const alumni = useSelector((state) => state.alumni);
  const meet = useSelector((state) => state.meet);
  const { user } = useSelector((state) => state.user);

  const completedMeet = meet.filter((m) => m.status === "Completed");
  const nextTalk =
    meet
      .filter((m) => m.status === "Upcoming")
      .sort((a, b) => new Date(b.time) - new Date(a.time)) || [];

  let diffDay = 0;
  if (nextTalk.length > 0) {
    const diff = new Date(nextTalk[0].time) - new Date();
    diffDay = Math.ceil(diff / (1000 * 60 * 60 * 24));
  }

  const pastTalks = meet
    .filter((m) => m.status === "Completed")
    .sort((a, b) => new Date(b.time) - new Date(a.time));

  const { data, fetchNextPage, hasNextPage, isFetchingNextPage } =
    useInfiniteQuery({
      queryKey: ["feedbacks"],
      queryFn: ({ pageParam = 1 }) => feedbackPagination(pageParam, 5),
      getNextPageParam: (lastPage, allPages) =>
        lastPage.data.hasMore ? allPages.length + 1 : undefined,
      staleTime: 1000 * 60 * 5,
    });

  const feedbacks = data?.pages.flatMap((p) => p.data.feedbacks) || [];

  const displayName =
    user.data.name.slice(0, 1).toUpperCase() + user.data.name.slice(1);

  return (
    <div className="h-full w-full flex flex-col gap-5 p-5 md:p-6 overflow-y-auto no-scrollbar bg-gray-50/50">

      {/* ── Page header ── */}
      <div className="bg-white border border-red-100/70 rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.07)] px-5 py-4">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-0.5">
              Overview
            </p>
            <h1 className="text-sm font-bold text-gray-800 leading-snug">
              Welcome back,{" "}
              <span className="text-red-600">{displayName}</span>
            </h1>
          </div>

          {/* Avatar */}
          <div className="relative shrink-0">
            <div className="absolute -inset-1 rounded-full bg-red-100 -z-10 blur-sm opacity-60" />
            <div className="w-10 h-10 rounded-full border-[3px] border-red-200 overflow-hidden shadow-md">
              <img
                className="w-full h-full object-cover"
                src={user.data.avatar?.url}
                alt={displayName}
              />
            </div>
          </div>
        </div>
      </div>

      {/* ── Stat cards row ── */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">

        {/* Total Alumni */}
        <div className="bg-white border border-red-100/70 rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.07)] p-5">
          <div className="flex items-center gap-1.5 mb-3">
            <span className="w-1 h-1 rounded-full bg-red-400" />
            <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">
              Total Alumni
            </p>
          </div>
          <div className="flex items-end gap-3">
            <h2 className="text-4xl font-extrabold text-gray-800 leading-none">
              {alumni.length}
            </h2>
            <div className="mb-1 w-8 h-8 rounded-full bg-red-50 border border-red-100 flex items-center justify-center">
              <LiaGraduationCapSolid size={16} className="text-red-400" />
            </div>
          </div>
          <p className="text-[10.5px] text-gray-400 mt-2">Updated just now</p>
        </div>

        {/* Total Talks */}
        <div className="bg-white border border-red-100/70 rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.07)] p-5">
          <div className="flex items-center gap-1.5 mb-3">
            <span className="w-1 h-1 rounded-full bg-blue-400" />
            <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">
              Total Talks
            </p>
          </div>
          <div className="flex items-end gap-3">
            <h2 className="text-4xl font-extrabold text-gray-800 leading-none">
              {completedMeet.length}
            </h2>
            <div className="mb-1 w-8 h-8 rounded-full bg-blue-50 border border-blue-100 flex items-center justify-center">
              <CalendarDaysIcon className="w-4 h-4 text-blue-400" />
            </div>
          </div>
          <p className="text-[10.5px] text-gray-400 mt-2">Updated just now</p>
        </div>

        {/* Upcoming Talk */}
        <div className="bg-white border border-red-100/70 rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.07)] p-5">
          {nextTalk.length > 0 ? (
            <>
              <div className="flex items-center gap-1.5 mb-3">
                <span className="w-1 h-1 rounded-full bg-green-400" />
                <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">
                  Upcoming Talk
                </p>
              </div>

              {/* Alumni avatar + name */}
              <div className="flex items-center gap-2.5 mb-3">
                <div className="w-8 h-8 rounded-full border-2 border-red-200 overflow-hidden shadow-sm shrink-0">
                  <img
                    className="w-full h-full object-cover object-top"
                    src={nextTalk[0].alumni[0]?.profilePic}
                    alt="Alumni"
                  />
                </div>
                <p className="text-[12px] font-semibold text-gray-800 truncate">
                  {nextTalk[0].title}
                </p>
              </div>

              {/* Details */}
              <div className="flex flex-col gap-1.5 divide-y divide-gray-50">
                <div className="flex items-center gap-2 pb-1.5">
                  <MapPin size={12} className="text-red-400 shrink-0" />
                  <span className="text-[11.5px] text-gray-700 truncate">{nextTalk[0]?.location}</span>
                </div>
                <div className="flex items-center gap-2 py-1.5">
                  <Calendar size={12} className="text-blue-400 shrink-0" />
                  <span className="text-[11.5px] text-gray-700">
                    {new Date(nextTalk[0]?.time).toLocaleDateString("en-US", {
                      month: "short", day: "2-digit", year: "numeric",
                    })}
                  </span>
                </div>
                <div className="flex items-center justify-between pt-1.5">
                  <div className="flex items-center gap-2">
                    <Clock size={12} className="text-green-500 shrink-0" />
                    <span className="text-[11.5px] text-gray-400">Countdown</span>
                  </div>
                  <span className="text-[11.5px] font-bold text-gray-800">
                    {diffDay} days
                  </span>
                </div>
              </div>
            </>
          ) : (
            <div className="flex flex-col items-center justify-center text-center h-full py-4 gap-3">
              <p className="text-[12px] font-semibold text-gray-700">
                No upcoming talks scheduled
              </p>
              <p className="text-[11px] text-gray-400 italic leading-relaxed">
                Spread the word and invite the next alumni speaker!
              </p>
              <Link
                to="/admin/plan-meet"
                className="mt-1 px-4 py-1.5 text-[11.5px] font-semibold text-white
                           bg-gradient-to-r from-red-600 to-red-400 hover:from-red-700 hover:to-red-500
                           rounded-full shadow-md transition-all"
              >
                Announce a Talk
              </Link>
            </div>
          )}
        </div>
      </div>

      {/* ── Bottom panels ── */}
      <div className="flex flex-col lg:flex-row gap-4 flex-1 min-h-0">

        {/* Past Talks */}
        {pastTalks.length > 0 && (
          <div className="w-full lg:w-2/5 bg-white border border-red-100/70 rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.07)] p-5 flex flex-col min-h-0">
            {/* Section header */}
            <div className="flex items-center gap-1.5 mb-4 shrink-0">
              <span className="w-1 h-1 rounded-full bg-red-400" />
              <h2 className="text-[10px] font-bold uppercase tracking-widest text-gray-400">
                Past Talks
              </h2>
              <div className="flex-1 h-px bg-red-50" />
              <span className="text-[10px] text-gray-400">Recent sessions</span>
            </div>

            <ul className="flex flex-col gap-1 overflow-y-auto no-scrollbar flex-1 divide-y divide-gray-50">
              {pastTalks.map((talk, index) => (
                <li
                  key={index}
                  className="flex justify-between items-start py-2.5 px-2 rounded-xl
                             hover:bg-red-50/40 transition-colors group"
                >
                  <div className="flex-1 min-w-0">
                    <h3 className="text-[12px] font-semibold text-gray-800 truncate group-hover:text-red-600 transition-colors">
                      {talk.title}
                    </h3>
                    <p className="text-[10.5px] text-gray-400 mt-0.5">
                      by {talk.alumni[0].name}
                    </p>
                  </div>
                  <div className="text-right shrink-0 ml-3">
                    <span className="block text-[11px] font-medium text-gray-700">
                      {new Date(talk.time).toLocaleDateString("en-US", {
                        month: "short", day: "numeric",
                      })}
                    </span>
                    <span className="text-[10.5px] text-red-500">
                      {talk.location}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Feedback */}
        {feedbacks.length > 0 && (
          <div className="w-full lg:flex-1 bg-white border border-red-100/70 rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.07)] p-5 flex flex-col min-h-0">
            {/* Section header */}
            <div className="flex items-center gap-1.5 mb-4 shrink-0">
              <span className="w-1 h-1 rounded-full bg-red-400" />
              <h2 className="text-[10px] font-bold uppercase tracking-widest text-gray-400">
                Feedback
              </h2>
              <div className="flex-1 h-px bg-red-50" />
              <span className="text-[10px] text-gray-400">Updated just now</span>
            </div>

            <ul className="flex flex-col gap-2.5 overflow-y-auto no-scrollbar flex-1">
              {feedbacks.map((f, i) => (
                <li
                  key={i}
                  className="flex justify-between items-start gap-3 bg-gray-50/60 border border-gray-100
                             rounded-xl px-3.5 py-3 hover:border-red-100 hover:bg-red-50/30 transition-all"
                >
                  <div className="flex gap-2.5">
                    {/* Avatar initial */}
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-red-600 to-red-400
                                    text-white flex items-center justify-center text-[12px] font-bold shrink-0 shadow-sm">
                      {f.name?.charAt(0)?.toUpperCase() || "U"}
                    </div>
                    <div>
                      <p className="text-[12px] font-semibold text-gray-800">{f.name}</p>
                      <p className="text-[10.5px] text-gray-400 mb-1">Shared a review</p>
                      <p className="text-[11.5px] text-gray-600 leading-relaxed">
                        "{f.comment}"
                      </p>
                    </div>
                  </div>

                  {/* New badge */}
                  {new Date(f.createdAt).toLocaleDateString() ===
                    new Date().toLocaleDateString() && (
                    <span className="shrink-0 inline-flex items-center px-2.5 py-0.5 text-[10px] font-bold
                                     rounded-full border bg-green-50 text-green-700 border-green-200">
                      <span className="w-1 h-1 rounded-full bg-current mr-1.5 opacity-70" />
                      New
                    </span>
                  )}
                </li>
              ))}
            </ul>

            {/* Load more */}
            <div className="pt-4 flex justify-center shrink-0">
              <button
                onClick={() => fetchNextPage()}
                disabled={!hasNextPage || isFetchingNextPage}
                className="px-5 py-2 text-[12px] font-semibold rounded-full text-white
                           bg-gradient-to-r from-red-600 to-red-400
                           hover:from-red-700 hover:to-red-500
                           disabled:opacity-40 disabled:cursor-not-allowed
                           shadow-md transition-all"
              >
                {isFetchingNextPage
                  ? "Loading…"
                  : hasNextPage
                  ? "Load More"
                  : "No More Feedbacks"}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Dashboard;
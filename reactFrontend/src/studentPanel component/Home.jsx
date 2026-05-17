import { useEffect, useRef, useState } from "react";
import LocomotiveScroll from "locomotive-scroll";
import { fetchTalksOnFrontend } from "../api/meet.api";
import NavBar from "./NavBar";
import Hero from "./home/Hero";
import Speaker from "./home/Speaker";
import UpcomingTalks from "./home/UpcomingTalks";
import PastHighlights from "./home/PastHighlights";
import StatsSection from "./home/StatsSection";
import Testimonials from "./home/Testimonials";
import Footer from "./home/Footer";
import WhyJoin from "./home/WhyJoin";
import { useSelector } from "react-redux";

function Home() {
  const [meet, setMeet] = useState(null);
  const [timeLeft, setTimeLeft] = useState("");
  const { isMobile } = useSelector((state) => state.ui);
  const scrollRef = useRef(null);
  const locoRef = useRef(null);

  // Locomotive Scroll init
  useEffect(() => {
    if (!scrollRef.current) return;

    locoRef.current = new LocomotiveScroll({
      el: scrollRef.current,
      smooth: true,
      multiplier: 0.9,          // scroll speed feel
      class: "is-inview",
      smartphone: { smooth: false },  // disable on mobile (performance)
      tablet: { smooth: false },
    });

    // Refresh on content changes
    const timeout = setTimeout(() => locoRef.current?.update(), 500);

    return () => {
      clearTimeout(timeout);
      locoRef.current?.destroy();
    };
  }, [meet]); // re-init when meet data loads (content height changes)

  // Data fetching
  useEffect(() => {
    let interval;

    const fetchMeet = async () => {
      try {
        let data = await fetchTalksOnFrontend("randomUpcomings");

        if (data.data.length > 0) {
          setMeet(data.data[0]);

          const target = new Date(data.data[0].time).getTime();

          interval = setInterval(() => {
            const now = Date.now();
            const diff = target - now;

            if (diff <= 0) {
              setTimeLeft("Started!");
              clearInterval(interval);
              return;
            }

            const days = Math.floor(diff / (1000 * 60 * 60 * 24));
            const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
            const minutes = Math.floor((diff / (1000 * 60)) % 60);

            setTimeLeft(`${days}d ${hours}h ${minutes}m`);
          }, 2000);
        } else {
          data = await fetchTalksOnFrontend("randomPast");
          if (data) {
            setMeet(data.data[0]);
            setTimeLeft(null);
          }
        }
      } catch (err) {
        console.error("Error fetching meet:", err);
      }
    };

    fetchMeet();
    return () => clearInterval(interval);
  }, []);

  return (
    <div
      data-scroll-container
      ref={scrollRef}
      style={{ overflow: "hidden" }}   // required by Locomotive
    >
      <NavBar />
      <Hero values={{ meet, timeLeft }} />
      <WhyJoin isMobile={isMobile} />
      {!isMobile && <Speaker />}
      {!(timeLeft === null) && <UpcomingTalks timeLeft={timeLeft} />}
      <PastHighlights timeLeft={timeLeft} />
      <StatsSection timeLeft={timeLeft} />
      <Testimonials />
    </div>
  );
}

export default Home;
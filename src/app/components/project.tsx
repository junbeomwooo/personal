"use client";

import { AnimatePresence } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { useTheme } from "next-themes";

import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/a11y";

// import required modules
import { A11y, Keyboard, Navigation } from "swiper/modules";
import ShuffleText from "./shuffleText";
import ProjectSlide from "./projectSlide";
import { projects } from "@/app/lib/projects";
import { useFitBelowHeader } from "@/app/lib/useFitBelowHeader";

export default function Project() {
  // index of the slide in view
  const [active, setActive] = useState(0);

  const { resolvedTheme } = useTheme();

  // The server has no theme, so hold it back until mounted or hydration would
  // disagree; undefined renders the dark screenshot, matching defaultTheme.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  // light/dark screenshots follow the site theme until a card's switch overrides
  // them; the override is shared by every card
  const [override, setOverride] = useState<"light" | "dark">();
  const mode = override ?? (mounted ? resolvedTheme : undefined);

  // on short screens, start below the header and shrink to fit
  const containerRef = useRef<HTMLDivElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);
  useFitBelowHeader(containerRef, boxRef);

  return (
    <AnimatePresence>
      {/* Container */}
      <div
        ref={containerRef}
        className="w-full h-screen flex md:px-10 lg:px-40 xl:px-20 2xl:px-40 items-center relative"
      >
        {/* Box */}
        <div
          ref={boxRef}
          className="w-full h-auto scale-90 sm:scale-[80%] xl:scale-100"
        >
          <div className="flex items-end px-6 ">
            <h2 className="text-[20px] sm:text-[28px] md:text-[30px] xl:text-[40px] mr-4 text-[#8c1490] font-mono font-normal ">
              function
            </h2>
            <h1 className="text-[20px] sm:text-[28px] md:text-[30px] xl:text-[40px] text-orange-500 dark:text-[#88ff69] font-mono font-normal">
              <ShuffleText content={projects[active].heading} />( ) {"{"}
            </h1>
          </div>

          <Swiper
            navigation={true}
            // Keyboard: arrow keys change projects.
            // A11y: the arrows become labelled, focusable buttons, and focusing
            // a button in a hidden slide brings that slide into view.
            keyboard={{ enabled: true }}
            modules={[A11y, Keyboard, Navigation]}
            onInit={(swiper) => {
              swiper.navigation.nextEl.classList.add("hoverable");
              swiper.navigation.prevEl.classList.add("hoverable");
            }}
            className="h-auto"
            onSlideChange={(e) => setActive(e.activeIndex)}
          >
            {projects.map((project, i) => (
              <SwiperSlide key={project.id}>
                <ProjectSlide
                  project={project}
                  active={i === active}
                  mode={mode}
                  onToggleMode={() =>
                    setOverride(mode === "light" ? "dark" : "light")
                  }
                />
              </SwiperSlide>
            ))}
          </Swiper>

          <h1 className="text-[20px] sm:text-[28px] md:text-[30px] text-orange-500 dark:text-[#88ff69] font-mono font-bold xl:text-[40px] px-6">
            {"}"}
          </h1>
        </div>
      </div>
    </AnimatePresence>
  );
}

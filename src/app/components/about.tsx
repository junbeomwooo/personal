"use client";

import { Fragment, useState } from "react";
import { useTranslations } from "next-intl";
import { motion, AnimatePresence } from "framer-motion";

import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/a11y";
import "../styles/globals.css";

// import required modules
import { A11y, Keyboard, Mousewheel, Pagination } from "swiper/modules";
import AboutSlide from "./aboutSlide";
import OtherTech from "./otherTech";
import SkillBar from "./skillBar";
import Timeline, { type TimelineEntry } from "./timeline";
import { mainSkills, otherTech } from "@/app/lib/skills";

export default function About() {
  // index of the slide in view
  const [active, setActive] = useState(0);

  const h = useTranslations("HomePage");
  const t = useTranslations("About");

  // t.raw: these messages are lists, not single strings
  const bio = t.raw("bio") as string[];
  const experience = t.raw("experience") as TimelineEntry[];
  const education = t.raw("education") as TimelineEntry[];

  return (
    <AnimatePresence>
      <div className="h-full w-full relative m-0 p-0">
        <Swiper
          direction={"vertical"}
          slidesPerView={1}
          spaceBetween={0}
          mousewheel={{
            forceToAxis: true, // ignore sideways scrolling
            thresholdDelta: 5, // ignore scrolls smaller than this
            thresholdTime: 500, // at least 500ms between slides
          }}
          // No custom renderBullet: Swiper's default renders the same <span>,
          // and only then does the A11y module label the dots ("Go to slide 1")
          pagination={{
            clickable: true,
          }}
          loop={false}
          // Keyboard: arrow keys / Page Up / Page Down change slides.
          // A11y: the pagination dots become labelled, focusable buttons.
          keyboard={{ enabled: true }}
          modules={[A11y, Keyboard, Mousewheel, Pagination]}
          className="w-full h-screen"
          onSlideChange={(e) => setActive(e.activeIndex)}
        >
          {/* First: Who am I */}
          <SwiperSlide className="w-full h-screen">
            <AboutSlide
              title={h("whoAmI")}
              active={active === 0}
              className="w-full"
              photo="/jun.png"
            >
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: active === 0 ? 1 : 0 }}
                transition={{ duration: 1, ease: "linear" }}
                className="py-4 xl:max-w-[900px]"
              >
                <h3 className="text-[11px] sm:text-[13px] md:text-[16px] xl:text-[18px] leading-[20px] sm:leading-[24px] xl:leading-[34px] overflow-y-auto">
                  {bio.map((line, i) => (
                    <Fragment key={line}>
                      {i > 0 && <br />}
                      {line}
                    </Fragment>
                  ))}
                </h3>
              </motion.div>
            </AboutSlide>
          </SwiperSlide>

          {/* Second: Skills */}
          <SwiperSlide className="w-full h-screen">
            <AboutSlide
              title={h("skills")}
              active={active === 1}
              className="w-full xl:w-3/5"
            >
              <div className="mb-6">
                <div className="font-medium text-sm ">
                  {mainSkills.map((s) => (
                    <SkillBar key={s.skill} {...s} active={active === 1} />
                  ))}
                </div>
                <OtherTech
                  items={otherTech}
                  label={h("otherTech")}
                  play={active === 1}
                />
              </div>
            </AboutSlide>
          </SwiperSlide>

          {/* Third: Experience */}
          <SwiperSlide className="w-full h-screen">
            <AboutSlide title={h("experience")} active={active === 2}>
              <Timeline entries={experience} active={active === 2} />
            </AboutSlide>
          </SwiperSlide>

          {/* Fourth: Education */}
          <SwiperSlide className="w-full h-screen">
            <AboutSlide title={h("education")} active={active === 3}>
              <Timeline entries={education} active={active === 3} />
            </AboutSlide>
          </SwiperSlide>
        </Swiper>
      </div>
    </AnimatePresence>
  );
}

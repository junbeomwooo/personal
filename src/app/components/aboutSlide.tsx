"use client";

import { useRef, type ReactNode } from "react";
import { motion } from "framer-motion";
import ShuffleText from "./shuffleText";
import { useFitBelowHeader } from "@/app/lib/useFitBelowHeader";

type Props = {
  // shown in the "function TITLE( ) {" heading
  title: string;
  // the slide in view: the title shuffles in and the closing brace drops in
  active: boolean;
  // for the text column, e.g. its width
  className?: string;
  // a photo of me: above the text on small screens, to its right from xl up
  photo?: string;
  children: ReactNode;
};

const TITLE =
  "text-[20px] [@media(max-width:359px)]:text-[17px] sm:text-[28px] md:text-[30px] xl:text-[40px] text-orange-500 dark:text-[#88ff69] font-mono font-normal mt-10";

// The frame every /about slide shares: function TITLE( ) { children }
export default function AboutSlide({
  title,
  active,
  className,
  photo,
  children,
}: Props) {
  // on short screens, start below the header and shrink to fit
  const containerRef = useRef<HTMLDivElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);
  useFitBelowHeader(containerRef, boxRef);

  return (
    <div
      ref={containerRef}
      className="flex items-center justify-center h-screen"
    >
      <div
        ref={boxRef}
        className="w-full h-auto block xl:flex px-6 md:px-10 lg:px-40 justify-center items-center"
      >
        {photo && (
          <motion.img
            src={photo}
            alt="my photo"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ duration: 0.4 }}
            // order-last moves it after the text once the row is a flexbox
            className="w-[150px] h-[150px] sm:w-[300px] sm:h-[300px] md:w-[350px] md:h-[350px] xl:w-[400px] xl:h-[400px] m-auto xl:order-last"
          />
        )}
        <div className={className}>
          {/* xl:whitespace-nowrap: a long title may run past a narrow column (Skills) */}
          <div className="flex items-end xl:whitespace-nowrap">
            <h2 className="text-[20px] [@media(max-width:359px)]:text-[17px] sm:text-[28px] md:text-[30px] xl:text-[40px] mr-4 text-[#8c1490] font-mono font-normal ">
              function
            </h2>
            {active ? (
              <h1 className={TITLE}>
                <ShuffleText content={title} />( ) {"{"}
              </h1>
            ) : (
              // an invisible stand-in of the same size, so the slide is as tall
              // before it arrives as after (the real title shuffles in on arrival)
              <div aria-hidden="true" className={`${TITLE} invisible`}>
                {title}( ) {"{"}
              </div>
            )}
          </div>

          {children}

          <motion.h1
            className="text-[20px] [@media(max-width:359px)]:text-[17px] sm:text-[28px] md:text-[30px] text-orange-500 dark:text-[#88ff69] font-mono font-bold xl:text-[40px]"
            initial={{ opacity: 0, y: "-35%" }}
            animate={{ opacity: active ? 1 : 0, y: active ? "0%" : "-35%" }}
            transition={{ duration: 0.5, ease: "linear" }}
          >
            {"}"}
          </motion.h1>
        </div>
      </div>
    </div>
  );
}

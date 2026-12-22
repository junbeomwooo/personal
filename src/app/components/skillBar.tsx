"use client";

import { motion } from "framer-motion";

type Props = {
  skill: string;
  percentage: number;
  // the Skills slide is in view: the bar fills up
  active: boolean;
};

export default function SkillBar({ skill, percentage, active }: Props) {
  return (
    <div className="mt-4 [@media(max-height:760px)]:mt-3">
      <h3>{skill}</h3>
      <div className="flex items-center gap-3.5 mt-2">
        {/* faint track: shows where 100 is, so the number reads against it */}
        <div className="flex-1 bg-orange-500/15 dark:bg-[#88ff69]/15">
          <motion.div
            className="h-[5px] bg-orange-500 dark:bg-[#88ff69]"
            initial={{ width: "0%" }}
            animate={{ width: active ? `${percentage}%` : "0%" }}
            // leaving the slide empties the bar at once, so it refills from 0
            transition={{ duration: active ? 1.5 : 0, ease: "easeInOut" }}
          />
        </div>
        <span className="w-7 text-right text-sm font-normal leading-none">
          {percentage}
        </span>
      </div>
    </div>
  );
}

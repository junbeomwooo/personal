"use client";

import { motion } from "framer-motion";

// One job or degree, from messages/*.json "About.experience" / "About.education"
export type TimelineEntry = {
  // company or school; left out when the entry continues the one above it
  title?: string;
  // job title, shown on the left of the period
  role?: string;
  period: string;
  items: string[];
};

type Props = {
  entries: TimelineEntry[];
  // the slide in view: the list fades in
  active: boolean;
};

const SUBTITLE =
  "text-[11px] sm:text-[13px] md:text-[16px] xl:text-[18px] mt-3 md:mt-4 xl:mt-5 text-[#888888] dark:text-[#b4b4b4]";

export default function Timeline({ entries, active }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: active ? 1 : 0 }}
      transition={{ duration: 1, ease: "linear" }}
      className="py-4 md:py-6 xl:py-10 xl:max-w-[900px]"
    >
      {/* an entry without a title sits close to the one it continues */}
      {entries.map(({ title, role, period, items }, i) => (
        <div key={period} className={i === 0 ? "" : title ? "mt-8 md:mt-14" : "mt-2"}>
          {title && (
            <h1 className="text-[14px] sm:text-[17px] md:text-[20px] xl:text-[22px] font-medium leading-[18px]">
              {title}
            </h1>
          )}
          <div className="flex justify-between">
            {role && <h2 className={SUBTITLE}>{role}</h2>}
            <h2 className={SUBTITLE}>{period}</h2>
          </div>
          {/* job tasks go one per line; school subjects are short, so they flow */}
          <div
            className={`flex ${role ? "flex-col" : "flex-wrap"} gap-2 md:gap-3 leading-[1.35] md:leading-none font-light text-[9.5px] sm:text-[11px] md:text-[14px] xl:text-[16px] mt-3 md:mt-4 xl:mt-5 ml-4`}
          >
            {items.map((item) => (
              <h4 key={item}>{`· ${item}`}</h4>
            ))}
          </div>
        </div>
      ))}
    </motion.div>
  );
}

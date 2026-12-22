"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { Switch } from "@headlessui/react";

import { LuSunMedium } from "react-icons/lu";
import { FaRegMoon } from "react-icons/fa";

import type { Project, ProjectLink } from "@/app/lib/projects";

type Props = {
  project: Project;
  // the slide in view: its image, chips and buttons scale in, its text fades in
  active: boolean;
  mode: string | undefined;
  onToggleMode: () => void;
};

const scaleIn = (active: boolean) =>
  ({
    initial: { scale: 0 },
    animate: { scale: active ? 1 : 0 },
    transition: { duration: 0.5, ease: "easeInOut" },
  }) as const;

export default function ProjectSlide({
  project,
  active,
  mode,
  onToggleMode,
}: Props) {
  const t = useTranslations("Projects");
  // real links, so right-click, middle-click and the status bar URL work
  const linkProps = ({ href, newTab }: ProjectLink) =>
    newTab ? { href, target: "_blank", rel: "noopener noreferrer" } : { href };

  const { image } = project;

  return (
    <div className="w-full h-auto block xl:flex justify-between gap-[60px] py-4 xl:py-14 px-10 sm:px-20 items-center">
      {/* photo */}
      <motion.a
        {...linkProps(project.imageLink)}
        {...scaleIn(active)}
        className="block w-full xl:w-1/2 h-auto hoverable hover:opacity-80"
      >
        <Image
          src={image.dark && mode !== "light" ? image.dark : image.light}
          alt={project.name}
          width={3000}
          height={2000}
        />
      </motion.a>

      <div className="w-full xl:w-1/2 mt-4 sm:mt-6 xl:mt-0">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: active ? 1 : 0 }}
          transition={{ duration: 1, ease: "linear" }}
        >
          {image.dark ? (
            // title and light/dark screenshot switch
            <div className="flex items-center justify-between">
              <h1 className="text-[14px] sm:text-[17px] md:text-[20px] xl:text-[22px]  font-semibold leading-[18px] md:leading-[30px]">
                {project.name}
              </h1>
              <Switch
                checked={mode === "dark"}
                aria-label="Dark mode screenshots"
                onChange={onToggleMode}
                className="group inline-flex h-4 w-8 sm:h-6 sm:w-11 shrink-0 items-center rounded-full bg-orange-500 transition data-[checked]:bg-green-600 hoverable"
              >
                <span className="size-3 sm:size-4 translate-x-1 rounded-full bg-white transition group-data-[checked]:translate-x-4 sm:group-data-[checked]:translate-x-6 flex items-center justify-center">
                  {mode === "light" ? (
                    <LuSunMedium className="scale-75 text-orange-600 font-bold" />
                  ) : (
                    <FaRegMoon className="scale-75 text-green-600 font-bold" />
                  )}
                </span>
              </Switch>
            </div>
          ) : (
            <h1 className="text-[14px] sm:text-[17px] md:text-[20px] xl:text-[22px]  font-semibold leading-[18px] md:leading-[30px]">
              {project.name}
            </h1>
          )}
          {/* period */}
          <h2 className="text-[11px] sm:text-[13px] md:text-[16px] xl:text-[18px] mt-2 sm:mt-4 xl:mt-5 text-[#888888] dark:text-[#b4b4b4]">
            {project.period}
          </h2>
          {/* description */}
          <h3 className="mt-2 sm:mt-4 xl:mt-5 text-[11px] sm:text-[13px] md:text-[16px] xl:text-[18px] leading-[15px] sm:leading-[30px]">
            {t(project.id)}
          </h3>
        </motion.div>

        {/* skills */}
        <div className="flex gap-2 mt-4 sm:mt-6 flex-wrap">
          {project.skills.map((skill) => (
            <motion.h1
              key={skill}
              className="px-1 sm:px-3 py-0.5 sm:py-1 bg-orange-500 dark:bg-green-600 text-[10px] sm:text-sm rounded-lg text-white font-semibold"
              {...scaleIn(active)}
            >
              {skill}
            </motion.h1>
          ))}
        </div>

        {/* buttons */}
        <div className="flex justify-between mt-6 sm:mt-11 gap-10">
          {project.buttons.map((button) => (
            <motion.a
              key={button.label}
              {...linkProps(button)}
              className="text-center bg-none w-1/2 py-3 text-orange-500 font-medium border-2 border-solid border-orange-500 hover:no-underline hoverable hover:bg-orange-500 hover:text-white hover:dark:text-white dark:border-green-500 dark:text-green-500 hover:dark:bg-green-500 text-[13px] sm:text-base"
              {...scaleIn(active)}
              whileHover={{
                scale: 1.05,
                transition: { duration: 0.2, ease: "easeInOut" },
              }}
            >
              {button.label}
            </motion.a>
          ))}
        </div>
      </div>
    </div>
  );
}

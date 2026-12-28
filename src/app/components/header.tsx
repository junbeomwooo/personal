"use client";

import { useEffect, useRef, useState } from "react";
import { useLocale } from "next-intl";
import { useTheme } from "next-themes";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";

import { LuSunMedium } from "react-icons/lu";
import { BiCategory } from "react-icons/bi";
import { IoClose } from "react-icons/io5";
import { FaRegMoon } from "react-icons/fa";

import MenuTile from "./menuTile";
import { menuRows } from "@/app/lib/menu";

// The header items slide down from above as the page opens
const dropIn = (duration: number) =>
  ({
    initial: { y: -30, opacity: 0 },
    animate: { y: 0, opacity: 1 },
    transition: { ease: "easeOut", duration },
  }) as const;

export default function Header() {
  const router = useRouter();
  const locale = useLocale();

  // the saved theme, or the system's when the saved one is "system"
  const { resolvedTheme: currentTheme, setTheme } = useTheme();

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  // Escape closes the menu and puts focus back on the menu button
  useEffect(() => {
    if (!isMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setIsMenuOpen(false);
      menuButtonRef.current?.focus();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isMenuOpen]);

  // the language and theme buttons wait until the logo and menu button are in
  const [secondAnimation, setSecondAnimation] = useState(false);

  // the same page in the other language
  const otherLocale = locale === "en" ? "da" : "en";
  const changeLan = (lan: string): void => {
    const changeUrl = window.location.pathname.replace(/^\/[a-z]{2}/, lan);
    router.push(`/${changeUrl}`);
  };

  return (
    <>
      {/* data-site-header: pages measure it to stay clear of it */}
      <div
        data-site-header
        // white while the menu is open: its dim layer is dark in both themes
        className={`fixed w-full mt-2 sm:mt-6 z-30 max-w-[1921px] transition-colors duration-200 ${isMenuOpen ? "text-white" : ""}`}
      >
        <div className="flex justify-between items-center w-100vh mx-6 md:mx-10 lg:mx-20 ">
          {/* logo */}
          <div>
            <motion.div
              {...dropIn(1)}
              onAnimationComplete={() => setSecondAnimation(true)}
            >
              <button
                className="font-logo hover:no-underline hoverable"
                onClick={() => router.push("/")}
              >
                <h1 className="text-lg sm:text-xl hoverable font-normal">
                  JUNBEOM WOO
                </h1>
              </button>
            </motion.div>
          </div>

          {/* buttons */}
          <div className="flex items-center">
            {/* language */}
            {secondAnimation && (
              <motion.div {...dropIn(1.5)}>
                <button
                  onClick={() => changeLan(otherLocale)}
                  className="p-1 sm:p-4 hoverable"
                >
                  <h1 className="hoverable text-base">
                    {otherLocale.toUpperCase()}
                  </h1>
                </button>
              </motion.div>
            )}

            {/* light / dark theme */}
            {secondAnimation && (
              <motion.div {...dropIn(1.5)}>
                <button
                  className="p-1 sm:p-4 flex justify-center hoverable w-[48px] sm:w-[55px]"
                  aria-label={
                    currentTheme === "dark"
                      ? "Switch to light mode"
                      : "Switch to dark mode"
                  }
                  onClick={() => {
                    setTheme(currentTheme === "dark" ? "light" : "dark");
                  }}
                >
                  <AnimatePresence mode="wait" initial={false}>
                    {currentTheme === "dark" ? (
                      <motion.span
                        key="light"
                        className="block"
                        initial={{ opacity: 1, rotate: 45 }}
                        animate={{ opacity: 1, rotate: 0 }}
                        exit={{ opacity: 0, rotate: -45 }}
                        transition={{ duration: 0.5 }}
                      >
                        <span className="inline-block hoverable">
                          <LuSunMedium className="w-5 h-5 sm:w-6 sm:h-6 hoverable" />
                        </span>
                      </motion.span>
                    ) : (
                      <motion.span
                        key="dark"
                        className="block"
                        initial={{ opacity: 0, rotate: -45 }}
                        animate={{ opacity: 1, rotate: 0 }}
                        exit={{ opacity: 0, rotate: 45 }}
                        transition={{ duration: 0.5 }}
                      >
                        <span className="inline-block hoverable">
                          <FaRegMoon className="w-5 h-5 hoverable" />
                        </span>
                      </motion.span>
                    )}
                  </AnimatePresence>
                </button>
              </motion.div>
            )}

            {/* menu button */}
            <motion.div
              {...dropIn(1)}
              onAnimationComplete={() => setSecondAnimation(true)}
            >
              <button
                ref={menuButtonRef}
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="block pt-4 pb-4 pl-1 sm:pl-4 hoverable"
                aria-label={isMenuOpen ? "Close menu" : "Open menu"}
                aria-expanded={isMenuOpen}
              >
                <AnimatePresence mode="wait" initial={false}>
                  {isMenuOpen ? (
                    // X icon (menu open)
                    <motion.span
                      key="close"
                      className="block"
                      initial={{ opacity: 0, rotate: 45 }}
                      animate={{ opacity: 1, rotate: 0 }}
                      exit={{ opacity: 0, rotate: -45 }}
                      transition={{ duration: 0.3 }}
                    >
                      <span className="inline-block hoverable">
                        <IoClose className="w-9 h-9 sm:w-12 sm:h-12 hoverable" />
                      </span>
                    </motion.span>
                  ) : (
                    // grid icon (menu closed)
                    <motion.span
                      key="open"
                      className="block"
                      initial={{ opacity: 0, rotate: -45 }}
                      animate={{ opacity: 1, rotate: 0 }}
                      exit={{ opacity: 0, rotate: 45 }}
                      transition={{ duration: 0.3 }}
                    >
                      <span className="inline-block hoverable">
                        <BiCategory className="w-9 h-9 sm:w-12 sm:h-12 hoverable" />
                      </span>
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Menu overlay fills the whole viewport (no max-width), so the dim layer
          also covers wide screens; the tiles stay centred */}
      <AnimatePresence>
        {isMenuOpen && (
          <div className="text-white dark:text-white fixed inset-0 z-20">
            <motion.div
              className="w-full h-full bg-black opacity-60 absolute z-20"
              initial={{ y: "-100%" }}
              animate={{ y: "0%" }}
              exit={{ y: "-100%" }}
              transition={{ duration: 0.2, ease: "linear" }}
            />
            <div className="absolute pt-24 left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 z-20">
              {menuRows.map((row, i) => (
                <div
                  key={i}
                  className={`flex items-center justify-center w-full gap-10 max-sm:gap-4 [@media(max-width:359px)]:gap-3 ${i > 0 ? "mt-10" : ""}`}
                >
                  {row.map((item) => (
                    <MenuTile
                      key={item.id}
                      item={item}
                      hoverColor={
                        currentTheme === "light" ? "#F97316" : "#00ce59"
                      }
                      onSelect={() => setIsMenuOpen(false)}
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}

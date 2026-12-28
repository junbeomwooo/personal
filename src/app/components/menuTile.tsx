"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";

import { routing } from "@/i18n/routing";
import type { MenuItem } from "@/app/lib/menu";

// Tiles keep their framer-motion animations but render as real links
const MotionLink = motion.create(Link);

const TILE =
  "block hover:no-underline focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-[#F97316] dark:focus-visible:outline-[#00ce59] w-[190px] h-[190px] border-4 border-solid border-[#ffffff] z-30 relative text-center hoverable max-sm:w-[100px] max-sm:h-[100px] max-sm:border-4 [@media(max-width:359px)]:w-[88px] [@media(max-width:359px)]:h-[88px]";

type Props = {
  item: MenuItem;
  // fill colour on hover, which follows the site theme
  hoverColor: string;
  // closes the menu
  onSelect: () => void;
};

export default function MenuTile({ item, hoverColor, onSelect }: Props) {
  const locale = useLocale();
  const pathname = usePathname();
  const h = useTranslations("HomePage");

  const { page, file, icon: Icon } = item;
  // the page you are on, in either language
  const current =
    page !== undefined &&
    routing.locales.some((l) => pathname === `/${l}${page}`);

  const tile = {
    "aria-label": h(item.id),
    className: `${TILE} ${current ? "bg-[#F97316] dark:bg-[#00ce59] border-none" : ""}`,
    initial: { scale: 0, opacity: "0%" },
    animate: { scale: 1, opacity: "100%" },
    exit: { scale: 0, opacity: "0%" },
    transition: { duration: item.duration, ease: "easeInOut" },
    whileHover: {
      backgroundColor: hoverColor,
      borderColor: hoverColor,
      transition: { duration: 0.2, ease: "linear" },
    },
    onClick: onSelect,
  } as const;

  const content = (
    <div className="mt-[53px] hoverable max-sm:mt-0 max-sm:h-full max-sm:flex max-sm:flex-col max-sm:justify-center">
      {current ? (
        <Icon className="w-[90px] h-[90px] m-auto max-sm:w-[50px] max-sm:h-[50px]" />
      ) : (
        <>
          <span className="block text-[55px] font-bold hoverable max-sm:text-[30px]">
            {item.abbr}
          </span>
          <span className="block text-[22px] hoverable max-sm:text-[15px]">
            {h(item.id)}
          </span>
        </>
      )}
    </div>
  );

  return file ? (
    <motion.a href={file} target="_blank" rel="noopener noreferrer" {...tile}>
      {content}
    </motion.a>
  ) : (
    <MotionLink
      // home is "/", which sends you to your language
      href={page ? `/${locale}${page}` : "/"}
      aria-current={current ? "page" : undefined}
      {...tile}
    >
      {content}
    </MotionLink>
  );
}

// Tiles in the header menu, row by row.
import type { IconType } from "react-icons";
import { MdHomeFilled } from "react-icons/md";
import { IoIosInformationCircleOutline, IoMdContact } from "react-icons/io";
import { FaCode } from "react-icons/fa6";
import { PiReadCvLogo } from "react-icons/pi";

export type MenuItem = {
  // also the label's key in messages/*.json "HomePage"
  id: "home" | "about" | "project" | "resume" | "contact";
  // the big letters on the tile
  abbr: string;
  // shown instead of the letters on the tile of the page you are on
  icon: IconType;
  // a page of the site, after the locale ("" is home)...
  page?: string;
  // ...or a file, opened in a new tab
  file?: string;
  // seconds the tile takes to scale in when the menu opens
  duration: number;
};

export const menuRows: MenuItem[][] = [
  [
    { id: "home", abbr: "Ho", icon: MdHomeFilled, page: "", duration: 0.5 },
    {
      id: "about",
      abbr: "Ab",
      icon: IoIosInformationCircleOutline,
      page: "/about",
      duration: 0.3,
    },
    {
      id: "project",
      abbr: "Pr",
      icon: FaCode,
      page: "/project",
      duration: 0.1,
    },
  ],
  [
    {
      id: "resume",
      abbr: "Re",
      icon: PiReadCvLogo,
      file: "/CV.pdf",
      duration: 0.5,
    },
    {
      id: "contact",
      abbr: "Co",
      icon: IoMdContact,
      page: "/contact",
      duration: 0,
    },
  ],
];

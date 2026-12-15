// Project cards shown on /project, in slide order.
// Descriptions live in messages/*.json under "Projects.<id>".

export type ProjectLink = {
  href: string;
  // true: open in a new tab (window.open); false: navigate this tab (router.push)
  newTab: boolean;
};

export type ProjectButton = ProjectLink & { label: string };

export type Project = {
  id: "spuddle" | "weather" | "fotbold" | "unico" | "nmp";
  // shown in the "function NAME( ) {" heading
  heading: string;
  name: string;
  period: string;
  // a dark image adds the light/dark switch to the card
  image: { light: string; dark?: string };
  imageLink: ProjectLink;
  skills: string[];
  buttons: ProjectButton[];
};

const WEATHER_PREVIEW =
  "https://expo.dev/preview/update?message=Updated+SDK+version&updateRuntimeVersion=1.0.0&createdAt=2025-09-25T02%3A04%3A02.419Z&slug=exp&projectId=6f675562-3774-497c-a70b-cf462f425e87&group=a50a545f-0c14-49c2-84db-0133895faa4c";

export const projects: Project[] = [
  {
    id: "spuddle",
    heading: "SPUDDLE",
    name: "Spuddle: Excel Lessons (React Native + Expo + Hono)",
    period: "Dec 2025 - Present",
    image: { light: "/spuddle_mockup.jpg", dark: "/spuddle_mockup_dark.jpg" },
    imageLink: { href: "https://www.spuddleapp.com", newTab: true },
    skills: [
      "React Native",
      "Expo",
      "TypeScript",
      "NativeWind",
      "React Query",
      "Zustand",
      "Hono",
      "Zod",
      "Cloudflare",
      "Drizzle",
      "Jest",
      "TestFlight",
      "GitHub",
    ],
    buttons: [
      {
        label: "App Store",
        href: "https://apps.apple.com/us/app/spuddle-excel-lessons/id6783366175",
        newTab: true,
      },
      {
        label: "Google Play",
        href: "https://play.google.com/store/apps/details?id=com.spuddle.spuddleapp",
        newTab: true,
      },
    ],
  },
  {
    id: "weather",
    heading: "WEATHER_APP",
    name: "Weather Forecast App (React Native + Expo)",
    period: "Jun 2025 - Aug 2025",
    image: {
      light: "/weather_app_mockup.jpeg",
      dark: "/weather_app_mockup_dark.jpeg",
    },
    imageLink: { href: WEATHER_PREVIEW, newTab: false },
    skills: [
      "React Native",
      "Expo",
      "TypeScript",
      "NativeWind",
      "React Native Maps",
      "EAS",
      "GitHub",
    ],
    buttons: [
      { label: "Move to page", href: WEATHER_PREVIEW, newTab: false },
      {
        label: "View on GitHub",
        href: "https://github.com/junbeomwooo/react-native-weather-app",
        newTab: true,
      },
    ],
  },
  {
    id: "fotbold",
    heading: "FOTBOLD",
    name: "Fotbold: Live Football Scores & Info",
    period: "Sep 2024 - May 2025",
    image: { light: "/fotbold_mockup.jpg", dark: "/fotbold_mockup_dark.jpg" },
    imageLink: { href: "https://fodbold.vercel.app/en", newTab: false },
    skills: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Redux",
      "next-intl",
      "Vercel",
      "GitHub",
    ],
    buttons: [
      {
        label: "Move to page",
        href: "https://fodbold.vercel.app/en",
        newTab: false,
      },
      {
        label: "View on GitHub",
        href: "https://github.com/junbeomwooo/fodbold",
        newTab: true,
      },
    ],
  },
  {
    id: "unico",
    heading: "UNICO",
    name: "UNICO: Online Eyewear Store",
    period: "Aug 2022 - Jan 2023",
    image: { light: "/unico-mockup.jpg" },
    imageLink: { href: "https://unico-portfolio.duckdns.org/", newTab: false },
    skills: [
      "React",
      "JavaScript",
      "styled-components",
      "Redux",
      "Node.js",
      "Express",
      "MySQL",
      "OCI",
      "GitHub",
    ],
    buttons: [
      {
        label: "Move to page",
        href: "https://unico-portfolio.duckdns.org/",
        newTab: false,
      },
      {
        label: "View on GitHub",
        href: "https://github.com/junbeomwooo/web-unico",
        newTab: true,
      },
    ],
  },
  {
    id: "nmp",
    heading: "NMP",
    name: "NMP(Next Movie Project)",
    period: "May 2024 - Jul 2024",
    image: { light: "/nmp.png" },
    imageLink: { href: "https://nmp-mini-project.vercel.app/", newTab: false },
    skills: ["Next.js", "TypeScript", "Vercel", "GitHub"],
    buttons: [
      {
        label: "Move to page",
        href: "https://nmp-mini-project.vercel.app/",
        newTab: false,
      },
      {
        label: "View on GitHub",
        href: "https://github.com/junbeomwooo/NMP-MiniProject",
        newTab: true,
      },
    ],
  },
];

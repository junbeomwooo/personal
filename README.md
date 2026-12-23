# Junbeom Woo - Fullstack Developer

![WEBSITE](./public/og.png)

• [Visit the website here](https://junbeomwoo.vercel.app/en)

<br /> <br />
## Introduction
I have created a personal portfolio website with responsibe features for mobile, tablet and computer.

You can find there information about me including short introduction, my skills, academic credentials, and contact information.

It supports English and Danish, with both dark and light themes for an optimized user experience. 

Moreover, in the portfolio section, you can find various projects I created as personal projects.

<br /> <br />
## Development Environment
• Client : HTML, Next.js, Tailwind CSS

• Deployment environment : Vercel

• Design : Adobe Illustrator, Adobe Photoshop

<br /> <br />
## Project structure  

```
.
├── README.md
├── messages
│   ├── da.json
│   └── en.json
├── next-env.d.ts
├── next.config.mjs
├── package-lock.json
├── package.json
├── postcss.config.mjs
├── public
│   ├── logo.png
│   ├── og.png
│   ├── nmp.jpg
│   ├── CV.pdf
│   │       .
│   │       .
│   └──     .
├── src
│   ├── app
│   │   ├── [locale]
│   │   │   ├── about
│   │   │   │   ├── error.tsx
│   │   │   │   ├── loading.tsx
│   │   │   │   └── page.tsx
│   │   │   ├── clientLayout.tsx
│   │   │   ├── contact
│   │   │   │   ├── error.tsx
│   │   │   │   ├── loading.tsx
│   │   │   │   └── page.tsx
│   │   │   ├── error.tsx
│   │   │   ├── layout.tsx
│   │   │   ├── loading.tsx
│   │   │   ├── page.tsx
│   │   │   └── project
│   │   │       ├── error.tsx
│   │   │       ├── loading.tsx
│   │   │       └── page.tsx
│   │   ├── api
│   │   │   └── send-mail
│   │   │       └── route.tsx
│   │   ├── components
│   │   │   ├── about.tsx
│   │   │   ├── aboutSlide.tsx
│   │   │   ├── contact.tsx
│   │   │   ├── customCursor.tsx
│   │   │   ├── header.tsx
│   │   │   ├── loading.tsx
│   │   │   ├── main.tsx
│   │   │   ├── mainContent.tsx
│   │   │   ├── menuTile.tsx
│   │   │   ├── otherTech.tsx
│   │   │   ├── pageLoading.tsx
│   │   │   ├── project.tsx
│   │   │   ├── projectSlide.tsx
│   │   │   ├── secondBackground.tsx
│   │   │   ├── shuffleText.tsx
│   │   │   ├── skillBar.tsx
│   │   │   ├── terminalStack.module.css
│   │   │   ├── terminalStack.tsx
│   │   │   └── timeline.tsx
│   │   ├── context
│   │   │   ├── CursorContext.tsx
│   │   │   └── theme-provider.tsx
│   │   ├── fonts
│   │   │   ├── Pretendard-LICENSE.txt
│   │   │   └── Pretendard-Regular.subset.91.woff2
│   │   ├── lib
│   │   │   ├── menu.ts
│   │   │   ├── projects.ts
│   │   │   ├── seo.ts
│   │   │   ├── site.ts
│   │   │   └── skills.ts
│   │   ├── robots.ts
│   │   ├── sitemap.ts
│   │   └── styles
│   │       └── globals.css
│   ├── i18n
│   │   ├── request.ts
│   │   └── routing.ts
│   ├── middleware.ts
│   └── types
│       └── react-shuffle-text.d.ts
├── tailwind.config.ts
└── tsconfig.json
```

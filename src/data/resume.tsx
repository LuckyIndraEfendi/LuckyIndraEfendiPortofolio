import { Icons } from "@/components/icons";
import { HomeIcon } from "lucide-react";

export const DATA = {
  name: "Lucky Indra Efendi",
  initials: "LI",
  url: "https://luckyindraefendi.xyz",
  location: "Tangerang, Banten",
  locationLink: "https://www.google.com/maps/place/Tangerang,+Banten",
  description:
    "Frontend and backend developer. I build web apps with React, Next.js, and Node.js.",
  summary:
    "Frontend developer since 2021, I build interfaces with React, Next.js, and Tailwind CSS, and I ship backend work with Express, NestJS, and ASP.NET. At EasyGo I help maintain TMS EasyGo, a transport-management SaaS. I focus on clear UI, reliable APIs, and working with the team to deliver software people can use.",
  avatarUrl: "/me.jpg",
  skills: [
    { name: "React", icon: "/skills/react.svg" },
    { name: "Next.js", icon: "/skills/nextjs.svg", mono: true },
    { name: "TypeScript", icon: "/skills/typescript.svg" },
    { name: "JavaScript", icon: "/skills/javascript.svg" },
    { name: "Node.js", icon: "/skills/nodejs.svg" },
    { name: "Express", icon: "/skills/express.svg", mono: true },
    { name: "NestJS", icon: "/skills/nestjs.svg" },
    { name: "Remix", icon: "/skills/remix.svg", mono: true },
    { name: "Vite", icon: "/skills/vite.svg" },
    { name: "HTML", icon: "/skills/html5.svg" },
    { name: "CSS", icon: "/skills/css.svg" },
    { name: "SASS", icon: "/skills/sass.svg" },
    { name: "Tailwind", icon: "/skills/tailwind.svg" },
    { name: "Bootstrap", icon: "/skills/bootstrap.svg" },
    { name: "Redux", icon: "/skills/redux.svg" },
    { name: "Framer", icon: "/skills/framer.svg" },
    { name: "Three.js", icon: "/skills/threejs.svg", mono: true },
    { name: "PostgreSQL", icon: "/skills/postgresql.svg" },
    { name: "MySQL", icon: "/skills/mysql.svg" },
    { name: "SQL Server", icon: "/skills/sqlserver.svg" },
    { name: "MongoDB", icon: "/skills/mongodb.svg" },
    { name: "Prisma", icon: "/skills/prisma.svg", mono: true },
    { name: "Firebase", icon: "/skills/firebase.svg" },
    { name: "Appwrite", icon: "/skills/appwrite.svg" },
    { name: ".NET", icon: "/skills/dotnet.svg" },
    { name: "PHP", icon: "/skills/php.svg" },
    { name: "CodeIgniter", icon: "/skills/codeigniter.svg" },
    { name: "jQuery", icon: "/skills/jquery.svg" },
    { name: "AWS", icon: "/skills/aws.svg" },
    { name: "Azure", icon: "/skills/azure.svg" },
    { name: "Azure DevOps", icon: "/skills/azuredevops.svg" },
    { name: "Vercel", icon: "/skills/vercel.svg", mono: true },
    { name: "Netlify", icon: "/skills/netlify.svg" },
    { name: "Git", icon: "/skills/git.svg" },
    { name: "GitLab", icon: "/skills/gitlab.svg" },
  ],
  navbar: [{ href: "/", icon: HomeIcon, label: "Home" }],
  contact: {
    email: "",
    tel: "",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/LuckyIndraEfendi",
        icon: Icons.github,
        navbar: true,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/lucky-indra-efendi-868223221/",
        icon: Icons.linkedin,
        navbar: true,
      },
      X: {
        name: "X",
        url: "https://twitter.com/zwickyy_",
        icon: Icons.x,
        navbar: true,
      },
      Instagram: {
        name: "Instagram",
        url: "https://www.instagram.com/lucz.code/",
        icon: Icons.instagram,
        navbar: true,
      },
      CV: {
        name: "CV",
        url: "/pdf/Lucky-Indra-Efendi-CV.pdf",
        icon: Icons.cv,
        navbar: true,
      },
    },
  },
  work: [
    {
      company: "EasyGo",
      href: "https://www.easygo-gps.co.id/",
      badges: [],
      location: "Jakarta, Indonesia",
      title: "Junior Fullstack Developer",
      logoUrl: "/work/easygo.png",
      start: "Jun 2024",
      end: "Present",
      description:
        "Maintain and build features for TMS EasyGo, a transport-management SaaS. The product runs on ASP.NET Core MVC with Bootstrap 4, jQuery, SQL Server, and MongoDB, and the team ships through Azure DevOps and GitLab.",
    },
    {
      company: "Freelance",
      href: "https://github.com/LuckyIndraEfendi",
      badges: [],
      location: "Tangerang, Indonesia",
      title: "Frontend Web Developer",
      logoUrl: "/work/upwork.svg",
      start: "Jul 2021",
      end: "Mar 2024",
      description:
        "Designed modern interfaces and connected them to REST APIs. Built backends with MongoDB and Express, and frontends with React, Vite, and Next.js.",
    },
    {
      company: "Network Security",
      href: "",
      badges: [],
      location: "Indonesia",
      title: "Network Security Engineer",
      logoUrl: "/work/network.svg",
      start: "Jul 2023",
      end: "Dec 2023",
      description:
        "Set up office network security on FortiGate, including web filtering and an application firewall.",
    },
    {
      company: "Telkom DigiUP",
      href: "https://www.telkom.co.id/",
      badges: [],
      location: "Indonesia",
      title: "Bootcamp",
      logoUrl: "/work/telkom.svg",
      start: "Dec 2022",
      end: "Feb 2023",
      description:
        "Built a library website and book management system in PHP with CodeIgniter during the Telkom DigiUP bootcamp.",
    },
  ],
  education: [] as {
    school: string;
    href: string;
    degree: string;
    logoUrl: string;
    start: string;
    end: string;
  }[],
  projects: [
    {
      title: "AutoPiano",
      href: "https://github.com/OpenProjectOrg/autoplaypiano",
      dates: "Nov 2026",
      active: true,
      description:
        "An offline Windows app that plays virtual-piano sheets by sending native keystrokes. Built with Tauri, Rust, React, and TypeScript, with a local SQLite library, playback controls, and English and Indonesian UI.",
      technologies: ["Tauri", "Rust", "React", "TypeScript", "SQLite"],
      links: [
        {
          type: "Download",
          href: "https://github.com/OpenProjectOrg/autoplaypiano/releases/tag/v0.1.0",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/OpenProjectOrg/autoplaypiano",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/projects/autopiano.png",
      video: "",
    },
    {
      title: "Qur'an App",
      href: "https://read-quran-app.netlify.app/",
      dates: "2023",
      active: true,
      description:
        "A React app for reading the Qur'an. It uses an open-source Qur'an API so verses, translations, and recitation stay easy to browse.",
      technologies: ["React", "JavaScript", "REST API"],
      links: [
        {
          type: "Website",
          href: "https://read-quran-app.netlify.app/",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/LuckyIndraEfendi/Qur-an-App",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/projects/quran.png",
      video: "",
    },
    {
      title: "Passport Express",
      href: "https://passport-expressjs.vercel.app/sign-in",
      dates: "2024",
      active: true,
      description:
        "An Express app with Passport.js sign-in and two-factor authentication, so an account is protected by more than a password.",
      technologies: ["Express", "Passport.js", "Node.js"],
      links: [
        {
          type: "Website",
          href: "https://passport-expressjs.vercel.app/sign-in",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/LuckyIndraEfendi/passport-expressjs",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/projects/passport.png",
      video: "",
    },
    {
      title: "YouTube Clone",
      href: "https://youtube-lucky.netlify.app/",
      dates: "Dec 2022 - Jan 2023",
      active: true,
      description:
        "A YouTube-style browser built with React, Redux, and Material UI. Videos and channels come from a public REST API.",
      technologies: ["React", "Redux", "Material UI", "RapidAPI"],
      links: [
        {
          type: "Website",
          href: "https://youtube-lucky.netlify.app/",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/LuckyIndraEfendi/Youtube-Clone",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/projects/youtube.png",
      video: "",
    },
    {
      title: "WA Bot AI",
      href: "https://github.com/LuckyIndraEfendi/Wa-Bot-AI",
      dates: "2024",
      active: true,
      description:
        "A WhatsApp bot written in Node.js that replies with OpenAI and HercaAI.",
      technologies: ["Node.js", "OpenAI", "WhatsApp"],
      links: [
        {
          type: "Demo",
          href: "https://api.whatsapp.com/send?phone=6283806106982&text=help",
          icon: <Icons.whatsapp className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/LuckyIndraEfendi/Wa-Bot-AI",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/projects/wabot.png",
      video: "",
    },
    {
      title: "Linktree",
      href: "https://luckylinktrees.firebaseapp.com/",
      dates: "2022",
      active: true,
      description:
        "A personal links page in HTML and CSS, a small alternative to Linktree for sharing profiles and projects.",
      technologies: ["HTML", "CSS"],
      links: [
        {
          type: "Website",
          href: "https://luckylinktrees.firebaseapp.com/",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/LuckyIndraEfendi/My-Linktree",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/projects/linktree.png",
      video: "",
    },
    {
      title: "Anime Indo REST API",
      href: "https://anime-indo-rest-api.vercel.app/",
      dates: "2023",
      active: true,
      description:
        "An Express API for searching and streaming anime. It collects catalog data so a client can list titles and open episodes.",
      technologies: ["Express", "Node.js", "Cheerio"],
      links: [
        {
          type: "Website",
          href: "https://anime-indo-rest-api.vercel.app/",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/LuckyIndraEfendi/AnimeIndo-Rest-API",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/projects/anime-api.png",
      video: "",
    },
    {
      title: "Codashop Clone",
      href: "https://codashops.netlify.app/",
      dates: "2024",
      active: true,
      description:
        "A React storefront modeled on Codashop, for browsing game top-up products in a familiar layout.",
      technologies: ["React", "JavaScript", "SCSS"],
      links: [
        {
          type: "Website",
          href: "https://codashops.netlify.app/",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/LuckyIndraEfendi/Codashop-React-JS",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/projects/codashop.png",
      video: "",
    },
    {
      title: "Kyouka Live",
      href: "https://kyouka-live.web.app/",
      dates: "Apr 2023 - May 2023",
      active: true,
      description:
        "An anime streaming site built with React and Firebase. Sign-in supports Google, Twitter, and GitHub, and the layout works on desktop and mobile.",
      technologies: ["React", "Firebase", "Tailwind"],
      links: [
        {
          type: "Website",
          href: "https://kyouka-live.web.app/",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/LuckyIndraEfendi/KyoukaLive",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/projects/kyouka.png",
      video: "",
    },
    {
      title: "Mangazuna",
      href: "https://mangazuna.icu/",
      dates: "Nov 2023 - Dec 2023",
      active: true,
      description:
        "A manga, manhwa, and manhua reader in Next.js and Tailwind, powered by the Mangazuna API. It includes bookmarks, keyboard chapter navigation, PWA support, and Open Graph pages.",
      technologies: ["Next.js", "Tailwind", "Prisma"],
      links: [
        {
          type: "Website",
          href: "https://mangazuna.icu/",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/LuckyIndraEfendi/Mangazuna",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/projects/mangazuna.png",
      video: "",
    },
    {
      title: "AI Object Detection",
      href: "https://ai-object-detections.vercel.app/",
      dates: "2024",
      active: true,
      description:
        "A browser app that finds objects in an image with TensorFlow.js and a COCO-SSD model.",
      technologies: ["TensorFlow.js", "COCO-SSD", "JavaScript"],
      links: [
        {
          type: "Website",
          href: "https://ai-object-detections.vercel.app/",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/LuckyIndraEfendi/AI-Object-Detection",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/projects/object-detection.png",
      video: "",
    },
  ],
  hackathons: [
    {
      title: "Belajar Membuat Aplikasi Back-End untuk Pemula",
      dates: "May 2023",
      location: "Dicoding",
      description:
        "Dicoding's beginner back-end class. The final project is a books REST API built with Node.js and Hapi. Credential ID QLZ9QKL87Z5D.",
      image: "/certs/dicoding.svg",
      links: [
        {
          title: "Credential",
          icon: <Icons.globe className="h-4 w-4" />,
          href: "https://www.dicoding.com/certificates/QLZ9QKL87Z5D",
        },
      ],
    },
    {
      title: "Junior Web Developer",
      dates: "Dec 2022",
      location: "Telkom Prima Cipta Certifia",
      description:
        "Junior web developer training from Telkom Indonesia and Telkom Prima Cipta Certifia, held 5–10 December 2022. Credential ID A2203479.",
      image: "/work/telkom.svg",
      links: [
        {
          title: "Credential",
          icon: <Icons.googleDrive className="h-4 w-4" />,
          href: "https://drive.google.com/file/d/17KCSWQZYW3SlsUwTbkYrl9YSFskpKBlS/preview",
        },
      ],
    },
    {
      title: "Build a Full Stack Twitter Clone with Next.js",
      dates: "Jul 2023",
      location: "Coursera",
      description:
        "Guided Coursera project that builds a full-stack Twitter-style app with Next.js, from the interface through to the application data. Credential ID 8DAJ7BTHFY9R.",
      image: "/certs/coursera.svg",
      links: [
        {
          title: "Credential",
          icon: <Icons.globe className="h-4 w-4" />,
          href: "https://coursera.org/verify/8DAJ7BTHFY9R",
        },
      ],
    },
    {
      title: "React + Redux",
      dates: "Feb 2023",
      location: "Sololearn",
      description:
        "Sololearn course on React components and Redux for shared application state. Credential ID CT-QHSTBSPP.",
      image: "/certs/sololearn.svg",
      links: [
        {
          title: "Credential",
          icon: <Icons.globe className="h-4 w-4" />,
          href: "https://firebasestorage.googleapis.com/v0/b/lucky-indra-efendi-portfolio.appspot.com/o/folderportfolio%2FAchievements%2Fsololearn-react-redux.jpg?alt=media&token=62a3ab09-2cb2-4ffe-bf77-3b5ccbc632a9",
        },
      ],
    },
    {
      title: "AWS Academy Graduate - Cloud Foundations",
      dates: "Nov 2022",
      location: "Amazon Web Services",
      description:
        "20-hour AWS Academy course on cloud concepts, core AWS services, security, architecture, and pricing. Credential ID 4MqpvhAn.",
      image: "/certs/aws.svg",
      links: [
        {
          title: "Credential",
          icon: <Icons.globe className="h-4 w-4" />,
          href: "https://www.credly.com/go/4MqpvhAn",
        },
      ],
    },
    {
      title: "CompTIA Linux+ ce",
      dates: "Jul 2022 - Jul 2025",
      location: "CompTIA",
      description:
        "CompTIA Linux+ ce (version 2022) for administering Linux from the command line, including users, permissions, networking, and troubleshooting. Valid through July 2025. Credential ID EMJYQCWQJMFQ1JWT.",
      image: "/certs/comptia.svg",
      links: [
        {
          title: "Credential",
          icon: <Icons.googleDrive className="h-4 w-4" />,
          href: "https://drive.google.com/file/d/17YMX-vMMQzSUjKuqf-abdJksbPtvT-fx/preview",
        },
      ],
    },
    {
      title: "Juara 3 Lomba Kompetensi Awan",
      dates: "Nov 2023",
      location: "Dinas Pendidikan DKI Jakarta",
      description:
        "Third place in Cloud Computing at the 2023 LKS SMK provincial selection for DKI Jakarta. The competition ran 21–24 August 2023. Credential 598/PK.01.04.",
      image: "/certs/award.svg",
      links: [
        {
          title: "Credential",
          icon: <Icons.googleDrive className="h-4 w-4" />,
          href: "https://drive.google.com/file/d/1wTtBfjSTQ9TgucrCOXV7_ZPH7VT2d6LL/preview",
        },
      ],
    },
    {
      title: "Introduction to Front-End Development",
      dates: "Jul 2023",
      location: "Meta, via Coursera",
      description:
        "Meta's introductory front-end course on how the web works and how pages are built with HTML, CSS, and JavaScript. Credential ID 5N7S96Y89HG5.",
      image: "/certs/meta.svg",
      links: [
        {
          title: "Credential",
          icon: <Icons.globe className="h-4 w-4" />,
          href: "https://coursera.org/verify/5N7S96Y89HG5",
        },
      ],
    },
  ],
} as const;

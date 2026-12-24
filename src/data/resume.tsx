import type { ReactNode } from "react";
import { Icons } from "@/components/icons";
import { FluxIcon } from "@/components/flux-logo";
import { BookOpenIcon, HomeIcon, NotebookIcon, Server, CpuIcon } from "lucide-react";
import { ReactLight } from "@/components/ui/svgs/reactLight";
import { NextjsIconDark } from "@/components/ui/svgs/nextjsIconDark";
import { Typescript } from "@/components/ui/svgs/typescript";
import { Nodejs } from "@/components/ui/svgs/nodejs";
import { Python } from "@/components/ui/svgs/python";
import { Golang } from "@/components/ui/svgs/golang";
import { Postgresql } from "@/components/ui/svgs/postgresql";
import { Docker } from "@/components/ui/svgs/docker";
import { Kubernetes } from "@/components/ui/svgs/kubernetes";
import { Java } from "@/components/ui/svgs/java";
import { Csharp } from "@/components/ui/svgs/csharp";

type WorkItem = {
  company: string;
  title: string;
  logoUrl: string; // Path in public/, or "" for a placeholder
  start: string;
  end?: string; // Leave out for a current job
  description: string;
};

type EducationItem = {
  school: string;
  href: string;
  degree: string;
  logoUrl: string;
  start: string;
  end: string;
};

type ProjectItem = {
  title: string;
  href: string;
  dates: string;
  description: string; // Supports Markdown
  technologies: readonly string[];
  links: readonly { type: string; href: string; icon: ReactNode }[];
  image?: string;
  video?: string;
};

type HackathonItem = {
  title: string;
  dates: string;
  location: string;
  description: string;
  image?: string;
  links: readonly { title: string; href: string; icon: ReactNode }[];
};

export const DATA = {
  name: "Marcel van Leeuwen",
  initials: "MvL",
    url: "https://thehomelabber.io",
  location: "Ede, Netherlands",
  locationLink: "https://www.google.com/maps/place/Ede",
  description: "I run a homelab and enjoy working with Linux, networks, and servers. Here I write about what I build, use, and learn.",
  
  avatarUrl: "/images/about/me.jpeg",
  skills: [
    { name: "React", icon: ReactLight },
    { name: "Next.js", icon: NextjsIconDark },
    { name: "Typescript", icon: Typescript },
    { name: "Node.js", icon: Nodejs },
    { name: "Python", icon: Python },
    { name: "Go", icon: Golang },
    { name: "Postgres", icon: Postgresql },
    { name: "Docker", icon: Docker },
    { name: "Kubernetes", icon: Kubernetes },
    { name: "Java", icon: Java },
    { name: "C++", icon: Csharp },
  ],
  navbar: [
    { href: "/", icon: HomeIcon, label: "Home" },
    { href: "/blog", icon: NotebookIcon, label: "Blog" },
    { href: "/knowledge", icon: BookOpenIcon, label: "Knowledge" },
    { href: "/homelab", icon: Server, label: "Homelab" },
    { href: "/hardware", icon: CpuIcon, label: "Hardware" },
    { href: "/flux", icon: FluxIcon, label: "RunOnFlux" },
  ],
  contact: {
    email: "info@thehomelabber.io",
    tel: "",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/marcelvanleeuwen",
        icon: Icons.github,
        navbar: true,
      },

      LinkedIn: {
        name: "LinkedIn",
        url: "https://linkedin.com/in/mavanleeuwen",
        icon: Icons.linkedin,

        navbar: true,
      },
      X: {
        name: "X",
        url: "https://x.com/thehomelabberio",
        icon: Icons.x,

        navbar: true,
      },
      Youtube: {
        name: "Youtube",
        url: "https://www.youtube.com/@thehomelabber_io",
        icon: Icons.youtube,
        navbar: true,
      },
      email: {
        name: "Send Email",
        url: "mailto:info@thehomelabber.io",
        icon: Icons.email,

        navbar: true,
      },
    },
  },
  
  // Add your own entries here, then enable the matching section in src/app/page.tsx.
  // The types above show which fields each entry needs.
  work: [] as readonly WorkItem[],
  education: [] as readonly EducationItem[],
  projects: [] as readonly ProjectItem[],
  hackathons: [] as readonly HackathonItem[],
} as const;

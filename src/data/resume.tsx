import { Icons } from "@/components/icons";
import { FluxIcon } from "@/components/flux-logo";
import { BookOpenIcon, HomeIcon, Server, CpuIcon, UserIcon } from "lucide-react";

export const DATA = {
  name: "Marcel van Leeuwen",
  initials: "MvL",
    url: "https://thehomelabber.io",
  location: "Ede, Netherlands",
  locationLink: "https://www.google.com/maps/place/Ede",
  // Used by search engines and link previews
  description: "I run a homelab and enjoy working with Linux, networks, and servers. Here I write about what I build, use, and learn.",
  // Shown under the name on the homepage
  welcome: "Welcome to my website. Here I share what I build, what I learn, and what keeps me busy.",
  
  avatarUrl: "/images/about/me.jpg",
  navbar: [
    { href: "/", icon: HomeIcon, label: "Home" },
    { href: "/knowledge", icon: BookOpenIcon, label: "Knowledge" },
    { href: "/homelab", icon: Server, label: "Homelab" },
    { href: "/hardware", icon: CpuIcon, label: "Hardware" },
    { href: "/flux", icon: FluxIcon, label: "RunOnFlux" },
    { href: "/about", icon: UserIcon, label: "About" },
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
        url: "https://x.com/homelabber4ever",
        icon: Icons.x,

        navbar: true,
      },
      Youtube: {
        name: "Youtube",
        url: "https://www.youtube.com/@thehomelabberio",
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
} as const;

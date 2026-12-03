export interface ProjectSlide {
  src: string;
  alt: string;
  caption?: string;
  widthPercent?: number;
}

export interface PortfolioItem {
  slug: string;
  title: string;
  shortTitle: string;
  date: string;
  category: "projects" | "artwork";
  coverImage: string;
  coverObjectPosition?: string;
  description: string;
  externalLink?: string;
  externalLinkLabel?: string;
  slides: ProjectSlide[];
}

export const portfolioItems: PortfolioItem[] = [
  {
    slug: "habi-thoughtful-habit-tracker",
    title: "habi. - A Thoughtful Habit Tracker",
    shortTitle: "habi. - A Thoughtful Habit Tracker",
    date: "2025",
    category: "projects",
    coverImage: "/images/habi-cover.jpg",
    coverObjectPosition: "center center",
    description:
      "A mobile habit tracker concept that makes daily progress feel rewarding. Includes welcome, daily check-in, insights, milestones, achievements, and a visual system in light and dark themes.",
    slides: [
      {
        src: "/images/habi-light.webp",
        alt: "Habi habit tracker screens in the light theme",
        caption: "Light Theme · Five App Screens",
        widthPercent: 90,
      },
      {
        src: "/images/habi-dark.webp",
        alt: "Habi habit tracker screens in the dark theme",
        caption: "Dark Theme · Five App Screens",
        widthPercent: 90,
      },
      {
        src: "/images/habi-design-system.webp",
        alt: "Habi visual design system with typography, colors, and components",
        caption: "Typography, Color & Component System",
        widthPercent: 90,
      },
    ],
  },
  {
    slug: "drivesync-climate-control",
    title: "DriveSync - Connected Car Climate Control",
    shortTitle: "DriveSync - Connected Car Climate Control",
    date: "2025",
    category: "projects",
    coverImage: "/images/climate-control-cover.jpg",
    coverObjectPosition: "center center",
    description:
      "Connected-car climate control interface and design system for Accenture. Includes remote pre-conditioning, multi-zone HVAC controls, custom iconography guidelines, a 3-screen onboarding illustration set, and interactive micro-animations.",
    externalLink: "https://github.com/mashank12/accenture-task",
    externalLinkLabel: "View on GitHub",
    slides: [
      {
        src: "/images/climate-control-mobile.png",
        alt: "DriveSync - Climate Control Mobile UI",
        caption: "Mobile Climate Control Interface",
        widthPercent: 45,
      },
      {
        src: "/images/climate-control-icons.png",
        alt: "DriveSync - Climate Control Icon Set & Component Documentation",
        caption: "Exercise 01: Icon Set & Design System Documentation",
        widthPercent: 85,
      },
      {
        src: "/images/climate-control-onboarding.png",
        alt: "DriveSync - Illustration Set & Onboarding Flow",
        caption: "Exercise 02: Illustration Set & Onboarding Flow",
        widthPercent: 85,
      },
      {
        src: "/images/climate-control-motion.png",
        alt: "DriveSync - Micro-Animation & Prototype Preview",
        caption: "Exercise 03: Micro-Animation & Prototype Preview",
        widthPercent: 85,
      },
    ],
  },
  {
    slug: "secureid-security-notifications",
    title: "SecureID - Improving User Trust Through Security Notifications",
    shortTitle: "SecureID - Security Notifications UX/UI",
    date: "2024",
    category: "projects",
    coverImage: "/images/secureid-cover.jpg",
    coverObjectPosition: "center center",
    description:
      "A comprehensive UX/UI design case study focusing on user trust, authentication alerts, and intuitive notification patterns in security-critical flows.",
    externalLink:
      "https://www.figma.com/design/sChGDXiAvQrSbjsxkRLiaF/SecureID?node-id=5-51&t=qDZ2qUiAlG1LVeXJ-1",
    externalLinkLabel: "View Figma Case Study",
    slides: [
      {
        src: "/images/main-project.webp",
        alt: "SecureID - Project Overview, Mobile Verification Flow & Error Stages",
        caption: "Project Overview · Identity Verification Flow & Error Stages",
        widthPercent: 82,
      },
      {
        src: "/images/main-project-2.webp",
        alt: "SecureID - Security Notification Center & User Flow Map",
        caption: "Security Notification Center · User Flow & Screens",
        widthPercent: 82,
      },
    ],
  },
  {
    slug: "smart-home-mobile-ui",
    title: "Smart Home - Mobile UI & Icon Component System",
    shortTitle: "Smart Home - Mobile UI & Icon System",
    date: "2024",
    category: "projects",
    coverImage: "/images/smart-home-cover.jpg",
    coverObjectPosition: "center center",
    description:
      "Interactive mobile smart home prototype featuring multi-room device controls, lighting presets, temperature adjustments, and a custom icon set crafted across 3 optical sizes (16px, 24px, 32px).",
    externalLink: "https://github.com/mashank12/smart-home",
    externalLinkLabel: "View on GitHub",
    slides: [
      {
        src: "/images/smart-home-mobile.webp",
        alt: "Smart Home app home and lighting control screens",
        caption: "Home Dashboard & Lighting Control",
        widthPercent: 82,
      },
      {
        src: "/images/smart-home-preview.png",
        alt: "Smart Home system overview and UI screens",
        caption: "Interactive Prototype & Icon Component System",
        widthPercent: 88,
      },
      {
        src: "/images/smart-home-living-room.png",
        alt: "Smart Home living room lighting and environment visual",
        caption: "Living Room Environment & Lighting Study",
        widthPercent: 82,
      },
    ],
  },
  {
    slug: "aged-male-head",
    title: "Aged Male Head - 3D Portrait Study",
    shortTitle: "Aged Male Head",
    date: "2024",
    category: "artwork",
    coverImage: "/images/mariia-velykodna-9.webp",
    coverObjectPosition: "center center",
    description:
      "Realistic 3D portrait study of an elderly male character focusing on anatomical accuracy, skin micro-texture, subsurface scattering, and expressive lighting.",
    externalLink: "https://mariiavelykodna.artstation.com/projects/4NYzzk",
    externalLinkLabel: "View on ArtStation",
    slides: [
      {
        src: "/images/mariia-velykodna-9.webp",
        alt: "Aged Male Head 3D character portrait study",
        caption: "Aged Male Head · High-Resolution 3D Character Study",
        widthPercent: 75,
      },
    ],
  },
  {
    slug: "asuka-langley-character-adaptation",
    title: "Asuka Langley - Character Adaptation (3D Fan Art)",
    shortTitle: "Asuka Langley - Character Adaptation",
    date: "2024",
    category: "artwork",
    coverImage: "/images/mariia-velykodna-14.jpg",
    coverObjectPosition: "center center",
    description:
      "3D character adaptation of Asuka Langley from Neon Genesis Evangelion, translating stylized anime proportions and suit detailing into a textured 3D character model.",
    externalLink: "https://mariiavelykodna.artstation.com/projects/P633En",
    externalLinkLabel: "View on ArtStation",
    slides: [
      {
        src: "/images/mariia-velykodna-14.jpg",
        alt: "Asuka Langley 3D Character Adaptation",
        caption: "Asuka Langley · 3D Character Modeling & Texturing",
        widthPercent: 75,
      },
    ],
  },
  {
    slug: "remake-of-onyxia-warcraft",
    title: "Remake of Onyxia from Warcraft",
    shortTitle: "Remake of Onyxia from Warcraft",
    date: "2023",
    category: "artwork",
    coverImage: "/images/mariia-velykodna-img-9659.jpg",
    coverObjectPosition: "center center",
    description:
      "A detailed 3D creature sculpt and texture remake of Onyxia from the Warcraft universe, emphasizing scale definition, horn silhouettes, and dramatic presentation.",
    externalLink: "https://mariiavelykodna.artstation.com/projects/EzKzZK",
    externalLinkLabel: "View on ArtStation",
    slides: [
      {
        src: "/images/mariia-velykodna-img-9659.jpg",
        alt: "Remake of Onyxia from Warcraft",
        caption: "Onyxia · Creature Sculpting & Look Development",
        widthPercent: 75,
      },
    ],
  },
  {
    slug: "victorian-lounge-interior",
    title: "Victorian Lounge Interior",
    shortTitle: "Victorian Lounge Interior",
    date: "2023",
    category: "artwork",
    coverImage: "/images/mariia-velykodna-6.jpg",
    coverObjectPosition: "center center",
    description:
      "A richly detailed Victorian-style 3D interior environment created with a focus on period architecture, atmospheric mood, natural lighting, and material texture.",
    externalLink: "https://mariiavelykodna.artstation.com/projects/V24Lrg",
    externalLinkLabel: "View on ArtStation",
    slides: [
      {
        src: "/images/mariia-velykodna-6.jpg",
        alt: "Victorian Lounge Interior 3D Environment",
        caption: "Victorian Lounge · 3D Environment, Lighting & Materials",
        widthPercent: 75,
      },
    ],
  },
];

export function getItemsByCategory(category: "all" | "projects" | "artwork"): PortfolioItem[] {
  if (category === "all") return portfolioItems;
  return portfolioItems.filter((item) => item.category === category);
}

export function getItemBySlug(slug: string): PortfolioItem | undefined {
  return portfolioItems.find((item) => item.slug === slug);
}

export function getRelatedItems(currentSlug: string, count = 4): PortfolioItem[] {
  const others = portfolioItems.filter((item) => item.slug !== currentSlug);
  return others.slice(0, count);
}

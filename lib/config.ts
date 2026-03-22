export const siteConfig = {
  name: "NextStarter",
  description:
    "A modern Next.js starter kit with TypeScript, Tailwind CSS, shadcn/ui, and dark mode.",
  url: "https://example.com",
  links: {
    github: "https://github.com",
  },
} as const

export const navLinks = [
  { title: "Features", href: "/#features" },
  { title: "About", href: "/about" },
] as const

export const footerLinks = {
  product: [
    { title: "Features", href: "/#features" },
    { title: "About", href: "/about" },
  ],
  resources: [
    { title: "Documentation", href: "#" },
    { title: "GitHub", href: "https://github.com" },
  ],
} as const

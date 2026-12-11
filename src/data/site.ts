
function resolveSiteUrl() {
  const configuredUrl =
    process.env.NEXT_PUBLIC_SITE_URL ||
    process.env.VERCEL_PROJECT_PRODUCTION_URL;

  if (!configuredUrl) {
    return "http://localhost:3000";
  }

  return configuredUrl.startsWith("http")
    ? configuredUrl
    : `https://${configuredUrl}`;
}

export const siteUrl = resolveSiteUrl();

export const siteConfig = {
  name: "Kruti Vijay",
  role: "Freelance Full-Stack Developer",
  description:
    "I build business websites, custom web applications, dashboards and backend systems for businesses and startups.",
  email: "krutivijayy@gmail.com",
  socials: [
    { label: "GitHub", href: "https://github.com/kvijay5" },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/kruti-vijay-a94938400/",
    },
    { label: "X", href: "https://x.com/krutivijay" },
  ],
} as const;

export const sectionIds = {
  services: "services",
  work: "work",
  stack: "stack",
  approach: "approach",
  contact: "contact",
} as const;

export const navLinks = [
  { label: "Services", href: `/#${sectionIds.services}` },
  { label: "Work", href: `/#${sectionIds.work}` },
  { label: "Stack", href: `/#${sectionIds.stack}` },
  { label: "Approach", href: `/#${sectionIds.approach}` },
] as const;

export const ctaLink = {
  label: "Let's Work Together",
  href: `/#${sectionIds.contact}`,
} as const;

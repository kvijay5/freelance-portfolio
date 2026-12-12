export type ProjectLink = {
  label: string;
  href: string;
};

export type Project = {
  id: string;
  /** Two-digit position shown in the card label, e.g. "01". */
  number: string;
  name: string;
  /** Short description shown in the dark panel. */
  summary: string;
  /** Mono label at the bottom of the dark panel. */
  type: string;
  /** Display subheading in the detail panel. */
  heading: string;
  /** Paragraph shown under the subheading. */
  description: string;
  features: readonly string[];
  technologies: readonly string[];
  /** Filled call-to-action button. */
  primaryLink: ProjectLink;
  /** Underlined links shown beside the primary button. */
  secondaryLinks: readonly ProjectLink[];
};

export const projects: readonly Project[] = [
  {
    id: "flowgate",
    number: "01",
    name: "FlowGate",
    summary:
      "A multi-tenant approval workflow platform designed to help teams manage requests, permissions and approval processes in one place.",
    type: "FULL-STACK WEB APPLICATION",
    heading: "Making complex approval processes easier to manage.",
    description:
      "FlowGate brings structured workflows, role-based permissions and tenant isolation together in a single application. It includes separate organization environments and an approval engine built around real workflow states.",
    features: [
      "Multi-tenant architecture and tenant isolation",
      "Role-based access control (RBAC)",
      "Workflow creation, activation and versioning",
      "Approval requests and change-request handling",
      "Audit logging with sensitive-data redaction",
    ],
    technologies: [
      "Next.js",
      "NestJS",
      "TypeScript",
      "PostgreSQL",
      "Redis",
      "JWT",
    ],
    primaryLink: {
      label: "Live Demo",
      href: "https://flowgate-web.vercel.app",
    },
    secondaryLinks: [
      {
        label: "Source Code",
        href: "https://github.com/kvijay5/FlowGate",
      },
    ],
  },
  {
    id: "fullcut",
    number: "02",
    name: "Fullcut",
    summary:
      "A creator sponsorship and brand-deal operating system for independent YouTubers and UGC creators, built around a 0% commission model.",
    type: "FULL-STACK WEB APPLICATION",
    heading: "Keep your full cut.",
    description:
      "Fullcut helps creators manage sponsorship conversations, understand contracts, organize deliverables, create invoices and protect their paid usage rights. Creators are paid directly, and Fullcut takes no percentage of their brand-deal payouts.",
    features: [
      "AI brand-deal parser for DMs, WhatsApp messages and emails",
      "AI contract risk scanner with suggested negotiation responses",
      "Public media kits with live YouTube stats",
      "Deal, deliverable and approval tracking, with no-account brand approval links",
      "PDF invoicing, overdue reminders and subscription billing",
    ],
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Supabase",
      "Prisma",
      "Gemini API",
      "Dodo Payments",
    ],
    primaryLink: {
      label: "Live Site",
      href: "https://fullcut-theta.vercel.app",
    },
    secondaryLinks: [
      {
        label: "Interactive Demo",
        href: "https://fullcut-theta.vercel.app/demo",
      },
      {
        label: "Source Code",
        href: "https://github.com/kvijay5/fullcut",
      },
    ],
  },
];

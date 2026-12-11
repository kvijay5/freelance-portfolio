export type Service = {
    title: string;
    description: string;
    tags: readonly string[];
  };
  
  export const servicesCopy = {
    label: "What I do",
    title: "Websites, web applications and the systems that keep them running.",
    intro:
      "I build practical web software for small businesses, startups and founders. If you have a problem to solve or an idea to launch, one of these is probably where we'd start.",
    closing: "Not sure which one fits? Tell me what you're trying to build or fix.",
    closingLink: "Start a conversation",
  } as const;
  
  export const services: readonly Service[] = [
    {
      title: "Business Websites",
      description:
        "Professional, responsive websites for small businesses, startups and entrepreneurs. The aim is simple: present your business clearly and make it easy for visitors to take the next step.",
      tags: ["Next.js", "React", "Tailwind CSS", "Vercel"],
    },
    {
      title: "Custom Web Applications",
      description:
        "Custom-built web applications, dashboards and internal tools designed around your specific needs and workflows.",
      tags: ["Next.js", "TypeScript", "PostgreSQL", "Role-based access"],
    },
    {
      title: "Backend Development & APIs",
      description:
        "The behind-the-scenes part: backend systems, REST APIs, logins, databases and workflow logic that help an application work reliably.",
      tags: ["NestJS", "Express", "REST APIs", "PostgreSQL", "JWT"],
    },
  ];
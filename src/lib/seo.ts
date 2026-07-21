import { caseStudies } from "../data/projects";
import { profile, socialLinks } from "../data/profile";

export const seoConfig = {
  //siteUrl: "https://https://bharat-portfolio-kohl.vercel.app",
  siteUrl: "https://bharat-portfolio-kohl.vercel.app",
  siteName: "Bharat Gadekar Portfolio",
  title: "Bharat Gadekar | Full Stack Software Engineer",
  description:
    "Bharat Gadekar is a Full Stack Developer building production-ready React, TypeScript, Node.js, FastAPI, MongoDB, and AI software for real business problems.",
  keywords:
    "Bharat Gadekar, Full Stack Developer, Software Engineer, React Developer, TypeScript Developer, Python Developer, FastAPI Developer, MERN Developer, AI Agent Developer",
  author: "Bharat Gadekar",
  locale: "en_IN",
  themeColor: "#09090b",
  image: "https://https://bharat-portfolio-kohl.vercel.app/og-image.svg",
};

const sectionTitles: Record<string, string> = {
  home: seoConfig.title,
  about: `About ${profile.name} | Full Stack Software Engineer`,
  projects: `${profile.name} Projects | React, Node.js, AI Portfolio`,
  tech: `${profile.name} Tech Stack | React, TypeScript, Python`,
  journey: `${profile.name} Journey | Experience and Education`,
  contact: `Contact ${profile.name} | Software Engineering Opportunities`,
};

const socialProfiles = socialLinks
  .map((link) => link.href)
  .filter((href) => href.startsWith("https://"));

const projectSchemas = caseStudies.map((project) => ({
  "@type": ["CreativeWork", "SoftwareSourceCode"],
  "@id": `${seoConfig.siteUrl}/#${project.id}`,
  name: project.name,
  headline: `${project.name} - ${project.category}`,
  description: project.description,
  creator: { "@id": `${seoConfig.siteUrl}/#person` },
  author: { "@id": `${seoConfig.siteUrl}/#person` },
  programmingLanguage: project.technology,
  keywords: project.tags.join(", "),
  codeRepository: project.links.github.href,
  url: project.links.live.href ?? project.links.github.href,
  applicationCategory: project.category,
}));

export const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${seoConfig.siteUrl}/#person`,
      name: profile.name,
      alternateName: profile.initials,
      jobTitle: profile.roles,
      url: seoConfig.siteUrl,
      image: seoConfig.image,
      email: profile.emailHref.replace("mailto:", ""),
      sameAs: socialProfiles,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Nashik",
        addressRegion: "Maharashtra",
        addressCountry: "IN",
      },
      description: profile.description,
      knowsAbout: [
        "React",
        "TypeScript",
        "Node.js",
        "FastAPI",
        "MongoDB",
        "AI Agents",
        "Full Stack Development",
      ],
    },
    {
      "@type": "Organization",
      "@id": `${seoConfig.siteUrl}/#organization`,
      name: profile.name,
      url: seoConfig.siteUrl,
      logo: `${seoConfig.siteUrl}/favicon.svg`,
      founder: { "@id": `${seoConfig.siteUrl}/#person` },
      sameAs: socialProfiles,
    },
    {
      "@type": "WebSite",
      "@id": `${seoConfig.siteUrl}/#website`,
      name: seoConfig.siteName,
      url: seoConfig.siteUrl,
      inLanguage: "en-IN",
      publisher: { "@id": `${seoConfig.siteUrl}/#organization` },
      author: { "@id": `${seoConfig.siteUrl}/#person` },
    },
    {
      "@type": "WebPage",
      "@id": `${seoConfig.siteUrl}/#webpage`,
      url: seoConfig.siteUrl,
      name: seoConfig.title,
      description: seoConfig.description,
      isPartOf: { "@id": `${seoConfig.siteUrl}/#website` },
      about: { "@id": `${seoConfig.siteUrl}/#person` },
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: seoConfig.image,
      },
      breadcrumb: { "@id": `${seoConfig.siteUrl}/#breadcrumb` },
      inLanguage: "en-IN",
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${seoConfig.siteUrl}/#breadcrumb`,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: seoConfig.siteUrl,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Projects",
          item: `${seoConfig.siteUrl}/#projects`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Contact",
          item: `${seoConfig.siteUrl}/#contact`,
        },
      ],
    },
    {
      "@type": ["CollectionPage", "CreativeWork"],
      "@id": `${seoConfig.siteUrl}/#portfolio`,
      additionalType: "https://schema.org/CreativeWork",
      name: `${profile.name} Software Engineering Portfolio`,
      description: "A portfolio of full stack software, AI engineering, and production web application case studies.",
      creator: { "@id": `${seoConfig.siteUrl}/#person` },
      hasPart: projectSchemas.map((project) => ({ "@id": project["@id"] })),
    },
    ...projectSchemas,
  ],
};

function setMeta(selector: string, attribute: "content" | "href", value: string) {
  const element = document.head.querySelector(selector);
  if (element) element.setAttribute(attribute, value);
}

export function applySeo(hash = window.location.hash) {
  const section = hash.replace("#", "") || "home";
  const title = sectionTitles[section] ?? seoConfig.title;
  const canonical = `${seoConfig.siteUrl}/`;

  document.title = title;
  document.documentElement.lang = "en-IN";

  setMeta('meta[name="title"]', "content", title);
  setMeta('meta[property="og:title"]', "content", title);
  setMeta('meta[name="twitter:title"]', "content", title);
  setMeta('link[rel="canonical"]', "href", canonical);
  setMeta('meta[property="og:url"]', "content", canonical);
  setMeta('meta[name="twitter:url"]', "content", canonical);
}

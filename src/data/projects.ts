export type ProjectStatus = "Completed" | "Ongoing" | "In Development" | "Concept" | "Coming Soon";

export type Project = {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  category: string;
  status: ProjectStatus;
  technologies: string[];
  features: string[];
  challenges: string[];
  solutions: string[];
  results: string[];
  coverImage: string;
  gallery: string[];
  featured: boolean;
  year?: string;
  client?: string;
  websiteUrl?: string;
  repositoryUrl?: string;
  confidential: boolean;
};

export const projects: Project[] = [
  {
    id: "sample-enterprise-mapping-platform",
    slug: "enterprise-mapping-platform",
    title: "Enterprise Mapping Platform",
    shortDescription: "A map-first operational platform for visualizing assets, territories, and service coverage.",
    fullDescription: "Sample project entry demonstrating how Tavrix LLC can present a geospatial system. Replace with verified project information before public launch.",
    category: "Mapping and Geospatial Systems",
    status: "In Development",
    technologies: ["Next.js", "PostGIS", "Mapbox", "Docker"],
    features: ["Layered map views", "Asset filtering", "Role-ready dashboards", "Export-ready data model"],
    challenges: ["Balancing dense spatial data with clear decision-making views"],
    solutions: ["Structured map layers, progressive filtering, and API-backed data boundaries"],
    results: ["Expected to support clearer planning and faster operational review once verified and launched"],
    coverImage: "/images/technology-platform.png",
    gallery: ["/images/technology-platform.png"],
    featured: true,
    year: "Editable",
    confidential: true,
  },
  {
    id: "sample-loyalty-platform",
    slug: "digital-customer-loyalty-platform",
    title: "Digital Customer Loyalty Platform",
    shortDescription: "A business platform concept for managing customer engagement and loyalty workflows.",
    fullDescription: "Sample project entry for a customer-facing business system. Replace with confirmed Tavrix LLC details.",
    category: "Business Software",
    status: "Ongoing",
    technologies: ["React", "Node.js", "REST APIs", "Analytics-ready events"],
    features: ["Customer profiles", "Campaign configuration", "Reward logic", "Admin reporting"],
    challenges: ["Keeping workflows simple while allowing later program expansion"],
    solutions: ["Modular campaign rules and clean API boundaries"],
    results: ["Designed to become a maintainable engagement platform after project validation"],
    coverImage: "/images/technology-platform.png",
    gallery: ["/images/technology-platform.png"],
    featured: true,
    year: "Editable",
    confidential: true,
  },
  {
    id: "sample-management-dashboard",
    slug: "smart-business-management-dashboard",
    title: "Smart Business Management Dashboard",
    shortDescription: "A management dashboard concept for metrics, workflows, tasks, and system visibility.",
    fullDescription: "Sample project entry showing a business intelligence and operations dashboard format.",
    category: "Web Platforms",
    status: "Concept",
    technologies: ["Next.js", "TypeScript", "Charts", "API integrations"],
    features: ["Executive overview", "Operational widgets", "Status tracking", "Export-ready reports"],
    challenges: ["Making information dense without overwhelming repeated users"],
    solutions: ["Prioritized metrics, compact UI patterns, and clear information hierarchy"],
    results: ["Expected to improve visibility once connected to verified data sources"],
    coverImage: "/images/technology-platform.png",
    gallery: ["/images/technology-platform.png"],
    featured: true,
    year: "Editable",
    confidential: true,
  },
  {
    id: "sample-mobile-service-application",
    slug: "mobile-service-application",
    title: "Mobile Service Application",
    shortDescription: "A mobile service application concept connected to backend workflows and field operations.",
    fullDescription: "Sample project entry for a future mobile application. Replace with real project scope when available.",
    category: "Mobile Applications",
    status: "Coming Soon",
    technologies: ["React Native", "API Integration", "Push Notifications", "Maps"],
    features: ["Service requests", "Status updates", "Location-aware workflows", "Secure account access"],
    challenges: ["Coordinating mobile UX with operational backend requirements"],
    solutions: ["API-first planning and compact mobile interaction flows"],
    results: ["Prepared as an editable placeholder for upcoming verified work"],
    coverImage: "/images/technology-platform.png",
    gallery: ["/images/technology-platform.png"],
    featured: false,
    year: "Editable",
    confidential: true,
  },
];

export const projectCategories = [...new Set(projects.map((project) => project.category))];
export const projectStatuses = [...new Set(projects.map((project) => project.status))];

export function getProjectBySlug(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export function getRelatedProjects(project: Project) {
  return projects.filter((item) => item.slug !== project.slug).slice(0, 3);
}

export function filterProjects(items: Project[], query = "", category = "All", status = "All", technology = "All") {
  const normalized = query.trim().toLowerCase();
  return items.filter((project) => {
    const matchesQuery =
      !normalized ||
      [project.title, project.shortDescription, project.category, project.status, ...project.technologies]
        .join(" ")
        .toLowerCase()
        .includes(normalized);
    const matchesCategory = category === "All" || project.category === category;
    const matchesStatus = status === "All" || project.status === status;
    const matchesTechnology = technology === "All" || project.technologies.includes(technology);
    return matchesQuery && matchesCategory && matchesStatus && matchesTechnology;
  });
}

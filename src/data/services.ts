import {
  Cloud,
  Code2,
  DatabaseZap,
  LifeBuoy,
  Map,
  Palette,
  PlugZap,
  Smartphone,
  Waypoints,
  Workflow,
} from "lucide-react";

export const services = [
  {
    slug: "custom-software-development",
    icon: Code2,
    name: "Custom Software Development",
    shortDescription: "Purpose-built systems for operational needs and growth plans.",
    detailedDescription:
      "We design and build maintainable software shaped around business workflows, users, data, and long-term ownership.",
    capabilities: ["Requirements analysis", "Modular architecture", "Secure application logic", "Maintainable documentation"],
    useCases: ["Internal platforms", "Workflow automation", "Operational tools"],
    technologies: ["TypeScript", "Node.js", "PostgreSQL", "Docker"],
  },
  {
    slug: "web-application-development",
    icon: Workflow,
    name: "Web Application Development",
    shortDescription: "Fast, accessible web apps for teams, customers, and partners.",
    detailedDescription:
      "From dashboards to customer portals, we build responsive applications with clean interfaces and reliable backends.",
    capabilities: ["Responsive UI", "Server rendering", "Authentication-ready architecture", "Analytics-ready structure"],
    useCases: ["Portals", "Dashboards", "SaaS products"],
    technologies: ["Next.js", "React", "Tailwind CSS", "REST APIs"],
  },
  {
    slug: "mobile-application-development",
    icon: Smartphone,
    name: "Mobile Application Development",
    shortDescription: "Mobile experiences connected to dependable platform services.",
    detailedDescription:
      "We plan and develop mobile applications with practical feature sets, secure integrations, and scalable API foundations.",
    capabilities: ["Product planning", "API integration", "Push-ready architecture", "Release support"],
    useCases: ["Service apps", "Field tools", "Customer apps"],
    technologies: ["React Native", "REST", "Maps SDKs", "Firebase"],
  },
  {
    slug: "api-development-integration",
    icon: PlugZap,
    name: "API Development and Integration",
    shortDescription: "Reliable APIs and integrations that connect business systems.",
    detailedDescription:
      "We create clear API contracts, integration layers, and automation flows that reduce manual work and data friction.",
    capabilities: ["REST API design", "Third-party integrations", "Webhooks", "Validation and logging"],
    useCases: ["System integrations", "Partner APIs", "Data synchronization"],
    technologies: ["Node.js", "Zod", "OpenAPI", "Queues"],
  },
  {
    slug: "cloud-solutions",
    icon: Cloud,
    name: "Cloud Solutions",
    shortDescription: "Deployment-ready infrastructure for secure, maintainable systems.",
    detailedDescription:
      "We prepare cloud and server deployments with containers, reverse proxies, observability, and update workflows.",
    capabilities: ["Docker deployments", "Nginx reverse proxy", "SSL planning", "Health checks"],
    useCases: ["Production hosting", "Migration planning", "Environment setup"],
    technologies: ["Docker", "Nginx", "Linux", "CI"],
  },
  {
    slug: "digital-platforms",
    icon: DatabaseZap,
    name: "Digital Platforms",
    shortDescription: "Integrated platforms that bring workflows, users, and data together.",
    detailedDescription:
      "We create digital platforms with role-based experiences, structured data, and expansion points for future features.",
    capabilities: ["Platform architecture", "Admin tooling", "Data modeling", "Feature roadmaps"],
    useCases: ["Customer platforms", "Operations platforms", "Marketplace foundations"],
    technologies: ["Next.js", "Databases", "APIs", "Cloud storage"],
  },
  {
    slug: "mapping-geospatial-solutions",
    icon: Map,
    name: "Mapping and Geospatial Solutions",
    shortDescription: "Map-first systems for location intelligence and field operations.",
    detailedDescription:
      "We build geospatial tools for visualizing assets, routes, coverage, territories, and operational data.",
    capabilities: ["Interactive maps", "Layer controls", "Geospatial data workflows", "Location search"],
    useCases: ["Asset maps", "Coverage planning", "Field dashboards"],
    technologies: ["Mapbox", "Leaflet", "PostGIS", "GeoJSON"],
  },
  {
    slug: "it-consulting",
    icon: Waypoints,
    name: "IT Consulting",
    shortDescription: "Clear technical direction before major software decisions.",
    detailedDescription:
      "We help evaluate options, reduce implementation risk, and turn technical uncertainty into an executable plan.",
    capabilities: ["Architecture review", "Vendor evaluation", "Technical roadmaps", "Risk assessment"],
    useCases: ["Pre-build planning", "Modernization", "Technical audits"],
    technologies: ["Cloud", "Security", "Architecture", "Delivery planning"],
  },
  {
    slug: "ui-ux-design",
    icon: Palette,
    name: "UI/UX Design",
    shortDescription: "Professional interfaces designed for clarity and repeated use.",
    detailedDescription:
      "We design product flows, information architecture, and UI systems that support real users and business outcomes.",
    capabilities: ["Wireframes", "Design systems", "Usability improvements", "Responsive layouts"],
    useCases: ["Dashboards", "Customer portals", "Mobile flows"],
    technologies: ["Figma", "Design systems", "Accessibility", "Prototyping"],
  },
  {
    slug: "maintenance-support",
    icon: LifeBuoy,
    name: "System Maintenance and Technical Support",
    shortDescription: "Ongoing care for systems that need to remain dependable.",
    detailedDescription:
      "We support deployed systems through updates, monitoring, issue investigation, and structured improvement cycles.",
    capabilities: ["Bug fixing", "Security updates", "Performance review", "Operational support"],
    useCases: ["Existing systems", "Production platforms", "Post-launch support"],
    technologies: ["CI", "Monitoring", "Docker", "Logs"],
  },
];

import { describe, expect, it } from "vitest";
import { filterProjects, getProjectBySlug, projects } from "@/data/projects";

describe("project data utilities", () => {
  it("finds a project by slug", () => {
    expect(getProjectBySlug("enterprise-mapping-platform")?.title).toBe("Enterprise Mapping Platform");
  });

  it("returns undefined for invalid slugs", () => {
    expect(getProjectBySlug("missing-project")).toBeUndefined();
  });

  it("filters by category, status, technology, and search query", () => {
    const result = filterProjects(projects, "mapping", "Mapping and Geospatial Systems", "In Development", "PostGIS");
    expect(result).toHaveLength(1);
    expect(result[0]?.slug).toBe("enterprise-mapping-platform");
  });
});

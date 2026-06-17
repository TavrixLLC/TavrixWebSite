"use client";

import { Search } from "lucide-react";
import { useMemo, useState } from "react";
import { ProjectCard } from "@/components/projects/project-card";
import type { Locale } from "@/config/company";
import { filterProjects, projectCategories, projects, projectStatuses } from "@/data/projects";

const technologies = [...new Set(projects.flatMap((project) => project.technologies))];

export function ProjectFilters({ locale }: { locale: Locale }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [status, setStatus] = useState("All");
  const [technology, setTechnology] = useState("All");
  const filtered = useMemo(() => filterProjects(projects, query, category, status, technology), [query, category, status, technology]);

  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="grid gap-3 rounded-lg border border-slate-200 bg-white p-4 shadow-sm md:grid-cols-4">
        <label className="relative md:col-span-1">
          <span className="sr-only">Search projects</span>
          <Search aria-hidden="true" className="absolute left-3 top-3 text-slate-400" size={18} />
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search projects" className="focus-ring h-11 w-full rounded-md border border-slate-300 ps-10 text-sm" />
        </label>
        <Select label="Category" value={category} onChange={setCategory} options={["All", ...projectCategories]} />
        <Select label="Status" value={status} onChange={setStatus} options={["All", ...projectStatuses]} />
        <Select label="Technology" value={technology} onChange={setTechnology} options={["All", ...technologies]} />
      </div>
      <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((project) => (
          <ProjectCard key={project.id} project={project} locale={locale} />
        ))}
      </div>
    </section>
  );
}

function Select({ label, value, onChange, options }: { label: string; value: string; onChange: (value: string) => void; options: string[] }) {
  return (
    <label>
      <span className="sr-only">{label}</span>
      <select value={value} onChange={(event) => onChange(event.target.value)} className="focus-ring h-11 w-full rounded-md border border-slate-300 bg-white px-3 text-sm">
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
    </label>
  );
}

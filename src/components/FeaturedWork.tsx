import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { featuredProject, moreProjects } from "@/data/site";
import ActionLink from "./common/ActionLink";

const FeaturedWork = () => {
  return (
    <section className="bg-paper py-24 md:py-32">
      <div className="container-page">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="eyebrow text-ink/55">{featuredProject.label}</p>
          <p className="font-mono text-[10.5px] uppercase tracking-label text-ink/40 md:hidden">
            {featuredProject.meta}
          </p>
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-12 md:items-end">
          <h2 className="headline text-[clamp(2.2rem,4.6vw,4rem)] text-ink md:col-span-8">
            {featuredProject.title}
          </h2>
          <p className="hidden font-mono text-[10.5px] uppercase leading-relaxed tracking-label text-ink/45 md:col-span-4 md:block md:text-right">
            {featuredProject.meta}
          </p>
        </div>

        <div className="mt-8 grid gap-8 md:grid-cols-12 md:items-end">
          <p className="max-w-2xl text-[16.5px] leading-relaxed text-ink/65 md:col-span-7">
            {featuredProject.description}
          </p>
          <div className="grid grid-cols-3 gap-4 md:col-span-5">
            {featuredProject.stats.map((stat) => (
              <div key={stat.label} className="md:text-right">
                <div className="flex items-baseline gap-1.5 md:justify-end">
                  <span className="text-[clamp(1.9rem,3.2vw,2.9rem)] font-normal leading-none tracking-[-0.04em] text-ink">
                    {stat.value}
                  </span>
                  <span className="font-mono text-[11px] text-sage-deep">{stat.unit}</span>
                </div>
                <p className="mt-2 text-[12.5px] leading-snug text-ink/50">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 overflow-hidden rounded-[4px] bg-frauwa-100 md:mt-16">
          <img
            src={featuredProject.image}
            alt={featuredProject.imageAlt}
            width={1024}
            height={700}
            loading="lazy"
            decoding="async"
            className="h-auto w-full object-cover"
          />
        </div>

        <div className="mt-16 grid gap-8 border-t border-ink/15 pt-8 md:grid-cols-12">
          <div className="md:col-span-3">
            <h3 className="text-[17px] font-medium text-ink">More from the field</h3>
            <div className="mt-5">
              <ActionLink to="/projects" variant="ink">
                All projects
              </ActionLink>
            </div>
          </div>
          <ul className="md:col-span-9">
            {moreProjects.map((project) => (
              <li key={project.title} className="border-b border-ink/10 last:border-b-0">
                <Link
                  to="/projects"
                  className="group flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-4"
                >
                  <span className="flex items-baseline gap-5">
                    <span className="font-mono text-[11px] tracking-label text-ink/40">{project.year}</span>
                    <span className="text-[18px] leading-snug tracking-[-0.02em] text-ink transition-colors group-hover:text-sage-deep">
                      {project.title}
                    </span>
                  </span>
                  <span className="flex items-center gap-4 text-[13.5px] text-ink/50">
                    {project.location}
                    <ArrowUpRight
                      size={15}
                      aria-hidden="true"
                      className="text-ink/30 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-sage-deep"
                    />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default FeaturedWork;

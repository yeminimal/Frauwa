import React, { useState } from "react";
import { Helmet } from "react-helmet";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import PageHeader from "../components/PageHeader";
import CallToAction from "../components/CallToAction";
import { useReveal } from "@/hooks/useReveal";
import { projects, site } from "@/data/site";
import { cn } from "@/lib/utils";

const categories = ["All", "Roofing", "Interior", "Exterior"] as const;
type Category = (typeof categories)[number];

const Projects = () => {
  const [active, setActive] = useState<Category>("All");
  useReveal([active]);

  const visible = active === "All" ? projects : projects.filter((project) => project.category === active);

  return (
    <div className="min-h-screen bg-paper">
      <Helmet>
        <title>Our Projects | Frauwa Roofs &amp; Interior Decor</title>
        <meta
          name="description"
          content="Explore our portfolio of completed projects featuring premium roofing, interior and exterior décor across Nigeria."
        />
        <link rel="canonical" href={`${site.url}/projects`} />
        <meta property="og:title" content="Projects | Frauwa Roofs & Interior Decor" />
        <meta
          property="og:description"
          content="A selection of roofing, interior and exterior projects delivered across Nigeria."
        />
        <meta property="og:url" content={`${site.url}/projects`} />
        <meta property="og:image" content={`${site.url}${site.ogImage}`} />
      </Helmet>

      <Navbar />
      <main>
        <PageHeader
          eyebrow="Selected work"
          meta={`${projects.length} projects · Nigeria`}
          title="Projects across Nigeria."
          description="A selection of homes, offices and commercial buildings where Frauwa delivered the roof, the finishes or the whole exterior."
        />

        <section className="bg-paper py-20 md:py-28">
          <div className="container-page">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-ink/15 pb-6">
              <div role="group" aria-label="Filter projects by category" className="flex flex-wrap gap-2">
                {categories.map((category) => {
                  const isActive = category === active;
                  return (
                    <button
                      key={category}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => setActive(category)}
                      className={cn(
                        "h-10 rounded-full border px-5 text-[13px] font-medium transition-colors",
                        isActive
                          ? "border-ink bg-ink text-paper"
                          : "border-ink/15 text-ink/65 hover:border-ink/45 hover:text-ink"
                      )}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>
              <p className="font-mono text-[10.5px] uppercase tracking-label text-ink/45">
                Showing {visible.length} of {projects.length}
              </p>
            </div>

            <div className="mt-12 grid gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
              {visible.map((project, index) => (
                <article key={project.slug} className="group animate-reveal">
                  <div className="relative overflow-hidden rounded-[4px] bg-frauwa-100">
                    <img
                      src={project.image}
                      alt={project.title}
                      width={900}
                      height={675}
                      loading={index < 3 ? "eager" : "lazy"}
                      decoding="async"
                      className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                    <span className="absolute left-4 top-4 rounded-full bg-paper/90 px-3 py-1.5 font-mono text-[10px] uppercase tracking-label text-ink backdrop-blur-sm">
                      {project.category}
                    </span>
                  </div>
                  <div className="mt-5 flex items-baseline justify-between gap-4 font-mono text-[10.5px] uppercase tracking-label text-ink/45">
                    <span>{project.location}</span>
                    <span>{String(index + 1).padStart(2, "0")}</span>
                  </div>
                  <h2 className="mt-2 text-[24px] font-normal leading-tight text-ink">{project.title}</h2>
                  <p className="mt-2.5 text-[14.5px] leading-relaxed text-ink/60">{project.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <CallToAction />
      </main>
      <Footer />
    </div>
  );
};

export default Projects;

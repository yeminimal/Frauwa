import React, { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { disciplines } from "@/data/site";
import { cn } from "@/lib/utils";

const Disciplines = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = disciplines[activeIndex];

  return (
    <section id="services" className="scroll-mt-20 bg-ink py-24 text-paper md:py-32">
      <div className="container-page">
        <div className="grid gap-6 md:grid-cols-12 md:items-end">
          <p className="eyebrow text-sage-light md:col-span-4">What we do</p>
          <h2 className="headline text-[clamp(2.2rem,4.6vw,4rem)] text-paper md:col-span-8">
            Six disciplines. One crew accountable for the finish.
          </h2>
        </div>

        <div className="mt-12 grid gap-10 md:mt-16 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-6">
            <ul className="border-t border-paper/12">
              {disciplines.map((discipline, index) => {
                const isActive = index === activeIndex;
                return (
                  <li key={discipline.id} className="border-b border-paper/12">
                    <button
                      type="button"
                      onClick={() => setActiveIndex(index)}
                      onMouseEnter={() => setActiveIndex(index)}
                      onFocus={() => setActiveIndex(index)}
                      aria-expanded={isActive}
                      aria-controls={`discipline-${discipline.id}`}
                      className="group grid w-full grid-cols-[2.25rem_1fr_auto] items-start gap-4 py-5 text-left"
                    >
                      <span
                        className={cn(
                          "pt-1.5 font-mono text-[11px] tracking-label transition-colors",
                          isActive ? "text-sage-light" : "text-paper/40"
                        )}
                      >
                        {discipline.number}
                      </span>
                      <span className="min-w-0">
                        <span
                          className={cn(
                            "block text-[clamp(1.35rem,2.3vw,2rem)] leading-tight tracking-[-0.03em] transition-colors",
                            isActive ? "text-sage-light" : "text-paper group-hover:text-paper/80"
                          )}
                        >
                          {discipline.title}
                        </span>
                        {isActive && (
                          <span id={`discipline-${discipline.id}`} className="mt-3 block">
                            <span className="block max-w-[48ch] text-[14.5px] leading-relaxed text-paper/65">
                              {discipline.summary}
                            </span>
                            <span className="mt-3 block font-mono text-[10.5px] uppercase leading-relaxed tracking-[0.12em] text-paper/40">
                              {discipline.items.join(" · ")}
                            </span>
                          </span>
                        )}
                      </span>
                      <ArrowUpRight
                        size={18}
                        aria-hidden="true"
                        className={cn(
                          "mt-2 shrink-0 transition-all duration-300",
                          isActive
                            ? "text-sage-light"
                            : "-rotate-45 text-paper/35 group-hover:rotate-0 group-hover:text-paper/70"
                        )}
                      />
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[4px] bg-ink-soft">
              {disciplines.map((discipline, index) => (
                <img
                  key={discipline.id}
                  src={discipline.image}
                  alt={index === activeIndex ? discipline.imageAlt : ""}
                  width={1000}
                  height={750}
                  loading={index === 0 ? "eager" : "lazy"}
                  decoding="async"
                  aria-hidden={index !== activeIndex}
                  className={cn(
                    "absolute inset-0 h-full w-full object-cover transition-opacity duration-500",
                    index === activeIndex ? "opacity-100" : "opacity-0"
                  )}
                />
              ))}
            </div>
            <div className="mt-5 flex items-center justify-between gap-4 font-mono text-[10.5px] uppercase tracking-label text-paper/50">
              <span>{active.title}</span>
              <span className="flex items-baseline gap-3 text-paper/75">
                {active.number}
                <span className="text-paper/30">/ 06</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Disciplines;

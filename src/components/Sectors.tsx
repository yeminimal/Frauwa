import React, { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { sectors } from "@/data/site";
import { cn } from "@/lib/utils";

const Sectors = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = sectors[activeIndex];

  return (
    <section id="sectors" className="scroll-mt-20 bg-cream py-24 md:py-32">
      <div className="container-page">
        <div className="grid gap-6 md:grid-cols-12 md:items-end">
          <p className="eyebrow text-ink/55 md:col-span-3">Where we work</p>
          <div className="md:col-span-9">
            <h2 className="headline text-[clamp(2.2rem,4.6vw,4rem)] text-ink">
              Built for buildings where finish is part of the brief.
            </h2>
            <p className="mt-6 max-w-2xl text-[16.5px] leading-relaxed text-ink/60">
              Every sector has its own weather exposure, traffic and tolerance for downtime. Our
              crews are organised around them.
            </p>
          </div>
        </div>

        <div className="mt-12 grid gap-10 md:mt-16 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <ul className="border-t border-ink/12">
              {sectors.map((sector, index) => {
                const isActive = index === activeIndex;
                return (
                  <li key={sector.id} className="border-b border-ink/12">
                    <button
                      type="button"
                      onClick={() => setActiveIndex(index)}
                      onMouseEnter={() => setActiveIndex(index)}
                      onFocus={() => setActiveIndex(index)}
                      aria-expanded={isActive}
                      className="group grid w-full grid-cols-[2.25rem_1fr_auto] items-start gap-4 py-5 text-left"
                    >
                      <span
                        className={cn(
                          "pt-1.5 font-mono text-[11px] tracking-label transition-colors",
                          isActive ? "text-sage-deep" : "text-ink/35"
                        )}
                      >
                        {sector.number}
                      </span>
                      <span className="min-w-0">
                        <span
                          className={cn(
                            "block text-[clamp(1.35rem,2.4vw,2.1rem)] leading-tight tracking-[-0.03em] transition-colors",
                            isActive ? "text-ink" : "text-ink/45 group-hover:text-ink/75"
                          )}
                        >
                          {sector.title}
                        </span>
                        {isActive && (
                          <span className="mt-2.5 block max-w-[52ch] text-[14.5px] leading-relaxed text-ink/60">
                            {sector.description}
                          </span>
                        )}
                      </span>
                      <ArrowUpRight
                        size={18}
                        aria-hidden="true"
                        className={cn(
                          "mt-2 shrink-0 transition-all duration-300",
                          isActive ? "text-sage-deep" : "-rotate-45 text-ink/25 group-hover:rotate-0 group-hover:text-ink/60"
                        )}
                      />
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="lg:col-span-5">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[4px] bg-frauwa-100">
              {sectors.map((sector, index) => (
                <img
                  key={sector.id}
                  src={sector.image}
                  alt={index === activeIndex ? sector.imageAlt : ""}
                  width={1000}
                  height={750}
                  loading="lazy"
                  decoding="async"
                  aria-hidden={index !== activeIndex}
                  className={cn(
                    "absolute inset-0 h-full w-full object-cover transition-opacity duration-500",
                    index === activeIndex ? "opacity-100" : "opacity-0"
                  )}
                />
              ))}
            </div>
            <div className="mt-5 flex items-center justify-between gap-4 font-mono text-[10.5px] uppercase tracking-label text-ink/50">
              <span>{active.title}</span>
              <span className="flex items-baseline gap-3 text-ink/75">
                {active.number}
                <span className="text-ink/30">/ 06</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Sectors;
